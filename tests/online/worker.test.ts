import { afterEach, describe, expect, it, vi } from 'vitest';
import { makeCode } from '../../src/online/code';
import worker, { networkOf, type Limiter } from '../../src/server/worker';
import { cloud, DEVICE, king, OTHER, server, won } from './helpers';

type Server = Awaited<ReturnType<typeof server>>;
const NOBODY = 'ROMA-AAAA-AAAA-AAAA';
afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks(); });

describe('API: player and progress', () => {
  it('makes the table at the first call, a player, and reads the progress back', async () => {
    const s = await server(), code = makeCode();
    expect(s.rows("SELECT name FROM sqlite_master WHERE type = 'table'")).toEqual([]);
    const r = await s.call('POST', '/api/player', { name: 'Brave Iron Eagle', save: cloud({ stars: won(3, 2), gold: 40, at: 5 }) }, code);
    expect(r.status).toBe(201);
    expect(Object.keys(r.body).sort()).toEqual(['name', 'save']);
    expect(await s.put(code)).toMatchObject({ status: 200, body: { name: 'Brave Iron Eagle', save: { stars: won(3, 2), gold: 40 } } });
  });
  it('stores only a hash of the code, and no address', async () => {
    const s = await server({ LIMIT_CALLS: { limit: async () => ({ success: true }) } }), code = makeCode();
    await s.call('POST', '/api/player', { name: 'Brave Iron Eagle', save: cloud({ stars: won(1) }) }, code, { 'cf-connecting-ip': '203.0.113.77' });
    const all = JSON.stringify(s.rows('SELECT * FROM players'));
    expect(all).not.toContain(code.slice(5));
    expect(all).not.toContain('203.0.113');
    expect(s.rows('SELECT code_hash FROM players')[0]!.code_hash).toMatch(/^[0-9a-f]{64}$/);
  });
  it('makes a player with a name and without any progress, but not without a name', async () => {
    const s = await server();
    expect((await s.call('POST', '/api/player', { name: '  Bold   Max ', save: cloud() }, makeCode())).body.name).toBe('Bold Max');
    expect((await s.call('POST', '/api/player', { save: cloud({ stars: won(3) }) }, makeCode())).body).toEqual({ error: 'bad_input' });
    for (const code of [null, 'ROMA-AAAA']) expect((await s.call('POST', '/api/player', { name: 'Max', save: cloud() }, code)).body).toEqual({ error: 'bad_input' });
    expect((await s.call('POST', '/api/player', { name: '5tupid rex', save: cloud() }, makeCode())).body).toEqual({ error: 'bad_name' });
    expect(s.rows('SELECT name FROM players')).toEqual([{ name: 'Bold Max' }]);
  });
  it('the same call two times makes one player, and keeps the best of both', async () => {
    const s = await server(), code = makeCode(), make = (name: string, n: number) => s.call('POST', '/api/player', { name, save: cloud({ stars: won(n), at: n }) }, code);
    expect((await make('Max', 3)).status).toBe(201);
    expect(await make('Rex', 2)).toMatchObject({ status: 201, body: { name: 'Max', save: { stars: won(3) } } });
    expect(s.rows('SELECT name, campaign FROM players')).toEqual([{ name: 'Max', campaign: 303 }]);
  });
  it('two players can have the same name, and the name opens nothing', async () => {
    const s = await server(), a = await s.join({ stars: won(9) }, 'Max'), b = await s.join({ stars: won(1) }, 'Max');
    expect(a).not.toBe(b);
    expect((await s.put(b)).body.save.stars).toEqual(won(1));
    expect(s.rows('SELECT name FROM players')).toEqual([{ name: 'Max' }, { name: 'Max' }]);
  });
  it('merges, and writes nothing when nothing changed', async () => {
    const s = await server(), code = await s.join({ stars: won(5), owned: ['spatha'], at: 100, gold: 1 });
    const r = await s.put(code, { stars: won(2, 3), owned: ['round'], at: 200, gold: 9, hard: true });
    expect(r.body.save).toMatchObject({ stars: { ...won(5), ...won(2, 3) }, owned: ['round', 'spatha'], gold: 9, hard: true, at: 200 });
    s.db.ran.length = 0;
    await s.call('PUT', '/api/progress', { save: r.body.save }, code);
    expect(s.db.ran.map((q) => q.split(' ')[0])).toEqual(['SELECT']);
  });
  it('keeps all changes when devices write at the same moment', async () => {
    const s = await server(), code = await s.join();
    await Promise.all([s.put(code, { stars: won(7) }), s.put(code, { stars: won(2, 3), kills: 5 }), s.put(code, { owned: ['trident'], kills: 8 }, OTHER)]);
    expect((await s.put(code)).body.save).toMatchObject({ stars: { ...won(7), ...won(2, 3) }, owned: ['trident'], counts: { [DEVICE]: [5, 0], [OTHER]: [8, 0] } });
  });
  it('does not believe a clock that runs ahead', async () => {
    const s = await server(), code = await s.join({ stars: won(1), at: 9e13 });
    expect((await s.put(code)).body.save.at).toBeLessThanOrEqual(Date.now());
  });
  it('replaces a stored copy that is broken', async () => {
    const s = await server(), code = await s.join();
    s.db.sqlite.exec("UPDATE players SET save = '{'");
    expect((await s.put(code, { stars: won(4) })).body.save.stars).toEqual(won(4));
  });
  it('changes the name, but only to a good one', async () => {
    const s = await server(), code = await s.join();
    expect((await s.call('PUT', '/api/name', { name: 'Оленка 7' }, code)).body).toEqual({ name: 'Оленка 7' });
    for (const name of ['a', 'x.com', 'me@rome', '<b>Rex</b>', "x'); DROP TABLE players; --", 'Rex 12345', 'x'.repeat(19), 'x'.repeat(3000), '1d10t', '', ['Max'], null, undefined, 5, { 0: 0 }]) {
      expect((await s.call('PUT', '/api/name', { name }, code)).status, String(name)).toBe(400);
    }
    expect(s.rows('SELECT name FROM players')).toEqual([{ name: 'Оленка 7' }]);
  });
  it('deletes the player with everything, and only this one', async () => {
    const s = await server(), code = await s.join(), other = await s.join({ stars: won(2) }, 'Max');
    expect(await s.call('DELETE', '/api/player', undefined, code)).toMatchObject({ status: 200, body: { deleted: true } });
    expect(s.rows('SELECT name FROM players')).toEqual([{ name: 'Max' }]);
    expect((await s.call('GET', '/api/scores?list=campaign')).body.top).toEqual([{ name: 'Max', score: 202 }]);
    expect(await s.put(code)).toMatchObject({ status: 401, body: { error: 'no_player' } });
    expect((await s.call('DELETE', '/api/player', undefined, code)).status).toBe(401);
    expect((await s.put(other)).status).toBe(200);
  });
  it('a deletion of the progress also takes the player out of the lists', async () => {
    const s = await server(), code = await s.join(king(9));
    await s.put(code, { gen: 1, at: 5 });
    expect((await s.put(code, king(9))).body.save).toMatchObject({ gen: 1, stars: {}, king: false });
    for (const l of ['campaign', 'normal', 'hard']) expect((await s.call('GET', `/api/scores?list=${l}`, undefined, code)).body).toEqual({ top: [], me: null });
  });
});

