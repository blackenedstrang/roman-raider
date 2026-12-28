import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { loadSave, SAVE_KEY, storeSave, type Save } from '../../src/core/save';
import { BUNDLE_MS, Online, ONLINE_KEY, type OnlineOptions } from '../../src/online/sync';
import { king, memory, server, won } from './helpers';

type Server = Awaited<ReturnType<typeof server>>;
/** A device with its own storage. Its player already entered a name. `restart` loads the page again. */
function device(s: Server, start: Record<string, string> = {}, more: OnlineOptions = {}) {
  const storage = memory({ [ONLINE_KEY]: '{"name":"Brave Iron Eagle"}', ...start });
  const d = {
    storage, calls: [] as string[], down: null as null | 'offline' | 'error' | 'hangs' | 'html' | 'hotel' | 'lost', changed: 0,
    save: null as unknown as Save, online: null as unknown as Online,
    restart() {
      d.save = loadSave(storage);
      d.online = new Online(d.save, storage, { changed: () => { d.changed++; }, fetch: d.fetch, ...more });
    },
    /** The game changes its save and stores it. */
    play(change: Partial<Save>) { Object.assign(d.save, change); storeSave(d.save, storage); d.online.note(); },
    fetch: (async (path: string, init: RequestInit) => {
      d.calls.push(`${init.method} ${path}`);
      if (d.down === 'offline') throw new TypeError('Failed to fetch');
      if (d.down === 'hangs') return new Promise(() => undefined);
      if (d.down === 'error') return new Response('{"error":"try_later"}', { status: 503 });
      if (d.down === 'html') return new Response('<html>Welcome</html>', { status: 200 });
      if (d.down === 'hotel') return new Response('{"message":"log in"}', { status: 401 });
      // The server does its work, and only the answer gets lost.
      if (d.down === 'lost') { await s.fetch(path, init); throw new TypeError('Failed to fetch'); }
      return s.fetch(path, init);
    }) as typeof fetch,
    saved: () => JSON.parse(storage.m[SAVE_KEY]!) as Save,
  };
  d.restart();
  return d;
}
let s: Server;
beforeEach(async () => { vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'], now: 1_800_000_000_000 }); s = await server(); });
afterEach(() => { vi.useRealTimers(); });
const later = (ms = 1000) => vi.advanceTimersByTimeAsync(ms);
const names = () => s.rows('SELECT name FROM players').map((r) => r.name);
const stored = () => JSON.parse(s.rows('SELECT save FROM players')[0]!.save as string) as Save;

describe('the name', () => {
  const visitor = (more: Record<string, string> = {}) => device(s, { [ONLINE_KEY]: '{}', ...more });
  it('makes the player at once, and stays after a restart', async () => {
    const a = visitor();
    expect(a.online.name).toBe(null);
    a.online.setName('  Bold   Max ');
    expect(a.online.name).toBe('Bold Max');
    await a.online.sync();
    expect(a.calls[0]).toBe('POST /api/player');
    expect(names()).toEqual(['Bold Max']);
    a.restart();
    expect([a.online.name, a.online.code === null]).toEqual(['Bold Max', false]);
  });
  it('waits on the device when the server is away, and the player is made later', async () => {
    const a = visitor();
    a.down = 'offline';
    a.online.setName('Max');
    await a.online.sync();
    a.play({ stars: won(1) });
    a.restart();
    expect(a.online.name).toBe('Max');
    a.down = null;
    await a.online.sync();
    expect(names()).toEqual(['Max']);
    expect(stored().stars).toEqual(won(1));
  });
  it('a lost answer does not make the player two times, also after a restart and with a new name', async () => {
    const a = visitor();
    a.play({ stars: won(3) });
    a.down = 'lost';
    a.online.setName('Max');
    await a.online.sync();
    expect([a.online.code, names()]).toEqual([null, ['Max']]);
    a.restart();
    a.down = null;
    a.play({ stars: won(4) });
    a.online.setName('Rex');
    await a.online.sync();
    expect(names()).toEqual(['Rex']);
    expect(stored().stars).toEqual(won(4));
    await a.online.deleteOnline();
    expect(names()).toEqual([]);
  });
  it('a lost answer and then the code of another player leave no second player behind', async () => {
    const a = device(s), b = visitor();
    a.play({ stars: won(2) });
    await a.online.sync();
    b.down = 'lost';
    b.online.setName('Max');
    await b.online.sync();
    expect(names()).toHaveLength(2);
    b.down = null;
    expect(await b.online.useCode(a.online.code!)).toBe('ok');
    expect(names()).toEqual(['Brave Iron Eagle']);
  });
  it('is no key: the same name on another device is another player', async () => {
    const a = visitor(), b = visitor();
    a.play({ stars: won(8) });
    a.online.setName('Max'); b.online.setName('Max');
    await Promise.all([a.online.sync(), b.online.sync()]);
    await b.online.sync();
    expect([b.save.stars, names()]).toEqual([{}, ['Max', 'Max']]);
    expect(a.online.code).not.toBe(b.online.code);
  });
  it('a bad name does not get in', async () => {
    const a = visitor();
    for (const n of ['', 'a', 'x.com', '1d10t']) a.online.setName(n);
    await a.online.sync();
    expect([a.online.name, a.calls]).toEqual([null, []]);
  });
  it('that only the server refuses gives way to a random one, and the owner can change a name', async () => {
    let refuse = true;
    const a = device(s, {}, { random: () => 0.5, fetch: (async (path: string, init: RequestInit) => (refuse ? new Response('{"error":"bad_name"}', { status: 400 }) : s.fetch(path, init))) as typeof fetch });
    await a.online.sync();
    const random = a.online.name!;
    expect(random).not.toBe('Brave Iron Eagle');
    refuse = false;
    await a.online.sync();
    expect(names()).toEqual([random]);
    s.db.sqlite.exec("UPDATE players SET name = 'Lucky Star Fox'");
    await a.online.sync();
    expect(a.online.name).toBe('Lucky Star Fox');
  });
});

describe('sync', () => {
  it('sends nothing for a visitor without a name', async () => {
    const a = device(s, { [ONLINE_KEY]: '{}' });
    a.play({ stars: won(1), music: 0 });
    await later(BUNDLE_MS * 2);
    a.online.flush();
    await a.online.sync();
    expect([a.calls, a.online.code]).toEqual([[], null]);
  });
  it('makes one player, also with many calls at the same time', async () => {
    const a = device(s);
    a.play({ stars: won(1) });
    await Promise.all([a.online.sync(), a.online.sync(), a.online.sync()]);
    expect(a.calls).toEqual(['POST /api/player']);
    a.calls.length = 0;
    a.restart();
    await a.online.sync();
    expect(a.calls).toEqual(['PUT /api/progress']);
    expect(names()).toHaveLength(1);
  });
  it('takes the progress of an old version along', async () => {
    const a = device(s, { [SAVE_KEY]: '{"v":1,"gold":12.5,"stars":{"bandits":3,"gauls":1},"owned":["spatha"],"kills":70}' });
    await a.online.sync();
    expect(stored()).toMatchObject({ gold: 12, stars: { bandits: 3, gauls: 1 }, owned: ['spatha'] });
    expect(a.online.totals.kills).toBe(70);
    // The old version goes on with the same save later, and knows nothing about the server.
    storeSave({ ...a.save, stars: won(3), kills: 90 }, a.storage);
    a.restart();
    await a.online.sync();
    expect(stored().stars).toEqual({ bandits: 3, gauls: 1, night: 1 });
    expect(a.online.totals.kills).toBe(90);
  });
  it('sends many changes in one call, and sound and camera in no call', async () => {
    const a = device(s);
    a.play({ stars: won(1) });
    await a.online.sync();
    a.calls.length = 0;
    for (let i = 0; i < 6; i++) { a.play({ gold: i + 1 }); await later(300); }
    expect(a.calls).toEqual([]);
    await later(BUNDLE_MS);
    await a.online.sync();
    expect(a.calls.length).toBeLessThanOrEqual(2);
    expect(stored().gold).toBe(6);
    a.calls.length = 0;
    a.play({ sound: 0, music: 0, sens: 2, shake: false });
    await later(BUNDLE_MS * 3);
    a.online.flush();
    expect(a.calls).toEqual([]);
  });
  it.each(['offline', 'error', 'hangs', 'html', 'hotel'] as const)('goes on when the server is away (%s), and sends the change later', async (how) => {
    const a = device(s);
    a.play({ stars: won(1) });
    await a.online.sync();
    a.down = how;
    a.play({ stars: won(2) });
    const r = a.online.sync();
    await later(7000);
    expect(await r).toBe('offline');
    expect(a.saved().stars).toEqual(won(2));
    expect(a.online.code).not.toBe(null);
    a.restart();
    a.down = null;
    expect(await a.online.sync()).toBe('ok');
    expect(stored().stars).toEqual(won(2));
  });
  it('tries again by itself, with longer and longer pauses', async () => {
    const a = device(s);
    a.down = 'offline';
    a.play({ stars: won(1) });
    await a.online.sync();
    await later(3 * 60 * 60_000);
    expect(a.calls.length).toBeGreaterThan(5);
    expect(a.calls.length).toBeLessThan(20);
    a.down = null;
    const n = a.calls.length;
    for (let i = 0; a.calls.length === n && i < 17 * 60; i++) await later(1000);
    await vi.waitFor(() => expect(a.online.code).not.toBe(null));
  });
  it('starts no call when the device knows that it has no network', async () => {
    const a = device(s, {}, { network: () => false });
    a.play({ stars: won(1) });
    expect(await a.online.sync()).toBe('offline');
    expect(a.calls).toEqual([]);
  });
  it('makes no player when the browser stores nothing', async () => {
    const a = device(s), bad = { getItem: () => { throw new Error('blocked'); }, setItem: () => { throw new Error('blocked'); } };
    for (const storage of [null, bad]) {
      const save = loadSave(storage), o = new Online(save, storage, { fetch: a.fetch });
      save.stars = won(3); storeSave(save, storage); o.note(); o.setName('Max');
      await o.sync();
      expect(await o.useCode('ROMA-AAAA-AAAA-AAAA')).toBe('offline');
      expect([save.stars, o.name]).toEqual([won(3), 'Max']);
    }
    expect(a.calls).toEqual([]);
  });
  it('survives a broken state and wrong answers', async () => {
    const start = { [SAVE_KEY]: JSON.stringify({ stars: won(3) }) };
    for (const text of ['{', 'null', '5', '{"code":"x","name":[99,0,0],"last":{"stars":99},"device":5}', '{"last":[]}']) {
      const a = device(s, { [ONLINE_KEY]: text, ...start });
      expect(await a.online.sync()).toBe('ok');
      expect(a.save.stars).toEqual(won(3));
    }
    const a = device(s, start, { fetch: (async () => new Response('{"code":"ROMA-AAAA-AAAA-AAAA","save":{"stars":99}}', { status: 201 })) as unknown as typeof fetch });
    expect(await a.online.sync()).toBe('offline');
    expect([a.save.stars, a.online.code]).toEqual([won(3), null]);
  });
  it('keeps a change that the player makes while a call runs', async () => {
    const a = device(s);
    a.play({ stars: won(1), gold: 30 });
    const r = a.online.sync();
    a.play({ stars: won(2), gold: 44 });
    await r;
    expect(a.save).toMatchObject({ stars: won(2), gold: 44 });
    await a.online.sync();
    expect(stored()).toMatchObject({ stars: won(2), gold: 44 });
  });
  it('the game keeps its own object, and a stranger field of a newer version stays', async () => {
    const a = device(s, { [SAVE_KEY]: '{"later":{"x":1}}' }), save = a.save, code = await s.join({ stars: won(4), owned: ['spatha'] });
    await a.online.useCode(code);
    expect(a.save).toBe(save);
    expect(a.saved()).toMatchObject({ later: { x: 1 }, stars: won(4), owned: ['spatha'] });
    // What the game changes later must not change the copy of the sync without a note.
    save.owned.push('round'); a.play({});
    expect(await a.online.sync()).toBe('ok');
    expect(stored().owned).toEqual(['round', 'spatha']);
  });
});

describe('two devices', () => {
  async function pair() {
    const a = device(s), b = device(s);
    a.play({ stars: won(4), gold: 60, owned: ['spatha'], hard: true, kills: 100, castles: 3 });
    await a.online.sync();
    await later();
    b.play({ sound: 0.1, gold: 7, kills: 5 });
    expect(await b.online.useCode(a.online.code!)).toBe('ok');
    return { a, b };
  }
  it('share one player after the code is typed', async () => {
    const { a, b } = await pair();
    expect(b.save).toMatchObject({ stars: won(4), gold: 60, owned: ['spatha'], hard: true, sound: 0.1 });
    expect(b.changed).toBe(1);
    expect(b.online.name).toEqual(a.online.name);
    await later();
    b.play({ stars: won(5), gold: 10 });
    await b.online.sync(); await a.online.sync();
    expect(a.save).toMatchObject({ stars: won(5), gold: 10, sound: 0.9 });
    expect(a.saved().stars).toEqual(won(5));
    a.online.setName('Lucky Moon Bear');
    await a.online.sync(); await b.online.sync();
    expect(b.online.name).toBe('Lucky Moon Bear');
    expect(names()).toHaveLength(1);
  });
  it('that both played without the internet lose no victory, no thing, and no record', async () => {
    const { a, b } = await pair();
    a.down = b.down = 'offline';
    a.play({ stars: { ...won(6), bandits: 3 }, owned: ['spatha', 'round'], army: { legion: 12, archers: 2, riders: 0, level: 1 }, kills: 130 });
    await a.online.sync(); await later();
    b.play({ stars: { ...won(5, 2) }, owned: ['spatha', 'chain'], army: { legion: 8, archers: 4, riders: 0, level: 3 }, kills: 25 });
    await b.online.sync();
    a.down = b.down = null;
    for (const d of [a, b, a]) { d.restart(); await d.online.sync(); }
    for (const d of [a, b]) {
      expect(d.save).toMatchObject({ stars: { ...won(6), ...won(5, 2), bandits: 3 }, owned: ['chain', 'round', 'spatha'], army: { legion: 12, archers: 4, riders: 0, level: 3 } });
      expect(d.online.totals).toEqual({ kills: 155, castles: 3 });
    }
    expect([a.save.kills, b.save.kills]).toEqual([130, 25]);
  });
  it('deleted progress does not come back, from the server or from the other device', async () => {
    const { a, b } = await pair();
    await b.online.sync(); await later();
    a.online.wipe();
    expect([a.save.stars, a.save.gold, a.saved().owned]).toEqual([{}, 0, []]);
    await a.online.sync();
    a.restart();
    await a.online.sync();
    expect(a.save).toMatchObject({ stars: {}, gold: 0, kills: 0 });
    await b.online.sync();
    expect(b.save).toMatchObject({ stars: {}, kills: 0, sound: 0.1 });
    await a.online.sync();
    expect([a.save.stars, a.online.totals]).toEqual([{}, { kills: 0, castles: 0 }]);
  });
  it('a deletion without a connection also wins, even over newer play on the other device', async () => {
    const { a, b } = await pair();
    a.down = 'offline';
    a.online.wipe();
    await a.online.sync(); await later();
    b.play({ stars: won(9) });
    await b.online.sync();
    a.down = null;
    a.play({ stars: won(1) });
    await a.online.sync(); await b.online.sync();
    expect([a.save.stars, b.save.stars]).toEqual([won(1), won(1)]);
  });
  it('a deletion while a call runs stays a deletion', async () => {
    const a = device(s);
    a.play({ stars: won(6) });
    await a.online.sync();
    const r = a.online.sync();
    a.online.wipe();
    await r;
    await a.online.sync();
    a.restart();
    await a.online.sync();
    expect([a.save.stars, stored().stars]).toEqual([{}, {}]);
  });
  it('a device with a slow clock keeps its new gold', async () => {
    const { b } = await pair(), a = device(s, b.storage.m, { now: () => 1_000_000 });
    a.play({ gold: 5 });
    await a.online.sync();
    expect([a.save.gold, stored().gold]).toEqual([5, 5]);
  });
  it('a lost, broken, or emptied save is not a deletion: the progress comes back', async () => {
    for (const text of ['{"sta', '{}', JSON.stringify(loadSave(null)), undefined]) {
      const a = device(s);
      a.play({ stars: won(6), gold: 30 });
      await a.online.sync();
      if (text) a.storage.m[SAVE_KEY] = text; else delete a.storage.m[SAVE_KEY];
      a.restart();
      expect(a.save).toMatchObject({ stars: won(6), gold: 30 });
      await a.online.sync();
      expect(a.saved().stars).toEqual(won(6));
    }
  });
  it('an old version that stayed open in another tab does not take progress away', async () => {
    const a = device(s), old = loadSave(a.storage);
    a.play({ ...king(12), owned: ['spatha'] });
    await a.online.sync();
    storeSave({ ...old, stars: won(1), gold: 5 }, a.storage);
    a.restart();
    await a.online.sync();
    expect(a.save).toMatchObject({ stars: won(10), king: true, best: { normal: 12 }, owned: ['spatha'] });
    expect(stored().stars).toEqual(won(10));
  });
  it('two tabs of one browser come together, also after a deletion', async () => {
    const a = device(s), b = device(s);
    b.storage.m = a.storage.m; b.storage.getItem = a.storage.getItem; b.storage.setItem = a.storage.setItem; b.restart();
    a.play({ stars: won(2) }); b.play({ owned: ['spatha'] });
    expect(b.save).toMatchObject({ stars: won(2), owned: ['spatha'] });
    a.online.wipe();
    b.play({ sound: 0.3 });
    expect(b.save).toMatchObject({ stars: {}, owned: [], sound: 0.3 });
  });
  it('the own code takes nothing away that did not go out yet', async () => {
    const a = device(s);
    a.play({ gold: 100, stars: won(1) });
    await a.online.sync();
    const code = a.online.code!;
    await later();
    a.down = 'offline';
    a.play({ gold: 900, worn: { weapon: 'spatha' }, owned: ['spatha'] });
    expect(await a.online.useCode(code)).toBe('offline');
    a.down = null;
    expect(await a.online.useCode(code)).toBe('ok');
    expect([a.save.gold, a.save.worn, a.online.code]).toEqual([900, { weapon: 'spatha' }, code]);
    expect([stored().gold, s.rows('SELECT shared FROM players')]).toEqual([900, [{ shared: 0 }]]);
    await s.call('DELETE', '/api/player', undefined, code);
    expect(await a.online.useCode(code)).toBe('wrong');
  });
  it('a wrong code changes nothing', async () => {
    const { b } = await pair(), was = b.online.code;
    expect(await b.online.useCode('ROMA-AAAA-AAAA-AAAA')).toBe('wrong');
    expect(await b.online.useCode('hello')).toBe('wrong');
    b.down = 'offline';
    expect(await b.online.useCode('ROMA-AAAA-AAAA-AAAA')).toBe('offline');
    expect([b.online.code, b.save.stars]).toEqual([was, won(4)]);
  });
});

describe('lists and online data', () => {
  it('shows the three lists with the own place', async () => {
    const a = device(s);
    await s.join(king(30), 'Max');
    a.play({ stars: won(10, 2), king: true, best: { normal: 12, hard: 4 } });
    expect(await a.online.board('campaign')).toEqual({
      top: [{ place: 1, name: 'Brave Iron Eagle', me: true, battles: 10, stars: 20, waves: 0 }, { place: 2, name: 'Max', me: false, battles: 10, stars: 10, waves: 0 }],
      me: { place: 1, name: 'Brave Iron Eagle', me: true, battles: 10, stars: 20, waves: 0 },
    });
    expect((await a.online.board('normal'))!.top.map((r) => [r.name, r.waves])).toEqual([['Max', 30], ['Brave Iron Eagle', 12]]);
    expect((await a.online.board('hard'))!.me).toMatchObject({ place: 1, waves: 4 });
    a.down = 'offline';
    expect(await a.online.board('normal')).toBe(null);
  });
  it('deletes the online data, keeps the progress here, and sends nothing until the player wants it', async () => {
    const a = device(s), b = device(s);
    a.play({ stars: won(3) });
    await a.online.sync();
    await b.online.useCode(a.online.code!);
    expect(await a.online.deleteOnline()).toBe('ok');
    expect(s.rows('SELECT * FROM players')).toEqual([]);
    a.calls.length = 0;
    a.play({ stars: won(4) });
    await a.online.sync();
    a.restart();
    a.online.flush();
    await a.online.sync();
    expect([a.calls, a.save.stars]).toEqual([[], won(4)]);
    // The other device must not bring the deleted data back.
    b.play({ stars: won(5) });
    await b.online.sync();
    await later(60 * 60_000);
    expect([b.online.on, b.save.stars]).toEqual([false, won(5)]);
    expect(s.rows('SELECT * FROM players')).toEqual([]);
    expect(await a.online.turnOn()).toBe('ok');
    expect(a.online.code).not.toBe(null);
    expect(stored().stars).toEqual(won(4));
  });
  it('says so when the deletion did not work, and a second try after a lost answer works', async () => {
    const a = device(s);
    a.play({ stars: won(3) });
    await a.online.sync();
    const code = a.online.code!;
    a.down = 'error';
    expect(await a.online.deleteOnline()).toBe('offline');
    expect(a.online.code).toBe(code);
    a.down = null;
    await s.call('DELETE', '/api/player', undefined, code);
    expect(await a.online.deleteOnline()).toBe('ok');
    expect(a.online.on).toBe(false);
  });
});
