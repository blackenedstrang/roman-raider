import { describe, expect, it } from 'vitest';
import { baseArmy, baseStats } from '../src/sim/gear';
import { missionById } from '../src/sim/missions';
import { noInput, type Input } from '../src/sim/types';
import { World } from '../src/sim/world';

const DT = 1 / 60;
const alone = () => { const w = new World(missionById('bandits'), { hero: baseStats(), army: { ...baseArmy(), legion: 0, archers: 0 } }); w.units = [w.hero]; return w; };
const run = (w: World, s: number, i: Partial<Input> = {}) => { for (let t = 0; t < s; t += DT) { w.step(DT, { ...noInput(), ...i }); } };
const once = (w: World, i: Partial<Input>) => w.step(DT, { ...noInput(), ...i });
/** An enemy in front of the hero that does nothing by itself. */
const dummy = (w: World, kind: 'sword' | 'shield' = 'sword', d = 1.6) => { const u = w.spawn(kind, 1, w.hero.x, w.hero.z + d); u.cool = 99; return u; };

describe('the hero', () => {
  it('walks where the camera looks', () => { const w = alone(), z = w.hero.z; run(w, 1, { my: 1 }); expect(w.hero.z - z).toBeGreaterThan(4); expect(Math.abs(w.hero.x)).toBeLessThan(0.1); });
  it('goes to the right of the screen with the stick to the right', () => { const w = alone(); run(w, 1, { mx: 1 }); expect(w.hero.x).toBeLessThan(-4); });
  it('hits an enemy, and the third blow is the strongest', () => {
    const w = alone(), u = dummy(w); u.hp = u.maxHp = 1000; const loss: number[] = [];
    for (let n = 0; n < 3; n++) { const hp = u.hp; u.x = w.hero.x; u.z = w.hero.z + 1.6; u.cool = 99; once(w, { attack: true }); run(w, n === 2 ? 0.3 : 0.26); loss.push(hp - u.hp); }
    expect(loss[0]).toBeGreaterThan(5); expect(loss[2]).toBeGreaterThan(loss[0]! * 1.5);
  });
  it('blocks from the front, and a block at the right moment stuns', () => {
    const w = alone(), u = dummy(w); run(w, 0.5, { shield: true });
    const hp = w.hero.hp; w.hurt(w.hero, 10, u.x, u.z, { heavy: false, knock: 1, by: u }); expect(w.hero.hp).toBe(hp); expect(w.guard).toBeLessThan(w.stats.guard);
    run(w, 0.3); u.x = w.hero.x; u.z = w.hero.z + 1.6; once(w, { shield: true }); once(w, { shield: true });
    w.hurt(w.hero, 10, u.x, u.z, { heavy: false, knock: 1, by: u }); expect(u.act).toBe('stagger'); expect(w.hero.hp).toBe(hp);
  });
  it('cannot be hurt while it rolls', () => { const w = alone(); once(w, { dodge: true, my: 1 }); expect(w.hurt(w.hero, 50, 0, 0, { heavy: true, knock: 1, by: null })).toBe(false); });
  it('rides, gallops, and runs enemies over', () => {
    const w = alone(); w.horse.x = w.hero.x; w.horse.z = w.hero.z; once(w, { use: true }); expect(w.mounted).toBe(true);
    const u = dummy(w, 'sword', 16), hp = u.hp; run(w, 2.2, { my: 1 }); expect(u.hp).toBeLessThan(hp); expect(w.horse.speed).toBeGreaterThan(8);
  });
  it('calls the horse', () => { const w = alone(); w.horse.x = 30; w.horse.z = -60; once(w, { use: true }); run(w, 5); expect(Math.hypot(w.horse.x - w.hero.x, w.horse.z - w.hero.z)).toBeLessThan(4); });
  it('jumps over stakes only on the horse', () => {
    for (const ride of [false, true]) {
      const w = alone(), b = w.boxes.find((q) => q.low)!; w.hero.x = (b.x0 + b.x1) / 2; w.hero.z = b.z0 - 9;
      if (ride) { w.horse.x = w.hero.x; w.horse.z = w.hero.z; once(w, { use: true }); }
      for (let t = 0; t < 2.4; t += DT) w.step(DT, { ...noInput(), my: 1, dodge: ride && b.z0 - w.hero.z < 3 && w.hero.y === 0 });
      if (ride) expect(w.hero.z).toBeGreaterThan(b.z1); else expect(w.hero.z).toBeLessThan(b.z0);
    }
  });
  it('comes back after a fall, and loses after the last one', () => {
    const w = alone();
    for (let n = 3; n > 0; n--) { expect(w.lives).toBe(n); w.invuln = 0; w.hurt(w.hero, 999, 0, 0, { heavy: false, knock: 1, by: null }); expect(w.hero.act).toBe('dead'); run(w, 2.6); }
    expect(w.phase).toBe('lost');
  });
  it('gets the fury of Rome from fights', () => { const w = alone(), u = dummy(w); u.hp = u.maxHp = 1e5; w.furyMeter = 100; once(w, { fury: true }); expect(w.furyT).toBeGreaterThan(7); expect(w.hurt(w.hero, 50, 0, 0, { heavy: true, knock: 1, by: u })).toBe(false); });
});
describe('the world', () => {
  it('stops bodies at walls and the closed gate', () => { const w = alone(); w.hero.z = -6; run(w, 3, { my: 1 }); expect(w.hero.z).toBeLessThan(0); w.hero.x = 15; run(w, 3, { my: 1 }); expect(w.hero.z).toBeLessThan(0); });
  it('lets the hero break the gate', () => { const w = alone(); w.hero.z = -2; run(w, 25, { attack: true }); expect(w.gates[0]!.hp).toBe(0); expect(w.broken).toBe(1); });
  it('blocks a normal blow with the big shield, but not the third one', () => { const w = alone(), u = dummy(w, 'shield'); u.yaw = Math.PI; expect(w.hurt(u, 10, w.hero.x, w.hero.z, { heavy: false, knock: 1, by: w.hero })).toBe(false); expect(w.hurt(u, 10, w.hero.x, w.hero.z, { heavy: true, knock: 1, by: w.hero })).toBe(true); expect(u.act).not.toBe('idle'); });
  it('gives the gold of an enemy to the hero', () => { const w = alone(), u = dummy(w); w.hurt(u, 999, w.hero.x, w.hero.z, { heavy: false, knock: 1, by: w.hero }); run(w, 3); expect(w.gold).toBeGreaterThan(0); });
  it('blows up fire pots near enemies', () => { const w = alone(), p = w.pots[0]!, u = w.spawn('sword', 1, p.x + 2, p.z); w.burst(p); expect(u.hp).toBeLessThanOrEqual(0); });
  it('plays the same with the same seed', () => { const go = () => { const w = new World(missionById('bandits'), { hero: baseStats(), army: baseArmy(), seed: 4 }); run(w, 12, { my: 1, attack: true }); return [w.hero.x, w.hero.z, w.kills, w.units.length]; }; expect(go()).toEqual(go()); });
});

