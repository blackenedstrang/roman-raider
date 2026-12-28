import { describe, expect, it } from 'vitest';
import { freshSave, parseSave, type Save } from '../../src/core/save';
import { CODE_SIGNS, isCode, isDevice, makeCode, makeDevice } from '../../src/online/code';
import { checkCloud, cloudOf, DEVICES_MOST, hasProgress, join, merge, readCloud, sameCloud, totals, WAVES_MOST, type CloudSave } from '../../src/online/merge';
import { battlesOf, isPossible, LISTS, scoreOf, starsOf } from '../../src/online/ranking';
import { ITEMS, SLOTS, TRAINING, type Troop } from '../../src/sim/gear';
import { MISSIONS } from '../../src/sim/missions';
import { endStory, nextStory } from '../../src/ui/story';
import { cloud, DEVICE, king, OTHER, won } from './helpers';

/** Both sides must come to the same text, however often they meet. */
function both(a: CloudSave, b: CloudSave): CloudSave {
  const m = merge(a, b);
  expect(merge(b, a)).toEqual(m);
  for (const x of [a, b, m]) expect(sameCloud(merge(m, x), m)).toBe(true);
  expect(checkCloud(JSON.parse(JSON.stringify(m)))).toEqual(m);
  return m;
}

describe('two copies come together', () => {
  it('no victory, thing, record, or soldier gets lost, and the rest comes from the newer side', () => {
    const a = cloud({ stars: { bandits: 3, gauls: 1 }, owned: ['spatha', 'round'], seen: ['story:start'], best: { normal: 4, hard: 0 }, army: { legion: 12, archers: 2, riders: 2, level: 1 }, gold: 500, worn: { weapon: 'spatha' }, at: 5 });
    const b = cloud({ stars: { bandits: 1, gauls: 2, night: 2 }, owned: ['round', 'axe'], seen: ['story:start', 'wolf'], best: { normal: 2, hard: 7 }, army: { legion: 10, archers: 6, riders: 0, level: 3 }, gold: 20, worn: { weapon: 'axe' }, hard: true, at: 9 });
    expect(both(a, b)).toEqual(cloud({
      stars: { bandits: 3, gauls: 2, night: 2 }, owned: ['axe', 'round', 'spatha'], seen: ['story:start', 'wolf'], best: { normal: 4, hard: 7 }, army: { legion: 12, archers: 6, riders: 2, level: 3 },
      gold: 20, worn: { weapon: 'axe' }, hard: true, at: 9,
    }));
    expect(both(cloud({ gold: 5, at: 3 }), cloud({ gold: 9, at: 3 })).at).toBe(3);
    expect(both(cloud(king(8)), cloud({ stars: won(10, 3) }))).toMatchObject({ king: true, best: { normal: 8 }, stars: won(10, 3) });
  });
  it('a deletion wins against every older copy', () => {
    const deleted = cloud({ gen: 1, at: 5 });
    expect(both(cloud({ ...king(30), gold: 900, kills: 70, at: 9 }), deleted)).toEqual(deleted);
  });
  it('each device counts its enemies and castles alone', () => {
    const a = cloud({ kills: 100, castles: 3 }), b = cloud({ kills: 40, castles: 5 }, OTHER), m = both(a, b);
    expect(totals(m)).toEqual({ kills: 140, castles: 8 });
    expect(totals(both(m, cloud({ kills: 120, castles: 3, counts: b.counts })))).toEqual({ kills: 160, castles: 8 });
  });
  it('too many devices: the largest counts stay, and the copies still agree', () => {
    const many = (from: number, kills: number) => Object.fromEntries(Array.from({ length: 30 }, (_, i) => [`AAAABBBBC${CODE_SIGNS[from]}${CODE_SIGNS[i]}A`, [kills + i, 0] as [number, number]]));
    const m = both(cloud({ counts: many(0, 100) }), cloud({ counts: many(1, 500) }));
    expect(Object.keys(m.counts)).toHaveLength(DEVICES_MOST);
    expect(Math.min(...Object.values(m.counts).map((c) => c[0]))).toBe(120);
  });
  it('a device that joins keeps its best progress and takes gold and clothes from the player', () => {
    const player = cloud({ stars: won(3), gold: 30, worn: { cape: 'blue' }, hard: true, gen: 2, at: 0 }), device = cloud({ stars: won(5), gold: 9999, owned: ['spatha'], gen: 9, at: 99 }, OTHER);
    expect(join(player, device)).toEqual(cloud({ stars: won(5), gold: 30, worn: { cape: 'blue' }, hard: true, owned: ['spatha'], gen: 2 }));
    expect(join(player, cloud({ gen: 9 })).stars).toEqual(won(3));
  });
});

