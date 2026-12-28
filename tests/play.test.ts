import { describe, expect, it } from 'vitest';
import { baseArmy, baseStats } from '../src/sim/gear';
import { missionById } from '../src/sim/missions';
import { Robot } from '../src/sim/robot';
import { World } from '../src/sim/world';
import { campaign } from './campaign';

describe('a robot plays', () => {
  it('wins the first raid with the first things and without help', () => {
    for (const seed of [1, 2, 3]) {
      const w = new World(missionById('bandits'), { hero: baseStats(), army: baseArmy(), seed }), r = new Robot();
      while (w.phase === 'play' && w.t < 900) { w.step(1 / 60, r.think(w, 1 / 60)); w.events.length = 0; }
      expect(w.phase, w.goal().text).toBe('won');
    }
  });
  // It starts with nothing, buys only with the gold that it finds, and must win every mission in five tries or less.
  it.each([1, 2])('wins the whole campaign (%i)', (seed) => {
    const c = campaign(seed);
    expect(c.done, c.log.join('\n')).toBe(true);
    // The gold is enough for new things, but not for everything.
    expect(c.p.owned.length).toBeGreaterThan(4);
  }, 120_000);
});
