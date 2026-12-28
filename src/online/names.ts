/**
 * The name of a player. The player types it, so the game and the server check it with the same rules.
 * A name is not a key: two players can have the same one, and only the secret code opens the progress.
 */
export const NAME_LEAST = 2;
export const NAME_MOST = 18;
const DIGITS_MOST = 4;

/**
 * The words of the dice button, for example "Brave Iron Eagle". Every combination must pass the check below and be harmless,
 * so a first word and an animal have at most 5 letters and a middle word at most 6 (tests/online/names.test.ts tries them all).
 */
export const NAME_LISTS = [
  ['Brave', 'Swift', 'Proud', 'Noble', 'Quick', 'Lucky', 'Bold', 'Loyal', 'Great', 'Happy', 'Calm', 'Smart', 'Merry', 'Royal', 'Wise', 'Super'],
  ['Iron', 'Golden', 'Silver', 'Bronze', 'Marble', 'Stone', 'Forest', 'River', 'Storm', 'Sun', 'Moon', 'Star', 'Cloud', 'Flame', 'Winter', 'Desert'],
  ['Eagle', 'Lion', 'Wolf', 'Bear', 'Hawk', 'Horse', 'Tiger', 'Fox', 'Raven', 'Rider'],
] as const;
export const randomName = (random: () => number = Math.random): string => NAME_LISTS.map((l) => l[Math.floor(random() * l.length)]).join(' ');

/** One form for the same name: without double spaces, and with the plain apostrophe and hyphen of a keyboard. */
const tidy = (text: string): string => text.normalize('NFKC').replace(/[‘’ʼ`´]/gu, "'").replace(/[‐‑‒–—]/gu, '-').replace(/\s+/gu, ' ').trim();

/** Letters that look like a gap. */
const UNSEEN = /[\u115f\u1160\u3164\uffa0]/u;
/** No dot, slash, @, or emoji, so nobody can write an address or a link. */
const SIGNS = /^[\p{L}\p{Nd}][\p{L}\p{M}\p{Nd} '-]*$/u;

// ---------- words that are not for children ----------
const LOOKS: Record<string, string> = {
  0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 6: 'g', 7: 't', 8: 'b', 9: 'g', l: 'i',
  // Cyrillic letters that look like Latin ones.
  а: 'a', в: 'b', е: 'e', к: 'k', м: 'm', н: 'h', о: 'o', р: 'p', с: 'c', т: 't', у: 'y', х: 'x', і: 'i',
};
/** The same text for all ways to write a word: "ShIt", "5h1t", "shít". */
export const fold = (text: string): string => [...text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()].map((c) => LOOKS[c] ?? c).join('');
/** FNV-1a. The list below holds these numbers, so that the code of the page does not show the words. */
export function hash(text: string): number {
  let n = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) n = Math.imul(n ^ text.charCodeAt(i), 0x01000193) >>> 0;
  return n;
}
const read = (list: string) => new Set(list.split(' ').map((n) => parseInt(n, 36)));
/** Bad in each place of a name. To add a word, append hash(fold(word)).toString(36). */
const BAD_PARTS = read('13wok4l 14fkbtf 14h9oi0 157bpup 15fvo3p 15s8x61 16dnyit 16yugz8 19c3dyi 19mj789 1afm2y0 1ag1sqe 1aphvlf 1c8m2wt 1c9yn3z 1fhzde7 1fhzz46 1j02cb8 1kmgac1 1ntwamh 1ob5fz3 1ogqgnx 1q5twaw 1qlkhj5 1r5riy5 1rf731q 1ry26ve 1s5ll3m 1stn05e 1u0pty 1vm4c82 1vwsise 1w8c6vw 1y25zhu 6vske 9l7ueg en7vmm fee1dy h4nxaq i9p77q ih53ug kp6fj9 ls4w3v lz6sf2 m9kmzr ngd4e0 ykn8e7 ysn4c2 zwanhs');
/** Bad only as a whole word, because they are a part of good words, too. */
const BAD_WORDS = read('1051mqh 11jflq4 12pjyi0 134y2x2 16yqbm2 1b3zqtg 1ddoja5 1dv1vnm 1esczzy 1fcbu2d 1frp2cz 1g4wmwe 1jpkpg0 1mb5nmv 1npkzk5 1oqhtx1 1tuoqs8 1uixnp3 1wqvgzk 1yawuzt 1yvnmw2 dzx596 fo5rvh gngj42 h5yv8l l0zz4 s31e38 tg06pa u1wi4w vi8muy vy81mf z4446r zk9ty6');
const PART_LEAST = 3;
const PART_MOST = 8;

/** A small list. It stops the common words and not every trick. */
function isBad(name: string): boolean {
  const words = fold(name).split(/[ '-]+/u), all = words.join('');
  if ([all, ...words].some((w) => BAD_WORDS.has(hash(w)))) return true;
  // "fuuun" and "fun" are the same word here.
  return [all, all.replace(/(.)\1+/gu, '$1')].some((t) => {
    for (let i = 0; i < t.length; i++) for (let n = PART_LEAST; n <= PART_MOST && i + n <= t.length; n++) if (BAD_PARTS.has(hash(t.slice(i, i + n)))) return true;
    return false;
  });
}

export type NameProblem = 'short' | 'long' | 'signs' | 'digits' | 'word';
/** What is wrong with a name, or null for a good one. */
export function nameProblem(text: string): NameProblem | null {
  if (text.length > 100) return 'long';
  const t = tidy(text), length = [...t].length;
  if (t && (!SIGNS.test(t) || UNSEEN.test(t) || /\p{M}{3}/u.test(t))) return 'signs';
  // A row of digits can be a telephone number.
  if ((t.match(/\p{Nd}/gu) ?? []).length > DIGITS_MOST) return 'digits';
  if (length < NAME_LEAST) return 'short';
  if (length > NAME_MOST) return 'long';
  if (!/\p{L}/u.test(t)) return 'signs';
  return isBad(t) ? 'word' : null;
}
/** The name as the game shows and stores it, or null if it is not permitted. */
export const cleanName = (v: unknown): string | null => (typeof v === 'string' && nameProblem(v) === null ? tidy(v) : null);