describe('a copy over the network', () => {
  it('leaves sound, camera, and shaking on the device', () => {
    const s: Save = { ...freshSave(), sound: 0.2, music: 0, sens: 2, shake: false };
    expect(sameCloud(cloudOf(s, DEVICE, cloud()), cloud())).toBe(true);
  });
  it('takes each save that the game can hold', () => {
    const odd = parseSave('{"gold":1.5,"stars":{"bandits":2.6,"gauls":9,"night":-1,"A B":3},"owned":["spatha","spatha","<b>"],"best":{"normal":5000},"worn":{"weapon":"spatha","helmet":7},"army":{"legion":9.5},"kills":1e9,"later":{"x":1}}');
    const c = cloudOf(odd, DEVICE, { counts: {}, gen: 0, at: 0 });
    expect(checkCloud(JSON.parse(JSON.stringify(c)))).toEqual(c);
    expect(c).toMatchObject({ gold: 1, stars: { bandits: 2, gauls: 3 }, owned: ['spatha'], best: { normal: WAVES_MOST, hard: 0 }, worn: { weapon: 'spatha' }, army: { legion: 9 } });
    expect(JSON.stringify(c)).not.toContain('later');
  });
  it('refuses broken copies, and drops fields that it does not know', () => {
    const good = cloud({ stars: won(2, 3), owned: ['round', 'spatha'], gold: 7, kills: 5 });
    for (const v of [null, 5, 'x', [], {}]) expect(checkCloud(v)).toBe(null);
    const wrong: Record<keyof CloudSave, unknown[]> = {
      stars: [null, [], { bandits: 4 }, { bandits: 0 }, { bandits: 1.5 }, { bandits: '3' }, { 'x y': 1 }], best: [null, {}, { normal: -1, hard: 0 }, { normal: WAVES_MOST + 1, hard: 0 }, { normal: 1 }],
      king: [1, 'true', null], seen: [null, ['A'], [5], ['b', 'a'], ['a', 'a'], ['a'.repeat(25)]], owned: [{}, ['my real name']], army: [null, {}, { ...good.army, legion: 25 }, { ...good.army, level: 0 }],
      gold: [-1, 0.5, 'x', 1e10, null], worn: [null, { weapon: 5 }, { WEAPON: 'spatha' }], hard: [0, undefined], counts: [null, { max: [1, 1] }, { [OTHER]: [0, 0] }, { [OTHER]: [1] }, { [OTHER]: [1.5, 0] }, { [OTHER]: [1, 0, 0] }], gen: [-1, 1e7, 0.5, null], at: [-1, 1e15, '0', undefined],
    };
    for (const [k, values] of Object.entries(wrong)) for (const v of values) expect(checkCloud({ ...good, [k]: v }), `${k}: ${JSON.stringify(v)}`).toBe(null);
    expect(checkCloud({ ...good, note: 'my real name' })).toEqual(good);
  });
  it('reads a stored copy of another version, also when a field is missing', () => {
    expect(readCloud({ stars: won(4), gold: 3 })).toEqual(cloud({ stars: won(4), gold: 3 }));
    expect([readCloud(null), readCloud([])]).toEqual([null, null]);
  });
  it('knows progress that a player would miss', () => {
    for (const s of [{ stars: won(1) }, { owned: ['spatha'] }, king()]) expect(hasProgress(cloud(s))).toBe(true);
    expect(hasProgress(cloud({ gold: 9, kills: 3, seen: ['story:start'], hard: true }))).toBe(false);
  });
  it('is far below the limit of the server, also with everything in the game', () => {
    const all = cloud({ ...king(WAVES_MOST, WAVES_MOST), stars: won(10, 3), owned: ITEMS.map((i) => i.id), seen: ITEMS.map((i) => i.id), worn: Object.fromEntries(SLOTS.map((s) => [s, ITEMS.filter((i) => i.slot === s).at(-1)!.id])), gold: 1e9, at: 1e14,
      counts: Object.fromEntries(Array.from({ length: DEVICES_MOST }, (_, i) => [`AAAABBBBCC${CODE_SIGNS[i >> 5]}${CODE_SIGNS[i & 31]}`, [1e7, 1e7] as [number, number]])) });
    expect(isPossible(all)).toBe(true);
    expect(JSON.stringify({ save: all, leave: makeCode() }).length).toBeLessThan(5000);
  });
});

