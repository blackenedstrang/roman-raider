import { describe, expect, it } from 'vitest';
import { baseArmy, baseStats, firstOf, heroStats, ITEMS, SLOTS, statsOf, TRAINING, trainPrice, wornItem, type Troop } from '../src/sim/gear';
import { isOpen, MISSIONS, missionById, nextMission, rewardOf } from '../src/sim/missions';
import { BOSSES } from '../src/sim/tuning';
import { noInput } from '../src/sim/types';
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
