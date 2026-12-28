import type { BufferGeometry } from 'three';
import { describe, expect, it } from 'vitest';
import { ITEMS } from '../src/sim/gear';
import type { Kind } from '../src/sim/types';
import { elephantGeometry, horseGeometry } from '../src/view/beasts';
import type { Level } from '../src/view/build';
import { ARCHER, BOSS_LOOK, foeHorse, foeLook, kingLook, LEGION, OUR_HORSE, RIDER } from '../src/view/empires';
import type { Look } from '../src/view/look';
import { manGeometry } from '../src/view/men';
import { dressOf } from '../src/view/wardrobe';

const LEVELS: Level[] = [0, 1, 2];
const EMPIRES = ['Bandits', 'Gauls', 'Carthage', 'Egypt', 'Sparta', 'Vikings', 'Persia', 'Dark'], KINDS: Kind[] = ['sword', 'spear', 'bow', 'shield', 'brute', 'horseman'];
/** The most triangles of a figure: from near, in the middle, and far away. An old iPad must draw a whole battle.
 * The finest horse exists one time, under the hero. A zebra in golden armor needs the most, because its stripes follow the triangles. */
const MAN = [68_000, 27_000, 12_000], HORSE = [80_000, 30_000, 10_000], ELEPHANT = [66_000, 66_000, 9_000];

function check(name: string, g: BufferGeometry, most: number): void {
  const p = g.attributes.position!, share = g.attributes.skinWeight!, index = g.index!;
  expect(index.count / 3, `${name}: triangles`).toBeLessThan(most);
  expect(index.count, name).toBeGreaterThan(3000);
  for (const [k, a] of Object.entries(g.attributes)) { let bad = 0; for (const v of a.array) if (!Number.isFinite(v)) bad++; expect(bad, `${name}: broken numbers in ${k}`).toBe(0); expect(a.count, `${name}: ${k}`).toBe(p.count); }
  let far = 0, loose = 0, out = 0;
  for (let i = 0; i < p.count; i++) {
    if (Math.abs(p.getX(i)) > 4 || Math.abs(p.getY(i)) > 6 || Math.abs(p.getZ(i)) > 6) far++;
    // Each point hangs on its bones completely. Otherwise it flies to the middle of the world.
    if (Math.abs(share.getX(i) + share.getY(i) + share.getZ(i) + share.getW(i) - 1) > 0.01) loose++;
  }
  for (const v of index.array) if (v >= p.count) out++;
  expect([far, loose, out], `${name}: points far away, without a bone, or missing`).toEqual([0, 0, 0]);
}
const man = (name: string, l: Look, levels = LEVELS) => { for (const v of levels) check(`${name} level ${v}`, manGeometry(l, v), MAN[v]!); };

describe('the figures', () => {
  it('builds the hero, the army, the king, and all chiefs', () => {
    man('hero', dressOf({}, []).look);
    for (const [n, l] of Object.entries({ LEGION, ARCHER, RIDER, king0: kingLook(0), king1: kingLook(1), king2: kingLook(2), ...BOSS_LOOK })) man(n, l);
  }, 120_000);
  it('builds the soldiers of each empire', () => { for (const e of EMPIRES) for (const k of KINDS) man(`${e} ${k}`, foeLook(e, k, 0), [1, 2]); }, 120_000);
  it('builds the hero with each thing of the armory', () => {
    for (const i of ITEMS) if (i.slot !== 'horse' && i.slot !== 'barding' && i.slot !== 'color') man(i.id, dressOf({ [i.slot]: i.id }, [i.id]).look, [0]);
  }, 120_000);
  it('builds all horses and the elephant', () => {
    const of = (slot: string) => ITEMS.filter((i) => i.slot === slot).map((i) => i.id);
    for (const horse of of('horse')) for (const barding of of('barding')) for (const v of [0, 1] as const) check(`${horse} ${barding} level ${v}`, horseGeometry(dressOf({ horse, barding }, [horse, barding]).horse, v), HORSE[v]!);
    for (const l of [OUR_HORSE, ...EMPIRES.map(foeHorse)]) check('soldier horse', horseGeometry(l, 2), HORSE[2]!);
    for (const v of [0, 2] as const) check(`elephant level ${v}`, elephantGeometry(0x8a1c1c, 0xd9a441, false, v), ELEPHANT[v]!);
  }, 120_000);
});
