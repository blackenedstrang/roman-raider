/**
 * Runs the Worker of src/server without Cloudflare: the SQLite of Node stands in for the D1 database.
 * The unit tests use it, and `npm run dev` and `npm run preview` answer /api/ with it. The data is gone when they stop.
 */
import type { IncomingMessage, ServerResponse } from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import worker, { type Database, type Env, type Statement } from '../src/server/worker';

type Value = string | number;

export class LocalD1 implements Database {
  /** Every statement that ran, for the tests that count them. */
  readonly ran: string[] = [];
  readonly sqlite = new DatabaseSync(':memory:');

  prepare(sql: string): Statement {
    const make = (values: Value[]): Statement & { now(): void } => {
      // D1 finds an error only when the statement runs, and it puts its own name before the text.
      const go = <T>(f: () => T): T => { this.ran.push(sql); try { return f(); } catch (e) { throw new Error(`D1_ERROR: ${(e as Error).message}: SQLITE_ERROR`); } };
      return {
        bind: (...v) => make(v),
        first: async <T>() => go(() => (this.sqlite.prepare(sql).get(...values) ?? null) as T | null),
        all: async <T>() => go(() => ({ results: this.sqlite.prepare(sql).all(...values) as T[] })),
        run: async () => go(() => ({ meta: { changes: Number(this.sqlite.prepare(sql).run(...values).changes) } })),
        now: () => { go(() => this.sqlite.prepare(sql).run(...values)); },
      };
    };
    return make([]);
  }
  /** All statements or none, like the batch of D1. */
  async batch(list: Statement[]): Promise<void> {
    this.sqlite.exec('BEGIN');
    try { for (const s of list) (s as Statement & { now(): void }).now(); this.sqlite.exec('COMMIT'); } catch (e) { this.sqlite.exec('ROLLBACK'); throw e; }
  }
}

/** For the server of Vite: answers /api/ and lets everything else pass. */
export function localApi(): (req: IncomingMessage, res: ServerResponse, next: () => void) => void {
  const env: Env = { DB: new LocalD1() };
  return (req, res, next) => {
    if (!/^\/api(\/|$|\?)/.test(req.url ?? '')) { next(); return; }
    void (async () => {
      const chunks: Buffer[] = [];
      for await (const c of req) chunks.push(c as Buffer);
      const headers = new Headers();
      for (const [k, v] of Object.entries(req.headers)) if (typeof v === 'string') headers.set(k, v);
      const body = req.method === 'GET' || req.method === 'HEAD' || !chunks.length ? null : Buffer.concat(chunks);
      const r = await worker.fetch(new Request(`http://localhost${req.url}`, { method: req.method ?? 'GET', headers, body }), env);
      res.writeHead(r.status, Object.fromEntries(r.headers));
      res.end(Buffer.from(await r.arrayBuffer()));
    })().catch(() => { res.writeHead(500); res.end(); });
  };
}
