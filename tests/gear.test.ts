import { describe, expect, it } from 'vitest';
import { BOONS, forever, foreverWave, threeBoons } from '../src/sim/forever';
import { baseArmy, baseStats, firstOf, heroStats, ITEMS, SLOTS, statsOf, TRAINING, trainPrice, wornItem, type Troop } from '../src/sim/gear';
import { isOpen, MISSIONS, missionById, nextMission, rewardOf } from '../src/sim/missions';
import { BOSSES } from '../src/sim/tuning';
import { noInput } from '../src/sim/types';
import { Rng } from '../src/sim/math';
import { Robot } from '../src/sim/robot';
import { World } from '../src/sim/world';
import { PICTURE } from '../src/view/wardrobe';

describe('the armory', () => {
  it('has loads of things, each with its own name, its own id, and a picture', () => {
    expect(ITEMS.length).toBeGreaterThan(60);
    expect(new Set(ITEMS.map((i) => i.id)).size).toBe(ITEMS.length);
    expect(new Set(ITEMS.map((i) => i.name)).size).toBe(ITEMS.length);
    for (const i of ITEMS) expect(PICTURE[i.id], i.id).toBeTruthy();
  });
  it('gives one free thing in each slot, and that changes nothing', () => { for (const s of SLOTS) { expect(firstOf(s).price).toBe(0); expect(firstOf(s).need).toBeUndefined(); } expect(statsOf(SLOTS.map(firstOf))).toEqual(baseStats()); });
  it('sells a stronger thing for a higher price', () => { for (const k of ['weapon', 'shield', 'horse'] as const) { const v = ITEMS.filter((i) => i.slot === k).map((i) => [i.price, i.dmg ?? i.guard ?? i.speed ?? 0] as const); for (let n = 1; n < v.length; n++) { expect(v[n]![0]).toBeGreaterThan(v[n - 1]![0]); expect(v[n]![1]).toBeGreaterThan(v[n - 1]![1]); } } });
  it('waits only for missions that exist', () => { for (const i of ITEMS) if (i.need && i.need !== 'king') expect(MISSIONS.some((m) => m.id === i.need), i.id).toBe(true); });
  it('ignores things that nobody owns or knows', () => {
    expect(wornItem('weapon', { weapon: 'flame' }, []).id).toBe('gladius'); expect(wornItem('weapon', { weapon: 'laser' }, ['laser']).id).toBe('gladius'); expect(wornItem('weapon', { weapon: 'lion' }, ['lion']).id).toBe('gladius'); expect(wornItem('helmet', { helmet: 'crown' }, []).id).toBe('legion');
    expect(heroStats({ weapon: 'flame', armor: 'gold' }, ['flame', 'gold'])).toMatchObject({ dmg: 38, power: 'fire', maxHp: 205 });
  });
  it('trains the army until the last step', () => { for (const k of Object.keys(TRAINING) as Troop[]) { const a = baseArmy(); let n = 0; while (trainPrice(a, k) !== null) { a[k] += TRAINING[k].add; n++; } expect(n).toBe(TRAINING[k].prices.length); } });
});
describe('magic swords', () => {
  const fight = (power: 'fire' | 'ice' | 'lightning') => { const w = new World(missionById('bandits'), { hero: { ...baseStats(), power }, army: { ...baseArmy(), legion: 0, archers: 0 } }); w.units = [w.hero]; const a = w.spawn('brute', 1, w.hero.x, w.hero.z + 1.9), b = w.spawn('brute', 1, w.hero.x + 5, w.hero.z + 3); a.cool = b.cool = 99; w.step(1 / 60, { ...noInput(), attack: true }); for (let i = 0; i < 12; i++) w.step(1 / 60, noInput()); return { w, a, b }; };
  it('fire burns on after the blow', () => { const { w, a } = fight('fire'), hp = a.hp; expect(a.burn).toBeGreaterThan(0); for (let i = 0; i < 30; i++) w.step(1 / 60, noInput()); expect(a.hp).toBeLessThan(hp); });
  it('ice makes slow', () => expect(fight('ice').a.cold).toBeGreaterThan(0));
  it('lightning jumps to the next enemy', () => { const { w, b } = fight('lightning'); expect(b.hp).toBeLessThan(b.maxHp); expect(w.events.some((e) => e.k === 'zap')).toBe(true); });
});
describe('the fight', () => {
  const empty = () => { const w = new World(missionById('gauls'), { hero: { ...baseStats(), power: 'lightning' }, army: { ...baseArmy(), legion: 0, archers: 0 } }); w.units = [w.hero]; w.ram = null; return w; };
  it('lets a rider gallop on after his blow', () => {
    const w = empty(), u = w.spawn('horseman', 1, w.hero.x, w.hero.z + 12); let hit = false, far = 0;
    for (let i = 0; i < 240; i++) { w.step(1 / 60, noInput()); if (w.hero.hp < w.hero.maxHp) hit = true; if (hit && u.gallop > 0) far = Math.max(far, Math.hypot(u.x - w.hero.x, u.z - w.hero.z)); }
    expect(hit).toBe(true); expect(far).toBeGreaterThan(6);
  });
  it('brings a boss down who falls in the middle of a jump', () => { const w = empty(), b = w.spawnBoss('vercan', w.hero.x, w.hero.z + 6); b.y = 4; w.hurt(b, 1e6, 0, 0, { heavy: false, knock: 0, by: w.hero }); for (let i = 0; i < 60; i++) w.step(1 / 60, noInput()); expect(b.y).toBe(0); });
  it('keeps lightning out of a closed castle', () => {
    for (const open of [false, true]) {
      const w = empty(); w.hero.x = 0; w.hero.z = -5; if (open) w.gates[0]!.hp = 0;
      const a = w.spawn('brute', 1, 0, -3), b = w.spawn('brute', 1, 0, 3); a.cool = b.cool = 99; b.asleep = true;
      w.step(1 / 60, { ...noInput(), attack: true }); for (let i = 0; i < 12; i++) w.step(1 / 60, noInput());
      expect(a.hp).toBeLessThan(a.maxHp); expect(b.hp < b.maxHp).toBe(open);
    }
  });
});
describe('the kingdom forever', () => {
  const rich = (): World => { const all = ITEMS.map((i) => i.id), best = Object.fromEntries(SLOTS.map((s) => [s, ITEMS.filter((i) => i.slot === s && i.need !== 'king').at(-1)!.id])); return new World(forever(), { hero: heroStats(best, all), army: { legion: 14, archers: 6, riders: 4, level: 4 }, seed: 3 }); };
  it('sends bigger waves from other empires, and a chief every fifth time', () => {
    const size = (n: number) => Object.values(foreverWave(n, new Rng(n)).kinds).reduce((a, b) => a + b, 0);
    expect(size(0)).toBeLessThan(size(8)); for (let n = 0; n < 80; n++) { expect(size(n)).toBeLessThanOrEqual(26); expect(!!foreverWave(n, new Rng(n)).boss).toBe(n % 5 === 4); }
    expect(new Set([0, 1, 2, 3, 5, 6, 7].map((n) => foreverWave(n, new Rng(1)).empire)).size).toBeGreaterThan(4);
  });
  it('waits for the choice of a gift, and each gift does something', () => {
    for (const b of BOONS) {
      const w = rich(), see = () => JSON.stringify([w.stats, w.army, w.lives, w.furyMeter, w.gates[0]!.maxHp, w.king!.maxHp, w.allies().map((u) => u.maxHp), w.hero.maxHp]), old = see(), t = w.t;
      w.offer = [b]; w.step(1 / 60, noInput()); expect(w.t).toBe(t);
      w.take('nothing' as never); expect(w.offer).not.toBeNull();
      w.take(b.id); expect(see(), b.id).not.toBe(old); w.step(1 / 60, noInput()); expect(w.t).toBeGreaterThan(t);
    }
  });
  it('offers a gift only as often as it is permitted', () => { const taken = Object.fromEntries(BOONS.map((b) => [b.id, b.most])); expect(threeBoons(taken, new Rng(1))).toEqual([]); delete taken.life; expect(threeBoons(taken, new Rng(1)).map((b) => b.id)).toEqual(['life']); });
  it('does not change the saved army or the gear of the hero', () => { const army = baseArmy(), hero = baseStats(), w = new World(forever(), { hero, army }); w.offer = BOONS; w.take('legion'); w.offer = BOONS; w.take('blade'); expect(army).toEqual(baseArmy()); expect(hero).toEqual(baseStats()); });
  it('offers no gift to a hero who fell with his last life', () => {
    for (const lives of [0, 1]) {
      const w = rich(); w.wave = 2; w.waveOn = true; w.units = w.units.filter((u) => u.side === 0); w.lives = lives + 1;
      w.hurt(w.hero, 1e6, 0, 0, { heavy: false, knock: 0, by: null }); w.step(1 / 60, noInput()); expect(w.waveOn).toBe(false); expect(!!w.offer).toBe(lives > 0);
    }
  });
  it('lets a chief call his guards only on his side of the closed gate', () => {
    for (let seed = 1; seed < 6; seed++) {
      const w = new World(forever(), { hero: baseStats(), army: { ...baseArmy(), legion: 0, archers: 0 }, seed }), g = w.gates[0]!; w.units = [w.hero, w.king!]; w.wave = 0; w.waveOn = true; w.hero.z = g.z - 8;
      const u = w.spawnBoss('khefru', 0, g.z - 3); u.hp = u.maxHp * 0.7; u.cool = 0;
      for (let i = 0; i < 90 && u.summons === 0; i++) w.step(1 / 60, noInput());
      expect(u.summons).toBe(1); const guards = w.units.filter((v) => v.side === 1 && v !== u); expect(guards.length).toBeGreaterThan(1); for (const v of guards) expect(v.z).toBeLessThan(g.z);
    }
  });
  it('stands for some waves with good gear, and falls one day', () => {
    const w = rich(), r = new Robot(); for (let i = 0; i < 60 * 60 * 60 && w.phase === 'play'; i++) { if (w.offer) w.take(w.offer[0]!.id); w.step(1 / 60, r.think(w, 1 / 60)); w.events.length = 0; }
    expect(w.phase).toBe('lost'); expect(w.wave).toBeGreaterThan(8); expect(w.wave).toBeLessThan(50);
  });
});
describe('the campaign', () => {
  it('opens one mission after the other', () => { expect(isOpen('bandits', {})).toBe(true); expect(isOpen('gauls', {})).toBe(false); expect(isOpen('gauls', { bandits: 1 })).toBe(true); expect(nextMission({ bandits: 2 })!.id).toBe('gauls'); expect(nextMission(Object.fromEntries(MISSIONS.map((m) => [m.id, 1])))).toBeNull(); });
  it('has a boss for each mission, and the king gets older', () => { const seen = new Set(MISSIONS.map((m) => m.boss)); expect(seen.size).toBe(MISSIONS.length); for (const b of seen) expect(BOSSES[b!]).toBeTruthy(); MISSIONS.reduce((a, m) => { expect(m.king).toBeGreaterThanOrEqual(a); return m.king; }, 0); });
  it('gives less gold for the same victory again', () => expect(rewardOf(MISSIONS[0]!, true)).toBeLessThan(rewardOf(MISSIONS[0]!, false)));
  it('puts nothing into a wall', () => { for (const m of MISSIONS) { const w = new World(m, { hero: baseStats(), army: baseArmy() }); for (const p of [...m.chests, ...m.pots]) { const q = { ...p, r: 0.9, y: 0 }; w.pushOut(q, 0); expect(Math.hypot(q.x - p.x, q.z - p.z), `${m.id} ${p.x},${p.z}`).toBeLessThan(0.01); } } });
  it('leaves the way of the battering ram free', () => {
    for (const m of MISSIONS.filter((q) => q.ram)) {
      const w = new World(m, { hero: { ...baseStats(), maxHp: 1e9 }, army: { ...baseArmy(), legion: 0, archers: 0 } }), r = w.ram!, low = w.boxes.filter((b) => b.low);
      for (const u of w.units) if (u.side === 1) u.gone = true;
      for (let t = 0; t < 30; t += 1 / 60) {
        w.hero.x = r.x; w.hero.z = r.z - 5; w.step(1 / 60, noInput());
        for (const b of low) expect(r.x + 1.7 > b.x0 && r.x - 1.7 < b.x1 && r.z + 3 > b.z0 && r.z - 3 < b.z1, `${m.id} ${r.x},${r.z}`).toBe(false);
        for (const p of m.pots) expect(Math.hypot(r.x - p.x, r.z - p.z), `${m.id} pot ${p.x},${p.z}`).toBeGreaterThan(2);
      }
      expect(w.gates[0]!.hp).toBeLessThan(w.gates[0]!.maxHp);
    }
  });
  it('ends a defence when the king falls', () => { const w = new World(missionById('night'), { hero: baseStats(), army: baseArmy() }); w.hurt(w.king!, 1e6, 0, 0, { heavy: false, knock: 0, by: null }); expect(w.phase).toBe('lost'); });
});