describe('walls and closed gates', () => {
  const ride = (w: World, x: number, z: number, yaw: number) => { w.mounted = true; w.horse.state = 'ridden'; w.hero.r = 0.8; Object.assign(w.hero, { x, z, yaw }); };
  it('keeps the hero outside when he gets off the horse at the closed gate', () => {
    for (const yaw of [-Math.PI / 2, 0, Math.PI / 2, Math.PI]) { const w = alone(); ride(w, 0, -1.4, yaw); w.dismount(); run(w, 0.2); expect(w.hero.z).toBeLessThan(-0.6); expect(w.mounted).toBe(false); }
  });
  it('does not bring the horse through the closed gate', () => {
    const w = alone(); Object.assign(w.hero, { x: 0, z: -1.1, yaw: Math.PI }); Object.assign(w.horse, { x: 0, z: 4, state: 'free' });
    w.gates[0]!.hp = 1; once(w, { use: true }); w.horse.stuck = 9; once(w, {}); expect(w.horse.state).toBe('free'); expect(w.horse.z).toBeLessThan(-0.6);
  });
  it('does not let the hero get on a horse behind the closed gate', () => { const w = alone(); Object.assign(w.hero, { x: 0, z: -1.1 }); Object.assign(w.horse, { x: 0, z: 1.4, state: 'free' }); expect(w.useHint()).toBe('whistle'); });
  it('stops a close blow at the closed gate, but not at the broken one', () => {
    for (const broken of [false, true]) { const w = alone(); w.hero.z = -1.1; const u = w.spawn('sword', 1, 0, 1.1); u.cool = 99; if (broken) w.gates[0]!.hp = 0; const hp = u.hp; once(w, { attack: true }); run(w, 0.4); expect(u.hp < hp).toBe(broken); }
  });
});
describe('a perfect block in a real fight', () => {
  it('stuns the soldier for longer than a normal blow', () => {
    const w = alone(), u = dummy(w); u.yaw = Math.PI; u.cool = 0;
    for (let i = 0; i < 300 && u.act !== 'windup'; i++) once(w, {});
    while (u.act === 'windup') once(w, { shield: u.dur - u.at < 0.12 });
    expect(u.act).toBe('stagger'); run(w, 1); expect(u.act).toBe('stagger');
  });
});
describe('the defence of the castle', () => {
  const night = () => { const w = new World(missionById('night'), { hero: baseStats(), army: baseArmy() }); return w; };
  it('takes the gate star away for good when the gate breaks', () => {
    const w = night(); w.phase = 'won'; const n = w.stars(); w.hitGate(w.gates[0]!, 1e6); w.gates[0]!.hp = 100; expect(w.stars()).toBe(n - 1);
  });
  it('lets go of the big bow when the hero falls', () => {
    const w = night(), b = w.ballistas[0]!; Object.assign(w.hero, { x: b.x, z: b.z - 1.7 }); once(w, { use: true }); expect(w.at).toBe(b);
    w.hurt(w.hero, 1e6, 0, 0, { heavy: false, knock: 0, by: w.spawn('sword', 1, 0, -40) }); expect(w.hero.act).toBe('dead'); expect(w.at).toBeNull();
  });
});
