import { freshSave, type Save } from '../../src/core/save';
import { makeCode } from '../../src/online/code';
import { cloudOf, type CloudSave } from '../../src/online/merge';
import worker, { type Env } from '../../src/server/worker';
import { MISSIONS } from '../../src/sim/missions';
import { LocalD1 } from '../../tools/local-api';

export const DEVICE = 'AAAABBBBCCCC';
export const OTHER = 'DDDDEEEEFFFF';
/** The first battles of the campaign, each won with the same number of stars. */
export const won = (n: number, stars = 1): Record<string, number> => Object.fromEntries(MISSIONS.slice(0, n).map((m) => [m.id, stars]));
/** A copy as a device sends it. */
export const cloud = ({ gen = 0, at = 0, counts = {}, ...save }: Partial<Save> & Partial<Pick<CloudSave, 'gen' | 'at' | 'counts'>> = {}, device = DEVICE): CloudSave =>
  cloudOf({ ...freshSave(), ...save }, device, { gen, at, counts });
export const king = (waves = 0, hard = 0) => ({ stars: won(10), king: true, best: { normal: waves, hard } });

export interface Reply { status: number; body: any; headers: Headers } // eslint-disable-line @typescript-eslint/no-explicit-any

/** The Worker with an empty database. `call` sends one request like the game does. */
export async function server(more: Partial<Env> = {}) {
  const db = new LocalD1(), env: Env = { DB: db, ...more };
  const call = async (method: string, path: string, body?: unknown, code?: string | null, headers: Record<string, string> = {}): Promise<Reply> => {
    const r = await worker.fetch(new Request(`https://roma.test${path}`, {
      method,
      headers: { ...(body === undefined ? {} : { 'Content-Type': 'application/json' }), ...(code ? { Authorization: `Bearer ${code}` } : {}), ...headers },
      ...(body === undefined ? {} : { body: typeof body === 'string' ? body : JSON.stringify(body) }),
    }), env);
    return { status: r.status, body: await r.json(), headers: r.headers };
  };
  const join = async (save: Parameters<typeof cloud>[0] = { stars: won(1) }, name = 'Brave Iron Eagle'): Promise<string> => { const code = makeCode(); await call('POST', '/api/player', { name, save: cloud(save) }, code); return code; };
  const put = (code: string | null, save: Parameters<typeof cloud>[0] = {}, device = DEVICE) => call('PUT', '/api/progress', { save: cloud(save, device) }, code);
  const rows = (sql: string) => db.sqlite.prepare(sql).all() as Record<string, unknown>[];
  return { db, env, call, join, put, rows, fetch: ((path: string, init: RequestInit) => worker.fetch(new Request(`https://roma.test${path}`, init), env)) as typeof fetch };
}

export const memory = (start: Record<string, string> = {}) => {
  const m = { ...start };
  return { getItem: (k: string) => m[k] ?? null, setItem: (k: string, v: string) => { m[k] = v; }, m };
};
