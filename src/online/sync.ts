/**
 * Sends the progress to the server and brings it back. The storage of the device stays the first place for each save:
 * the game never waits for this file, and each failure is silent. What did not go out stays marked and goes out later.
 * No page here, so tests run it in Node.
 */
import { freshSave, storeSave, type Save } from '../core/save';
import { isCode, isDevice, makeCode, makeDevice } from './code';
import { checkCloud, cloudOf, DEVICES_MOST, hasProgress, merge, readCloud, sameCloud, totals, type CloudSave } from './merge';
import { cleanName, randomName } from './names';
import { battlesOf, starsOf, type List } from './ranking';

/** A key of its own: the old versions share the save, but they do not know this one. */
export const ONLINE_KEY = 'roman-raider-online-v1';
const WAIT_S = 6;
/** Changes go out together after this time. */
export const BUNDLE_MS = 4000;
const RETRY_MS = 60_000;

interface State {
  /** False after the player deleted the online data. Then nothing goes out until the player turns it on again. */
  on: boolean;
  code: string | null;
  /**
   * The code that this device chose for its new player, until the server says yes. When an answer gets lost,
   * the next try sends the same code, so the server does not make the player a second time.
   */
  next: string | null;
  /** Null until the player enters one. Then there is no player on the server either. */
  name: string | null;
  nameSent: boolean;
  /** The progress as this file saw it the last time, with the number of deletions and the time of the last change. */
  last: CloudSave;
  /** True if `last` has something that the server does not have. */
  dirty: boolean;
  /** The counts of this device stand under this random text. */
  device: string;
}

export interface Row { place: number | null; name: string; me: boolean; battles: number; stars: number; waves: number }
export interface Board { top: Row[]; me: Row | null }
export type Answer = 'ok' | 'offline';

export interface OnlineOptions {
  /** The progress changed because of another device, or the player got or lost the code. The pages must follow. */
  changed?: () => void;
  fetch?: typeof fetch;
  now?: () => number;
  random?: () => number;
  /** False if the device knows that it has no network. Then no call starts. */
  network?: () => boolean;
  /** True while the page goes away. The browser then finishes the call without the page. */
  leaving?: () => boolean;
}

/** The server did not answer, or it answered something that the game cannot use. */
class Failed extends Error {}
interface Reply { status: number; body: Record<string, unknown> }

export class Online {
  private s: State;
  /**
   * The progress as this page knew it the last time. Another tab can write a newer one into the storage.
   * Only a comparison with this copy shows what happened here.
   */
  private seen: CloudSave;
  /** False if the browser does not store anything. A player made there would be lost at once. */
  private usable = true;
  private tail: Promise<unknown> = Promise.resolve();
  private waiting: Promise<Answer> | null = null;
  private timer: ReturnType<typeof setTimeout> | undefined;
  private fails = 0;

  /** `save` is the object that the game plays with. This file changes it in place. */
  constructor(private save: Save, private storage: Pick<Storage, 'getItem' | 'setItem'> | null, private o: OnlineOptions = {}) {
    this.s = this.load();
    this.seen = this.s.last;
    this.touch();
    this.keep();
  }

  get on(): boolean { return this.s.on; }
  get code(): string | null { return this.s.code; }
  get name(): string | null { return this.s.name; }
  /** What the player did on all devices, as far as this one knows. */
  get totals(): { kills: number; castles: number } { return totals(this.s.last); }

  // ---------- the state on the device ----------
  private load(): State {
    let o: Record<string, unknown> = {};
    try { o = (JSON.parse(this.storage?.getItem(ONLINE_KEY) ?? '{}') ?? {}) as Record<string, unknown>; } catch { /* starts fresh */ }
    const device = isDevice(o.device) ? o.device : makeDevice();
    return {
      on: o.on !== false, code: isCode(o.code) ? o.code : null, next: isCode(o.next) ? o.next : null, name: cleanName(o.name), nameSent: o.nameSent === true,
      last: readCloud(o.last) ?? cloudOf(freshSave(), device, { counts: {}, gen: 0, at: 0 }), dirty: o.dirty === true, device,
    };
  }
  private keep(): void {
    try { if (this.storage) this.storage.setItem(ONLINE_KEY, JSON.stringify(this.s)); else this.usable = false; } catch { this.usable = false; }
  }
  /** Another tab can write too, so the stored state is the true one. */
  private fresh(): void { if (this.usable) this.s = this.load(); }
  private time(): number { return (this.o.now ?? Date.now)(); }

