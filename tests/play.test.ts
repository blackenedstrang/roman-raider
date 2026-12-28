import { describe, expect, it } from 'vitest';
import { baseArmy, baseStats } from '../src/sim/gear';
import { MISSIONS } from '../src/sim/missions';
import { Robot } from '../src/sim/robot';
import { World } from '../src/sim/world';

export function play(id: string, seed: number, hard = false): World {
  const w = new World(MISSIONS.find((m) => m.id === id)!, { hero: baseStats(), army: baseArmy(), seed, hard });
  const r = new Robot();
  while (w.phase === 'play' && w.t < 900) { w.step(1 / 60, r.think(w, 1 / 60)); w.events.length = 0; }
  return w;
}
describe('a robot plays the missions', () => {
  it.each(MISSIONS.map((m) => m.id))('%s can be won', (id) => {
    const runs = [1, 2, 3].map((s) => play(id, s));
    console.log(id, runs.map((w) => `${w.phase} ${w.t.toFixed(0)}s lives ${w.lives} gold ${w.gold} kills ${w.kills} ${w.goal().text} hero ${w.hero.x.toFixed(0)},${w.hero.z.toFixed(0)}`));
    expect(runs.filter((w) => w.phase === 'won').length).toBeGreaterThanOrEqual(2);
  });
});
