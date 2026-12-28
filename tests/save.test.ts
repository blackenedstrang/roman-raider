import { describe, expect, it } from 'vitest';
import { freshSave, parseSave } from '../src/core/save';

describe('saved progress', () => {
  it('starts new when there is nothing or only noise', () => { for (const t of [null, '', '{', '[]', 'null', '7']) expect(parseSave(t)).toEqual(freshSave()); });
  it('comes back the same', () => { const s = { ...freshSave(), gold: 77, stars: { bandits: 3 }, owned: ['a'], hard: true }; expect(parseSave(JSON.stringify(s))).toEqual(s); });
  it('repairs wrong parts', () => {
    const s = parseSave('{"gold":-5,"stars":{"a":"x","b":2},"owned":["a","a",3],"army":{"legion":999},"music":7}');
    expect(s.gold).toBe(0); expect(s.stars).toEqual({ b: 2 }); expect(s.owned).toEqual(['a']); expect(s.army.legion).toBe(24); expect(s.music).toBe(1);
  });
  it('keeps parts that a newer version wrote, because all versions share one place', () => expect(parseSave('{"later":{"x":1}}')).toMatchObject({ later: { x: 1 } }));
});