  /**
   * Compares the save with the last known one and notes what changed. This also finds changes of an old version,
   * which knows nothing about the server.
   */
  private touch(): boolean {
    this.fresh();
    const was = this.s.last, seen = this.seen;
    const mine = cloudOf(this.save, this.s.device, seen);
    // Only `wipe` deletes progress. An empty save next to known progress is a lost one, or an old version emptied it.
    // The copy of this file brings the progress back. A save that only has less than before comes together with the copy.
    const lost = hasProgress(seen) && !hasProgress(mine), here = !lost && !sameCloud(mine, seen);
    // One more than the last time, so a clock that is wrong does not make this change look old.
    if (here) mine.at = Math.max(this.time(), was.at + 1, seen.at + 1);
    const next = here ? merge(was, mine) : was, changed = !sameCloud(next, was);
    this.s.last = this.seen = next;
    if (changed) { this.s.dirty = true; this.keep(); }
    // Another tab went further. This one follows.
    this.fill();
    return changed;
  }

  /** Takes the copy of the server, together with everything that changed on the device since `sent` went out. */
  private take(sent: CloudSave, got: CloudSave, joined = false): void {
    this.touch();
    const mine = this.s.last;
    // After joining another player, only the deletions since `sent` count, on top of the number of that player.
    const next = sameCloud(mine, sent) ? got : merge(got, joined ? { ...mine, gen: got.gen + mine.gen - sent.gen } : mine);
    this.s.last = this.seen = next;
    this.s.dirty = !sameCloud(next, got);
    this.keep();
    if (this.fill()) this.o.changed?.();
  }
  /** Puts the last known progress into the save of the game. False if it is there already. */
  private fill(): boolean {
    const { last, device } = this.s;
    if (sameCloud(cloudOf(this.save, device, last), last)) return false;
    // The game changes its save in place, so it gets its own copy.
    const { counts, gen: _gen, at: _at, ...progress } = structuredClone(last);
    // Without a row there is nothing to count, or too many devices are there and this one has no place.
    const [kills, castles] = counts[device] ?? (Object.keys(counts).length < DEVICES_MOST ? [0, 0] : [this.save.kills, this.save.castles]);
    Object.assign(this.save, progress, { kills, castles });
    storeSave(this.save, this.storage);
    return true;
  }

  // ---------- calls ----------
  private async call(method: string, path: string, code: string | null, body?: unknown): Promise<Reply> {
    if (this.o.network?.() === false) throw new Failed();
    const stop = new AbortController();
    let timer: ReturnType<typeof setTimeout> | undefined;
    // The race also ends a call that does not listen to the signal. It counts single seconds: while a battle loads, a slow
    // device can be busy for longer than the whole limit, and an answer that is there already must not count as lost.
    const late = new Promise<never>((_, no) => {
      const second = (left: number): void => { timer = setTimeout(() => { if (left > 1) second(left - 1); else { no(new Failed()); stop.abort(); } }, 1000); };
      second(WAIT_S);
    });
    const work = async (): Promise<Reply> => {
      const r = await (this.o.fetch ?? fetch)(path, {
        method, signal: stop.signal, cache: 'no-store', redirect: 'error', keepalive: this.o.leaving?.() === true,
        headers: { ...(code ? { Authorization: `Bearer ${code}` } : {}), ...(body === undefined ? {} : { 'Content-Type': 'application/json' }) },
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
      });
      const v = await r.json() as unknown;
      if (typeof v !== 'object' || v === null) throw new Failed();
      return { status: r.status, body: v as Record<string, unknown> };
    };
    const job = work();
    job.catch(() => undefined);
    try { return await Promise.race([job, late]); } catch { throw new Failed(); } finally { clearTimeout(timer); }
  }
  /** Only the own server says "no_player". A login page of a hotel also answers 401 and must not cost the player the code. */
  private static gone = (r: Reply): boolean => r.status === 401 && r.body.error === 'no_player';
  private static saveOf(r: Reply): CloudSave {
    const save = checkCloud(r.body.save);
    if (!save) throw new Failed();
    return save;
  }

