/**
 * The online part of the game on Cloudflare Workers: progress and the lists of the best Romans.
 * Only /api/* runs this code. All other addresses are static files.
 *
 *   POST   /api/player        code  makes a player         { name, save }   -> 201 { name, save }
 *   PUT    /api/progress      code  stores and merges      { save }         -> { name, save }
 *   PUT    /api/name          code  changes the name       { name }         -> { name }
 *   GET    /api/scores?list=        the 20 best            code only for the own place -> { top, me }
 *   POST   /api/recover       code  one more device joins  { save, leave? } -> { name, save }
 *   DELETE /api/player        code  deletes everything of the player        -> { deleted }
 *
 * The device chooses the code of a new player. So the same call can come again after a lost answer, and it makes only one player.
 * "list" is campaign, normal, or hard. There is no call that sends a score: the lists come from the stored progress.
 * "code" is the secret code in the header "Authorization: Bearer ROMA-XXXX-XXXX-XXXX". It never stands in an address.
 * This code writes no log and stores no address of a visitor.
 */
import { isCode } from '../online/code';
import { checkCloud, join, merge, readCloud, type CloudSave } from '../online/merge';
import { cleanName } from '../online/names';
import { isList, isPossible, LISTS, scoreOf } from '../online/ranking';
import { SCHEMA } from './schema';

/** The small part of Cloudflare D1 that this Worker uses. The tests fill it with the SQLite of Node. */
export interface Statement {
  bind(...values: (string | number)[]): Statement;
  first<T>(): Promise<T | null>;
  all<T>(): Promise<{ results: T[] }>;
  run(): Promise<{ meta: { changes: number } }>;
}
export interface Database { prepare(sql: string): Statement; batch(list: Statement[]): Promise<unknown> }
export interface Limiter { limit(o: { key: string }): Promise<{ success: boolean }> }
export interface Env {
  /** Missing in a preview build of a branch. The API then answers 503, and the game goes on without it. */
  DB?: Database;
  ASSETS?: { fetch(request: Request): Promise<Response> };
  /** Calls of one address for each minute. */
  LIMIT_CALLS?: Limiter;
  /** New players and secret codes of one address for each minute. */
  LIMIT_KEYS?: Limiter;
  /** New players of all addresses together, so that nobody fills the database. */
  LIMIT_NEW?: Limiter;
}

const BODY_MOST = 8192;
const TOP = 20;
/** The own place is counted up to here, so one look at the list never reads the whole table. */
const PLACE_MOST = 1000;

const HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex, nofollow',
  'Referrer-Policy': 'no-referrer',
  'Strict-Transport-Security': 'max-age=31536000',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
};
const answer = (body: unknown, status = 200, more: Record<string, string> = {}): Response =>
  new Response(JSON.stringify(body), { status, headers: { ...HEADERS, ...more } });

/** An answer that ends the work early. `error` is a short word for the game and tells nothing about the inside. */
class Refuse extends Error {
  constructor(readonly status: number, readonly error: string, readonly headers: Record<string, string> = {}) { super(error); }
}
const bad = () => new Refuse(400, 'bad_input');
const noPlayer = () => new Refuse(401, 'no_player');

/** All that the work on one call needs. */
interface Call { request: Request; env: Env; db: Database; body: Record<string, unknown>; visitor: string }
interface Player { id: string; name: string; save: string; shared: number }

