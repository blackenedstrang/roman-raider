import type { Rng } from './math';
import type { Kind, Mission, Wave } from './types';

/** The kingdom after the crown. The waves never end, and the golden eagle must stand. */
const SKIES = ['rome', 'night', 'coast', 'snow'] as const;
/** `day` changes the weather, so that the next try looks different. */
export const forever = (day = 0): Mission => ({
  id: 'forever', type: 'endless', king: 2, name: 'Your Kingdom', empire: 'Dark', theme: SKIES[day % SKIES.length]!, level: 5, gold: 0, boss: null,
  words: 'All the empires want your crown. Protect the golden eagle of Rome! After each wave, Rome sends you a gift. How long will your kingdom stand?',
  rings: [{ hw: 28, z0: 0, z1: 52, gateHp: 1800 }],
  groups: [], wallBows: 0,
  barricades: [{ x: -16, z: -28, hw: 5 }, { x: 16, z: -28, hw: 5 }],
  chests: [], pots: [{ x: -8, z: -26 }, { x: 9, z: -24 }, { x: -22, z: -40 }, { x: 24, z: -38 }],
  ram: false, waves: [],
});

/** Which soldiers an empire sends, and who leads them. */
const HOSTS: { empire: string; boss: string; kinds: Kind[] }[] = [
  { empire: 'Gauls', boss: 'vercan', kinds: ['sword', 'spear', 'bow'] },
  { empire: 'Carthage', boss: 'hanno', kinds: ['spear', 'horseman', 'elephant'] },
  { empire: 'Egypt', boss: 'khefru', kinds: ['sword', 'bow', 'horseman'] },
  { empire: 'Sparta', boss: 'leonax', kinds: ['shield', 'spear', 'brute'] },
  { empire: 'Vikings', boss: 'ragnar', kinds: ['sword', 'brute', 'bow'] },
  { empire: 'Persia', boss: 'daraxes', kinds: ['horseman', 'bow', 'elephant'] },
  { empire: 'Dark', boss: 'malachar', kinds: ['shield', 'brute', 'siege'] },
];
/** How many points a soldier costs. A wave has more points each time. */
const PRICE: Partial<Record<Kind, number>> = { sword: 1, spear: 1.2, bow: 1.3, shield: 1.8, horseman: 2.2, brute: 4, siege: 5, elephant: 8 };
/** So that an old iPad can draw it. */
const MOST = 26;
const CAP: Partial<Record<Kind, number>> = { siege: 2, elephant: 2, brute: 4, horseman: 7, bow: 7 };

export const BOSS_EVERY = 5;
export function foreverWave(n: number, rng: Rng): Wave {
  const led = n % BOSS_EVERY === BOSS_EVERY - 1, h = HOSTS[(led ? Math.floor(n / BOSS_EVERY) : n) % HOSTS.length]!;
  let points = (8 + n * 1.7) * (led ? 0.55 : 1), count = 0;
  const kinds: Partial<Record<Kind, number>> = {};
  const add = (k: Kind) => { kinds[k] = (kinds[k] ?? 0) + 1; points -= PRICE[k]!; count++; };
  while (points >= 1 && count < MOST) {
    const k = rng.next() < 0.4 ? 'sword' : h.kinds[Math.floor(rng.next() * h.kinds.length)]!;
    add(PRICE[k]! > points || (kinds[k] ?? 0) >= (CAP[k] ?? 99) ? 'sword' : k);
  }
  return led ? { kinds, empire: h.empire, boss: h.boss } : { kinds, empire: h.empire };
}
/** How strong the enemies of a wave are. It grows faster than the hero can, so each reign ends one day. */
export const foreverLevel = (n: number): number => 4 + n * 0.9 + n * n * 0.07;
/** Gold from Rome for the waves that the kingdom stood. */
export const tribute = (waves: number, hard = false): number => Math.round((waves * 35 + Math.floor(waves / BOSS_EVERY) * 100) * (hard ? 1.5 : 1));

export type BoonId = 'legion' | 'archers' | 'riders' | 'drill' | 'blade' | 'heart' | 'shield' | 'gate' | 'spears' | 'fury' | 'hooves' | 'life' | 'eagle';
export interface Boon { id: BoonId; name: string; text: string; most: number }
/** The gifts between the waves. `most` is how often one reign can take a gift. */
export const BOONS: Boon[] = [
  { id: 'legion', name: 'Fresh legion', text: '4 more legionaries', most: 4 },
  { id: 'archers', name: 'Sharp eyes', text: '3 more archers', most: 3 },
  { id: 'riders', name: 'Thunder of hooves', text: '2 more riders', most: 3 },
  { id: 'drill', name: 'Hard training', text: 'Your soldiers are 25 % stronger', most: 5 },
  { id: 'blade', name: 'Blade of Mars', text: 'Your sword is 18 % stronger', most: 8 },
  { id: 'heart', name: 'Heart of a lion', text: '20 % more life, and you are healed', most: 8 },
  { id: 'shield', name: 'Iron arm', text: 'Your shield holds 30 % more', most: 4 },
  { id: 'gate', name: 'Stone and oak', text: 'The gate is new and 25 % stronger', most: 6 },
  { id: 'spears', name: 'Rain of spears', text: '2 more spears, and each hits 25 % harder', most: 4 },
  { id: 'fury', name: 'Anger of Jupiter', text: 'Fury is full and fills 25 % faster', most: 4 },
  { id: 'hooves', name: 'Heavy horseshoes', text: 'Your horse hits much harder', most: 4 },
  { id: 'life', name: 'Second chance', text: '1 more life', most: 2 },
  { id: 'eagle', name: 'Wings of gold', text: 'The eagle is healed and 25 % stronger', most: 4 },
];
/** Three different gifts that this reign can still take. */
export function threeBoons(taken: Partial<Record<BoonId, number>>, rng: Rng): Boon[] {
  const left = BOONS.filter((b) => (taken[b.id] ?? 0) < b.most), out: Boon[] = [];
  while (out.length < 3 && left.length) out.push(left.splice(Math.floor(rng.next() * left.length), 1)[0]!);
  return out;
}