describe('what cannot happen', () => {
  it('takes every step of a whole campaign, with all that the shops sell', () => {
    const s = freshSave(), check = () => expect(isPossible(cloudOf(s, DEVICE, { counts: {}, gen: 0, at: 0 }))).toBe(true);
    const sold = (need?: string) => !need || (need === 'king' ? s.king : (s.stars[need] ?? 0) > 0);
    for (const m of [null, ...MISSIONS]) {
      if (m) { s.stars[m.id] = 1; check(); }
      const q = nextStory(s); if (q) endStory(q, s);
      for (const i of ITEMS) if (sold(i.need)) { if (i.price && !s.owned.includes(i.id)) s.owned.push(i.id); s.worn[i.slot] = i.id; }
      for (const k of Object.keys(TRAINING) as Troop[]) s.army[k] = TRAINING[k].from + TRAINING[k].add * TRAINING[k].prices.length;
      check();
    }
    s.best = { normal: 48, hard: 30 }; check();
    expect(s.owned).toHaveLength(ITEMS.filter((i) => i.price || i.id === 'crown').length);
  });
  it.each([
    ['a battle without the victory before it', { stars: { bandits: 1, night: 1 } }], ['a battle that does not exist', { stars: { bandits: 1, moon: 1 } }], ['a battle with the name of a part of JavaScript', { stars: { constructor: 1 } }],
    ['a crown without the last victory', { stars: won(9), king: true }], ['a reign without the crown', { stars: won(10), best: { normal: 1, hard: 0 } }],
    ['a thing that does not exist', { owned: ['laser'] }], ['a thing whose battle is not won', { stars: won(1), owned: ['axe'] }], ['the crown in the bag of a soldier', { stars: won(10), owned: ['crown'] }],
    ['a helmet as a weapon', { worn: { weapon: 'lion' } }], ['clothes for a place that does not exist', { worn: { tail: 'lion' } }],
  ] as [string, Partial<Save>][])('refuses %s', (_, s) => { expect(isPossible(cloud(s))).toBe(false); });
});

describe('the lists', () => {
  it('sort by battles, then by stars', () => {
    const n = (s: Parameters<typeof cloud>[0]) => scoreOf(cloud(s), 'campaign');
    expect(n({ stars: won(3) })).toBeGreaterThan(n({ stars: won(2, 3) }));
    expect(n({ stars: won(2, 3) })).toBeGreaterThan(n({ stars: won(2, 2) }));
    expect([battlesOf(n({ stars: won(10, 3) })), starsOf(n({ stars: won(10, 3) }))]).toEqual([10, 30]);
    expect(LISTS.map((l) => scoreOf(cloud(king(12, 5)), l))).toEqual([1010, 12, 5]);
    expect(LISTS.map((l) => scoreOf(cloud(), l))).toEqual([0, 0, 0]);
  });
});

describe('the secret code', () => {
  it('has 60 random bits in signs that are not easy to mix up', () => {
    expect(new Set(CODE_SIGNS).size).toBe(32);
    expect(CODE_SIGNS).not.toMatch(/[IO01a-z]/);
    const codes = Array.from({ length: 500 }, makeCode);
    expect(codes.every(isCode)).toBe(true);
    expect(new Set(codes).size).toBe(500);
    expect(new Set(codes.join('').replaceAll('ROMA-', '')).size).toBe(33);
    for (const v of ['roma-aaaa-aaaa-aaaa', 'ROMA-AAAA-AAAA-AAA0', 'ROMA-AAAA-AAAA-AAAAA', 'BEE-AAAA-AAAA-AAAA', ' ROMA-AAAA-AAAA-AAAA', 'ROMA-AAAA-AAAA-AAAA\n', null, 5]) expect(isCode(v)).toBe(false);
    expect(isDevice(makeDevice())).toBe(true);
  });
});