async function sha256(text: string): Promise<string> {
  const bytes = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

async function readBody(request: Request): Promise<Record<string, unknown>> {
  // A page of another site cannot send this type without asking first, and this API never says yes.
  if (!/^application\/json(;|$)/i.test(request.headers.get('content-type') ?? '')) throw new Refuse(415, 'json_only');
  if (Number(request.headers.get('content-length') ?? 0) > BODY_MOST) throw new Refuse(413, 'too_big');
  const chunks: Uint8Array[] = [];
  let size = 0;
  if (request.body) {
    const reader = request.body.getReader();
    for (let r = await reader.read(); !r.done; r = await reader.read()) {
      size += r.value.byteLength;
      if (size > BODY_MOST) { await reader.cancel(); throw new Refuse(413, 'too_big'); }
      chunks.push(r.value);
    }
  }
  const all = new Uint8Array(size);
  let at = 0;
  for (const c of chunks) { all.set(c, at); at += c.byteLength; }
  let v: unknown;
  try { v = JSON.parse(new TextDecoder().decode(all)); } catch { throw bad(); }
  if (typeof v !== 'object' || v === null || Array.isArray(v)) throw bad();
  return v as Record<string, unknown>;
}

function readSave(v: unknown): CloudSave {
  const save = checkCloud(v);
  if (!save) throw bad();
  if (!isPossible(save)) throw new Refuse(400, 'impossible');
  // A device with a wrong clock must not stay "the newest" for ever.
  return { ...save, at: Math.min(save.at, Date.now()) };
}

/** The game checks the name with the same rules, so this only stops other programs, and a game with an older list of bad words. */
function readName(v: unknown): string {
  const name = cleanName(v);
  if (!name) throw typeof v === 'string' ? new Refuse(400, 'bad_name') : bad();
  return name;
}

function codeOf(request: Request): string | null {
  const code = /^Bearer (\S+)$/.exec(request.headers.get('authorization') ?? '')?.[1];
  return isCode(code) ? code : null;
}
const findPlayer = async (db: Database, code: string): Promise<Player | null> =>
  db.prepare('SELECT id, name, save, shared FROM players WHERE code_hash = ?').bind(await sha256(code)).first<Player>();
async function needPlayer(db: Database, request: Request): Promise<Player> {
  const code = codeOf(request), p = code && await findPlayer(db, code);
  if (!p) throw noPlayer();
  return p;
}

/**
 * One internet connection gets a whole /64 network of IPv6 addresses. If each address counted alone,
 * one visitor could take a new one for each call and never reach a limit. So only the network counts.
 */
export function networkOf(ip: string): string {
  if (!ip.includes(':')) return ip;
  // An IPv4 address in the form of IPv6, for example ::ffff:203.0.113.77.
  const v4 = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/i.exec(ip)?.[1];
  if (v4) return v4;
  const [head = '', tail] = ip.toLowerCase().split('::'), left = head ? head.split(':') : [], right = tail ? tail.split(':') : [];
  const gap = tail === undefined ? [] : Array<string>(Math.max(0, 8 - left.length - right.length)).fill('0');
  return [...left, ...gap, ...right].slice(0, 4).map((g) => g.replace(/^0+(?=.)/, '')).join(':');
}
/** Cloudflare sets this header. Only a hash with the date goes to the counter of the limit, and nothing of it is stored here. */
const visitorOf = async (request: Request): Promise<string> =>
  (await sha256(`roma ${new Date().toISOString().slice(0, 10)} ${networkOf(request.headers.get('cf-connecting-ip') ?? '')}`)).slice(0, 24);
async function limit(limiter: Limiter | undefined, key: string): Promise<void> {
  let ok = true;
  // Without the limiter, or with a broken one, the API still works.
  try { if (limiter) ok = (await limiter.limit({ key })).success; } catch { ok = true; }
  if (!ok) throw new Refuse(429, 'too_many', { 'Retry-After': '60' });
}

/** The columns of the lists and their values for a copy. The time only changes when the number does, so the first one who came there stays first. */
const LIST_SETS = LISTS.map((l) => `${l}_at = iif(${l} = ?, ${l}_at, ?), ${l} = ?`).join(', ');
const listSets = (save: CloudSave, now: number): number[] => LISTS.flatMap((l) => { const n = scoreOf(save, l); return [n, now, n]; });

async function newPlayer({ request, env, db, body, visitor }: Call): Promise<Response> {
  await limit(env.LIMIT_KEYS, `new ${visitor}`);
  const code = codeOf(request);
  if (!code) throw bad();
  const save = readSave(body.save), name = readName(body.name);
  await limit(env.LIMIT_NEW, 'all');
  const now = Date.now(), columns = LISTS.flatMap((l) => [l, `${l}_at`]);
  const done = await db.prepare(`INSERT INTO players (id, code_hash, name, save, ${columns.join(', ')}, created_at, updated_at) VALUES (?, ?, ?, ?, ${columns.map(() => '?').join(', ')}, ?, ?) ON CONFLICT (code_hash) DO NOTHING`)
    .bind(crypto.randomUUID(), await sha256(code), name, JSON.stringify(save), ...LISTS.flatMap((l) => [scoreOf(save, l), now]), now, now).run();
  if (done.meta.changes > 0) return answer({ name, save }, 201);
  // The player is there already: the answer to an earlier try got lost.
  const had = await store(db, request, save, false);
  return answer({ name: had.player.name, save: had.save }, 201);
}

/** Brings the copy of the device and the stored copy together. It writes only if something changed. */
async function store(db: Database, request: Request, device: CloudSave, joins: boolean): Promise<{ player: Player; save: CloudSave }> {
  for (let i = 0; i < 4; i++) {
    const player = await needPlayer(db, request);
    let stored: CloudSave | null = null;
    try { stored = readCloud(JSON.parse(player.save)); } catch { /* A broken copy gives way to the one of the device. */ }
    const save = stored ? (joins ? join : merge)(stored, device) : device, text = JSON.stringify(save), now = Date.now();
    if (text === player.save && (!joins || player.shared)) return { player, save };
    // Another device can write at the same moment. Then nothing changes here, and the next round reads the new copy.
    const done = await db.prepare(`UPDATE players SET save = ?, shared = max(shared, ?), updated_at = ?, ${LIST_SETS} WHERE id = ? AND save = ?`)
      .bind(text, joins ? 1 : 0, now, ...listSets(save, now), player.id, player.save).run();
    if (done.meta.changes > 0) return { player, save };
  }
  throw new Refuse(503, 'busy');
}

async function progress({ request, db, body }: Call): Promise<Response> {
  const { player, save } = await store(db, request, readSave(body.save), false);
  return answer({ name: player.name, save });
}

async function recover({ request, env, db, body, visitor }: Call): Promise<Response> {
  await limit(env.LIMIT_KEYS, `code ${visitor}`);
  const device = readSave(body.save);
  if (body.leave !== undefined && !isCode(body.leave)) throw bad();
  const { player, save } = await store(db, request, device, true);
  // The device had a player of its own, and its progress came along. If no other device uses that player, it goes away.
  // Otherwise the same child stands in the lists two times, and nobody can delete the old entry.
  const old = isCode(body.leave) ? await findPlayer(db, body.leave) : null;
  if (old && old.id !== player.id && !old.shared) await deletion(db, old.id).run();
  return answer({ name: player.name, save });
}

async function rename({ request, db, body }: Call): Promise<Response> {
  const name = readName(body.name), player = await needPlayer(db, request);
  if (name !== player.name) await db.prepare('UPDATE players SET name = ?, updated_at = ? WHERE id = ?').bind(name, Date.now(), player.id).run();
  return answer({ name });
}

const deletion = (db: Database, id: string): Statement => db.prepare('DELETE FROM players WHERE id = ?').bind(id);
async function remove({ request, db }: Call): Promise<Response> {
  await deletion(db, (await needPlayer(db, request)).id).run();
  return answer({ deleted: true });
}

/** Names and numbers only. With equal numbers the one who came there first stands first. `list` is one of three fixed words, so it can stand in the SQL. */
async function best({ request, db }: Call): Promise<Response> {
  const list = new URL(request.url).searchParams.get('list');
  if (!isList(list)) throw bad();
  const code = codeOf(request), player = code ? await findPlayer(db, code) : null;
  const { results } = await db.prepare(`SELECT id, name, ${list} AS score FROM players WHERE ${list} > 0 ORDER BY ${list} DESC, ${list}_at LIMIT ${TOP}`).all<{ id: string; name: string; score: number }>();
  const top = results.map((r) => ({ name: r.name, score: r.score, ...(r.id === player?.id ? { me: true } : {}) }));
  let me: { place: number | null; name: string; score: number } | null = null;
  const inTop = results.findIndex((r) => r.id === player?.id);
  if (inTop >= 0) me = { place: inTop + 1, name: results[inTop]!.name, score: results[inTop]!.score };
  else if (player) {
    const own = await db.prepare(`SELECT ${list} AS score, ${list}_at AS at FROM players WHERE id = ?`).bind(player.id).first<{ score: number; at: number }>();
    if (own && own.score > 0) {
      const count = async (where: string, ...values: number[]) =>
        (await db.prepare(`SELECT count(*) AS n FROM (SELECT 1 FROM players WHERE ${list} > 0 AND ${where} LIMIT ${PLACE_MOST})`).bind(...values).first<{ n: number }>())?.n ?? 0;
      const place = await count(`${list} > ?`, own.score) + await count(`${list} = ? AND ${list}_at < ?`, own.score, own.at) + 1;
      me = { place: place > PLACE_MOST ? null : place, name: player.name, score: own.score };
    }
  }
  return answer({ top, me });
}

type Work = (call: Call) => Promise<Response>;
const ROUTES: Record<string, Record<string, Work>> = {
  '/api/player': { POST: newPlayer, DELETE: remove },
  '/api/progress': { PUT: progress },
  '/api/name': { PUT: rename },
  '/api/scores': { GET: best },
  '/api/recover': { POST: recover },
};

async function api(request: Request, env: Env, path: string): Promise<Response> {
  try {
    const route = Object.hasOwn(ROUTES, path) ? ROUTES[path]! : null;
    if (!route) throw new Refuse(404, 'not_found');
    const work = Object.hasOwn(route, request.method) ? route[request.method]! : null;
    if (!work) throw new Refuse(405, 'wrong_method', { Allow: Object.keys(route).join(', ') });
    const db = env.DB;
    if (!db) throw new Refuse(503, 'no_database');
    const visitor = await visitorOf(request);
    await limit(env.LIMIT_CALLS, visitor);
    const call: Call = { request, env, db, visitor, body: request.method === 'GET' || request.method === 'DELETE' ? {} : await readBody(request) };
    try { return await work(call); } catch (e) {
      if (!(e instanceof Error) || !/no such table/i.test(e.message)) throw e;
      // The very first call on a new database.
      await db.batch(SCHEMA.map((sql) => db.prepare(sql)));
      return await work(call);
    }
  } catch (e) {
    // The reason stays inside. A full database or a used-up daily limit also ends here.
    return e instanceof Refuse ? answer({ error: e.error }, e.status, e.headers) : answer({ error: 'try_later' }, 503);
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === '/api' || pathname.startsWith('/api/')) return api(request, env, pathname);
    // Static files do not come here. Only an address without a file does, and then the assets answer as before.
    return env.ASSETS ? env.ASSETS.fetch(request) : new Response('Not found', { status: 404 });
  },
};