  /** One call after the other, so a sync never runs into a deletion. */
  private queue<T>(job: () => Promise<T>): Promise<T> {
    const p = this.tail.then(job);
    this.tail = p.catch(() => undefined);
    return p;
  }
  private later(ms: number): void {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => { void this.sync(); }, ms);
  }

  /** Sends what is new and takes what other devices sent. Never throws. */
  sync(): Promise<Answer> {
    this.waiting ??= this.queue(() => { this.waiting = null; return this.exchange(); });
    return this.waiting;
  }
  /** The game calls this after each change of its save. The news goes out a moment later. */
  note(): void { if (this.touch()) this.later(BUNDLE_MS); }
  /** Sends at once what still waits, for example when the player leaves the game. */
  flush(): void { this.touch(); if (this.open()) void this.sync(); }
  private open(): boolean { return this.s.on && (this.s.code || this.s.name) !== null && (this.s.dirty || !this.s.nameSent); }

  private async exchange(): Promise<Answer> {
    clearTimeout(this.timer);
    this.touch();
    if (!this.s.on || !this.usable) return 'offline';
    // A visitor who only looks at the game costs nothing and leaves nothing. The name makes the player.
    if (!this.s.code && !this.s.name) return 'ok';
    try {
      const sent = this.s.last, name = this.s.name;
      if (!this.s.code) {
        const code = this.s.next ??= makeCode();
        this.keep();
        const r = await this.call('POST', '/api/player', code, { name, save: sent });
        this.refused(r);
        if (r.status !== 201) throw new Failed();
        const got = Online.saveOf(r);
        this.fresh();
        this.s.code = code;
        this.s.next = null;
        // An earlier try can have made the player with an earlier name.
        this.s.nameSent = r.body.name === this.s.name;
        this.keep();
        this.take(sent, got);
        this.o.changed?.();
      } else {
        const r = await this.call('PUT', '/api/progress', this.s.code, { save: sent });
        if (Online.gone(r)) { this.forget(); return 'ok'; }
        if (r.status !== 200) throw new Failed();
        this.take(sent, Online.saveOf(r));
        // Another device, or the owner of the game, changed the name.
        const now = cleanName(r.body.name);
        if (this.s.nameSent && now && now !== this.s.name) { this.s.name = now; this.keep(); this.o.changed?.(); }
      }
      if (!this.s.nameSent && this.s.name) {
        const mine = this.s.name, r = await this.call('PUT', '/api/name', this.s.code, { name: mine });
        this.refused(r);
        if (r.status !== 200) throw new Failed();
        this.fresh();
        this.s.nameSent = mine === this.s.name;
        this.keep();
      }
      this.fails = 0;
      if (this.open()) this.later(BUNDLE_MS);
      return 'ok';
    } catch {
      if (this.open()) this.later(RETRY_MS * 2 ** Math.min(4, this.fails++));
      return 'offline';
    }
  }

  /** A server with a newer list of bad words can refuse a name that this game took. A name from the word lists always works. */
  private refused(r: Reply): void {
    if (r.status !== 400 || r.body.error !== 'bad_name') return;
    this.fresh();
    this.s.name = randomName(this.o.random);
    this.s.nameSent = false;
    this.keep();
    this.o.changed?.();
    throw new Failed();
  }

  /** The online data is gone, here or on another device. The progress on this device stays, and nothing goes out any more. */
  private forget(): void {
    this.fresh();
    Object.assign(this.s, { on: false, code: null, next: null, nameSent: false, dirty: true });
    this.keep();
    this.o.changed?.();
  }

  // ---------- what the player does ----------
  /** The first name makes the player on the server, a later one changes it. The game goes on at once. */
  setName(text: string): void {
    this.fresh();
    const name = cleanName(text);
    if (!name || name === this.s.name) return;
    this.s.name = name;
    this.s.nameSent = false;
    this.keep();
    void this.sync();
  }

  /** The player deleted the progress. The copies of all devices and of the server follow. */
  wipe(): void {
    this.fresh();
    Object.assign(this.save, freshSave());
    storeSave(this.save, this.storage);
    const gen = Math.max(this.s.last.gen, this.seen.gen) + 1, at = Math.max(this.time(), this.s.last.at + 1);
    this.s.last = this.seen = cloudOf(this.save, this.s.device, { counts: {}, gen, at });
    this.s.dirty = true;
    this.keep();
    this.later(0);
  }

  /** This device joins the player of the code. Both sides keep their best progress. */
  useCode(code: string): Promise<Answer | 'wrong'> {
    return this.queue(async () => {
      this.touch();
      if (!isCode(code)) return 'wrong';
      if (!this.usable) return 'offline';
      if (code === this.s.code) {
        // The own code. There is nobody to join, and what did not go out yet must stay.
        const r = await this.exchange();
        return r === 'ok' && this.s.code !== code ? 'wrong' : r;
      }
      const sent = this.s.last, old = this.s.code ?? this.s.next;
      try {
        const r = await this.call('POST', '/api/recover', code, { save: sent, ...(old ? { leave: old } : {}) });
        if (Online.gone(r)) return 'wrong';
        if (r.status !== 200) throw new Failed();
        const got = Online.saveOf(r);
        this.fresh();
        Object.assign(this.s, { on: true, code, next: null, name: cleanName(r.body.name) ?? this.s.name ?? randomName(this.o.random), nameSent: true });
        this.keep();
        this.take(sent, got, true);
        if (this.open()) this.later(BUNDLE_MS);
        return 'ok';
      } catch { return 'offline'; }
    });
  }

  /** Deletes everything that the server has about this player. */
  deleteOnline(): Promise<Answer> {
    return this.queue(async () => {
      this.fresh();
      const code = this.s.code ?? this.s.next;
      if (!code) { this.forget(); return 'ok'; }
      try {
        const r = await this.call('DELETE', '/api/player', code);
        // "No player" means that an earlier try worked and only its answer got lost.
        if (r.status !== 200 && !Online.gone(r)) throw new Failed();
        this.forget();
        return 'ok';
      } catch { return 'offline'; }
    });
  }

  turnOn(): Promise<Answer> {
    this.fresh();
    this.s.on = true;
    this.keep();
    return this.sync();
  }

  /** One list of the best Romans, or null without a connection. Own news goes out first, so the own place is right. */
  async board(list: List): Promise<Board | null> {
    this.touch();
    if (this.open() && await this.sync() === 'offline' && this.usable) return null;
    try {
      const r = await this.call('GET', `/api/scores?list=${list}`, this.s.code);
      if (r.status !== 200 || !Array.isArray(r.body.top)) throw new Failed();
      const row = (v: Record<string, unknown>, place: number | null, me: boolean): Row => {
        const score = Number(v.score), campaign = list === 'campaign';
        return { place, name: String(v.name), me, battles: campaign ? battlesOf(score) : 0, stars: campaign ? starsOf(score) : 0, waves: campaign ? 0 : score };
      };
      const me = r.body.me as Record<string, unknown> | null;
      return {
        top: (r.body.top as Record<string, unknown>[]).map((v, i) => row(v, i + 1, v.me === true)),
        me: me ? row(me, typeof me.place === 'number' ? me.place : null, true) : null,
      };
    } catch { return null; }
  }
}