describe('API: the secret code', () => {
  it('gives the progress to a second device, and both use one player', async () => {
    const s = await server(), code = await s.join({ stars: won(6), gold: 70, at: 50 }, 'Sunny');
    const r = await s.call('POST', '/api/recover', { save: cloud({ stars: won(1, 3), gold: 5, at: 900 }, OTHER) }, code);
    expect(r).toMatchObject({ status: 200, body: { name: 'Sunny', save: { stars: { ...won(6), bandits: 3 }, gold: 70 } } });
    expect(s.rows('SELECT shared FROM players')).toEqual([{ shared: 1 }]);
  });
  it('a device that deleted its own progress before does not delete the progress of the player it joins', async () => {
    const s = await server(), code = await s.join({ stars: won(6) });
    expect((await s.call('POST', '/api/recover', { save: cloud({ gen: 5, at: 1e12 }) }, code)).body.save).toMatchObject({ stars: won(6), gen: 0 });
  });
  it('refuses a wrong code and a code in a wrong form', async () => {
    const s = await server();
    await s.join();
    for (const code of [NOBODY, 'ROMA-AAAA', "ROMA-AAAA-AAAA-AAA'", "' OR 1=1 --", '', null]) {
      expect(await s.call('POST', '/api/recover', { save: cloud() }, code)).toMatchObject({ status: 401, body: { error: 'no_player' } });
    }
  });
  it('removes the old player of this device, but not if another device uses it, and not with a wrong new code', async () => {
    const s = await server(), join = (code: string, leave: unknown) => s.call('POST', '/api/recover', { save: cloud({ stars: won(2) }), leave }, code);
    const a = await s.join({ stars: won(6) }), b = await s.join({ stars: won(2) });
    expect((await join(a, b)).status).toBe(200);
    expect((await s.put(b)).status).toBe(401);
    const c = await s.join();
    expect((await join(NOBODY, c)).status).toBe(401);
    expect((await join(c, c)).status).toBe(200);
    expect((await join(a, c)).status).toBe(200);
    expect((await s.put(c)).status).toBe(200);
    expect((await join(a, 'x')).status).toBe(400);
  });
});

