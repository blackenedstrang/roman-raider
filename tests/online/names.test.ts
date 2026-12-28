import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { cleanName, NAME_LISTS, NAME_MOST, nameProblem, randomName } from '../../src/online/names';

describe('names', () => {
  it('every name of the dice button passes the check', () => {
    let longest = 0;
    for (const a of NAME_LISTS[0]) for (const b of NAME_LISTS[1]) for (const c of NAME_LISTS[2]) {
      const name = `${a} ${b} ${c}`;
      if (cleanName(name) !== name) throw new Error(`${name}: ${nameProblem(name)}`);
      longest = Math.max(longest, name.length);
    }
    expect(longest).toBe(NAME_MOST);
    for (const l of NAME_LISTS) expect(new Set(l).size).toBe(l.length);
    expect(randomName(() => 0)).toBe('Brave Iron Eagle');
    expect(cleanName(randomName(() => 0.999999))).not.toBe(null);
  });
  it.each([
    ['Max', 'Max'], ['  Bold   Max ', 'Bold Max'], ['Оленка', 'Оленка'], ['Жук 7', 'Жук 7'], ['李小龙', '李小龙'], ['مريم', 'مريم'], ['Zoë', 'Zoë'], ['Zoe\u0308', 'Zoë'],
    ['O’Neil', "O'Neil"], ['Jean—Luc', 'Jean-Luc'], ['Rex 2026', 'Rex 2026'], ['Ｒｅｘ', 'Rex'], ['W'.repeat(18), 'W'.repeat(18)],
    // Good words with a bad word inside.
    ['Cassandra', 'Cassandra'], ['Essex', 'Essex'], ['Peacock', 'Peacock'], ['Nazira', 'Nazira'], ['Grape Fox', 'Grape Fox'], ['Титаренко', 'Титаренко'],
  ])('takes %j', (text, name) => { expect(cleanName(text)).toBe(name); });
  it.each([
    ['', 'short'], ['a', 'short'], [' a ', 'short'], ['W'.repeat(19), 'long'], ['a'.repeat(5000), 'long'],
    ['rex.com', 'signs'], ['a@b', 'signs'], ['http://x', 'signs'], ['a\\b', 'signs'], ['a_b', 'signs'], ['🦁 Rex', 'signs'], ['Rex❤️', 'signs'], ['<b>', 'signs'], ['&amp', 'signs'],
    ['1234', 'signs'], ['--', 'signs'], ["'Rex", 'signs'], ['a\u200bb', 'signs'], ['a\u202eb', 'signs'], ['\u3164\u3164', 'signs'], ['a\u0301\u0302\u0303\u0304\u0305', 'signs'],
    ['Rex 12345', 'digits'], ['٠١٢٣٤ rex', 'digits'],
    ['idiot', 'word'], ['1d10t', 'word'], ['I D I O T', 'word'], ['xX5tupidXx', 'word'], ['iiidiiot', 'word'], ['Ídiót', 'word'], ['дебіл', 'word'],
  ])('refuses %j: %s', (text, why) => { expect(nameProblem(text)).toBe(why); expect(cleanName(text)).toBe(null); });
  it('refuses everything that is not text', () => { for (const v of [null, undefined, 5, ['Max'], {}, [0, 0, 0]]) expect(cleanName(v)).toBe(null); });
  it('does not show the bad words in the code', () => { expect(readFileSync('src/online/names.ts', 'utf8')).not.toMatch(/idiot|stupid/i); });
});
