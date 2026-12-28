import { describe, expect, it } from 'vitest';
import { freshSave } from '../src/core/save';
import { MISSIONS } from '../src/sim/missions';
import { endStory, nextStory, rankOf, STORIES } from '../src/ui/story';

describe('the story', () => {
  it('shows each scene one time, and ends with the crown', () => {
    const s = freshSave(), seen: string[] = [], ranks: string[] = [];
    const look = () => { const q = nextStory(s); if (q) { seen.push(q.id); endStory(q, s); ranks.push(rankOf(s)); } expect(nextStory(s)).toBeNull(); };
    look();
    for (const m of MISSIONS) { expect(s.king).toBe(false); s.stars[m.id] = 1; look(); }
    expect(seen).toEqual(STORIES.map((q) => q.id));
    expect(ranks).toEqual(STORIES.map((q) => q.rank));
    expect([s.king, s.worn.helmet, s.owned]).toEqual([true, 'crown', ['crown']]);
  });
  it('shows only the last scene to a player who comes from an old version', () => {
    const s = freshSave(); for (const m of MISSIONS.slice(0, 7)) s.stars[m.id] = 2;
    const q = nextStory(s)!; expect(q.id).toBe('siege'); endStory(q, s); expect(nextStory(s)).toBeNull();
  });
  it('has a king who gets older with the missions', () => {
    for (const q of STORIES) { if (q.after) expect(MISSIONS.some((m) => m.id === q.after)).toBe(true); }
    expect(STORIES.map((q) => q.age)).toEqual([...STORIES.map((q) => q.age)].sort()); expect(MISSIONS.map((m) => m.king)).toEqual([...MISSIONS.map((m) => m.king)].sort());
  });
});