describe('API: the best Romans', () => {
  const list = async (s: Server, l: string, code?: string) => (await s.call('GET', `/api/scores?list=${l}`, undefined, code)).body;

  it('lists the best 20 in order with names and numbers only, and the own place', async () => {
    vi.useFakeTimers({ toFake: ['Date'], now: 1_000_000 });
    const s = await server(), codes: string[] = [];
    for (let i = 0; i < 25; i++) { codes.push(await s.join(king(10 + i), `Rex ${i}`)); vi.advanceTimersByTime(1000); }
    const top = await list(s, 'normal', codes[24]);
    expect(top.top.map((r: { score: number }) => r.score)).toEqual(Array.from({ length: 20 }, (_, i) => 34 - i));
    expect(top.top[0]).toEqual({ name: 'Rex 24', score: 34, me: true });
    for (const r of top.top.slice(1)) expect(Object.keys(r)).toEqual(['name', 'score']);
    expect(top.me).toEqual({ place: 1, name: 'Rex 24', score: 34 });
    const low = await list(s, 'normal', codes[2]);
    expect(low.me).toEqual({ place: 23, name: 'Rex 2', score: 12 });
    expect(JSON.stringify(low)).not.toMatch(/id"|ROMA-|[0-9a-f]{8}-/);
    // Who comes to an equal number later stands behind the older one. More gold does not change the place.
    await s.put(codes[0]!, king(34));
    expect((await list(s, 'normal', codes[0])).me.place).toBe(2);
    await s.put(codes[24]!, { ...king(34), gold: 900, at: 2_000_000 });
    expect((await list(s, 'normal', codes[24])).me.place).toBe(1);
    await s.put(codes[1]!, king(15));
    expect((await list(s, 'normal', codes[1])).me.place).toBe(22);
    // All 25 won the same battles with the same stars, so the first one stands first.
    expect((await list(s, 'campaign', codes[24])).me).toEqual({ place: 25, name: 'Rex 24', score: 1010 });
    expect(await list(s, 'hard', codes[0])).toEqual({ top: [], me: null });
  });
  it('the campaign counts battles first, and then stars', async () => {
    const s = await server();
    await s.join({ stars: won(2, 3) }, 'Stars'); await s.join({ stars: won(3) }, 'Battles'); await s.join({ stars: won(3, 2) }, 'Both'); await s.join({}, 'New');
    expect((await list(s, 'campaign')).top).toEqual([{ name: 'Both', score: 306 }, { name: 'Battles', score: 303 }, { name: 'Stars', score: 206 }]);
  });
  it('shows a list without a code, with a wrong code, and when it is empty', async () => {
    const s = await server();
    expect(await list(s, 'hard')).toEqual({ top: [], me: null });
    await s.join();
    expect(await list(s, 'campaign', NOBODY)).toEqual({ top: [{ name: 'Brave Iron Eagle', score: 101 }], me: null });
    for (const q of ['', '?list=', '?list=all', "?list=normal'%20OR%201=1", '?list=name']) expect((await s.call('GET', `/api/scores${q}`)).status).toBe(400);
  });
  it('stops counting the own place, and uses the index for each list', async () => {
    const s = await server(), code = await s.join(king(1, 1));
    s.db.sqlite.exec(`WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 1100)
      INSERT INTO players SELECT 'p' || i, 'h' || i, 'Brave Iron Eagle', '{}', 0, 1030, 0, 50, 0, 50, 0, 0, 0 FROM n`);
    for (const l of ['campaign', 'normal', 'hard']) {
      s.db.ran.length = 0;
      expect((await list(s, l, code)).me).toMatchObject({ place: null, name: 'Brave Iron Eagle' });
      const looks = s.db.ran.filter((q) => q.includes(`${l} > 0`));
      expect(looks).toHaveLength(3);
      for (const sql of looks) {
        const plan = s.db.sqlite.prepare(`EXPLAIN QUERY PLAN ${sql}`).all(...Array.from({ length: sql.split('?').length - 1 }, () => 1)).map((r) => r.detail).join('; ');
        expect(plan).toContain(`best_${l}`);
        expect(plan).not.toContain('TEMP B-TREE');
      }
    }
  });
});

describe('API: bad calls and missing parts', () => {
  it('refuses progress that cannot happen', async () => {
    const s = await server(), code = await s.join();
    for (const save of [{ stars: { night: 3 } }, { stars: won(9), king: true }, { best: { normal: 9, hard: 0 } }, { owned: ['axe'] }, { owned: ['laser'] }]) {
      expect((await s.put(code, save)).body).toEqual({ error: 'impossible' });
      expect((await s.call('POST', '/api/player', { name: 'Max', save: cloud(save) }, makeCode())).status).toBe(400);
    }
    expect(s.rows('SELECT count(*) AS n FROM players')).toEqual([{ n: 1 }]);
  });
  it('treats SQL text as text, and refuses a copy in a wrong form', async () => {
    const s = await server(), code = await s.join(), evil = "x'); DROP TABLE players; --";
    for (const save of [evil, null, [], { ...cloud(), stars: { [evil]: 1 } }, { ...cloud(), seen: [evil] }, { ...cloud(), counts: { [evil]: [1, 1] } }, { ...cloud(), gold: evil }]) expect((await s.call('PUT', '/api/progress', { save }, code)).status).toBe(400);
    expect((await s.put(evil)).status).toBe(401);
    // An unknown field does not get into the database.
    await s.call('PUT', '/api/progress', { save: { ...cloud({ stars: won(2) }), note: 'my real name' } }, code);
    expect(s.rows('SELECT save FROM players')[0]!.save).not.toContain('real name');
  });
  it('refuses a large body, with and without its length, other types, and text that is not JSON', async () => {
    const s = await server(), code = await s.join(), big = JSON.stringify({ save: cloud(), x: 'a'.repeat(9000) });
    expect((await s.call('PUT', '/api/progress', big, code)).status).toBe(413);
    expect((await s.call('PUT', '/api/progress', big, code, { 'Content-Length': '99999' })).status).toBe(413);
    const stream = new ReadableStream({ start(c) { for (let i = 0; i < 10; i++) c.enqueue(new Uint8Array(1000)); c.close(); } });
    const r = await worker.fetch(new Request('https://roma.test/api/progress', { method: 'PUT', body: stream, duplex: 'half', headers: { 'Content-Type': 'application/json' } } as RequestInit), s.env);
    expect(r.status).toBe(413);
    expect((await s.call('PUT', '/api/progress', '{}', code, { 'Content-Type': 'text/plain' })).status).toBe(415);
    for (const body of ['', '{', 'null', '[]', '5', '"x"']) expect((await s.call('PUT', '/api/progress', body, code)).status, body).toBe(400);
  });
  it('knows its addresses and methods, and sends safe headers without CORS', async () => {
    const s = await server();
    for (const p of ['/api/', '/api/players', '/api/constructor']) expect((await s.call('GET', p)).status).toBe(404);
    for (const [m, p] of [['GET', '/api/player'], ['POST', '/api/scores']] as const) expect((await s.call(m, p)).status).toBe(405);
    const r = await s.call('OPTIONS', '/api/player', undefined, null, { Origin: 'https://other.test' });
    expect(r.status).toBe(405);
    expect([...r.headers.keys()].filter((k) => k.startsWith('access-control'))).toEqual([]);
    expect(r.headers.get('cache-control')).toBe('no-store');
    expect(r.headers.get('x-content-type-options')).toBe('nosniff');
    expect(r.headers.get('strict-transport-security')).toMatch(/^max-age=/);
    expect(r.headers.get('cross-origin-resource-policy')).toBe('same-origin');
  });
  it('answers 503 without a database or with a broken one, and tells nothing about it', async () => {
    const log = vi.spyOn(console, 'log'), err = vi.spyOn(console, 'error');
    const none = await server({ DB: undefined as never });
    expect(await none.call('GET', '/api/scores?list=campaign')).toMatchObject({ status: 503, body: { error: 'no_database' } });
    const stop = () => { throw new Error('D1_ERROR: secret table of 203.0.113.77'); };
    const r = await (await server({ DB: { prepare: stop, batch: stop } })).call('GET', '/api/scores?list=campaign');
    expect(r).toMatchObject({ status: 503, body: { error: 'try_later' } });
    expect(JSON.stringify(r.body)).not.toMatch(/D1|secret|203/);
    expect(log).not.toHaveBeenCalled();
    expect(err).not.toHaveBeenCalled();
  });
  it('uses the limits when they exist, with a hash and not with the address', async () => {
    const keys: string[] = [], count: Record<string, number> = {};
    const limiter = (most: number): Limiter => ({ limit: async ({ key }) => { keys.push(key); count[key] = (count[key] ?? 0) + 1; return { success: count[key]! <= most }; } });
    const s = await server({ LIMIT_CALLS: limiter(100), LIMIT_KEYS: limiter(3), LIMIT_NEW: limiter(100) });
    const make = async (ip: string) => (await s.call('POST', '/api/player', { name: 'Brave Iron Eagle', save: cloud() }, makeCode(), { 'cf-connecting-ip': ip })).status;
    const got = [];
    for (let i = 0; i < 5; i++) got.push(await make('203.0.113.77'));
    // The first call runs two times, because it also makes the table.
    expect(got).toEqual([201, 201, 429, 429, 429]);
    expect(await make('203.0.113.78')).toBe(201);
    expect(keys.join()).not.toContain('203.0');
    const r = [];
    for (let i = 0; i < 5; i++) r.push((await s.call('POST', '/api/recover', { save: cloud() }, NOBODY)).status);
    expect(r).toEqual([401, 401, 401, 429, 429]);
  });
  it('counts all IPv6 addresses of one connection together', async () => {
    const keys = new Set<string>(), s = await server({ LIMIT_CALLS: { limit: async ({ key }) => { keys.add(key); return { success: true }; } } });
    const look = (ip: string) => s.call('GET', '/api/scores?list=normal', undefined, null, { 'cf-connecting-ip': ip });
    for (const ip of ['2001:db8:1:2::1', '2001:db8:1:2:ffff:1:2:3', '2001:0DB8:0001:0002::9']) await look(ip);
    expect(keys.size).toBe(1);
    await look('2001:db8:1:3::1');
    expect(keys.size).toBe(2);
    expect(['2001:db8::1', '::1', '1:2:3:4:5:6:7::', '::ffff:203.0.113.77', '203.0.113.77', ''].map(networkOf)).toEqual(['2001:db8:0:0', '0:0:0:0', '1:2:3:4', '203.0.113.77', '203.0.113.77', '']);
  });
  it('works with a limiter that fails', async () => {
    const s = await server({ LIMIT_CALLS: { limit: async () => { throw new Error('down'); } } });
    expect((await s.call('GET', '/api/scores?list=normal')).status).toBe(200);
  });
  it('gives all other addresses to the static files', async () => {
    const seen: string[] = [], s = await server({ ASSETS: { fetch: async (r) => { seen.push(new URL(r.url).pathname); return new Response('asset'); } } });
    for (const p of ['/', '/v1.1/', '/nothing', '/apix']) expect(await (await worker.fetch(new Request(`https://roma.test${p}`), s.env)).text()).toBe('asset');
    expect(seen).toEqual(['/', '/v1.1/', '/nothing', '/apix']);
  });
});
