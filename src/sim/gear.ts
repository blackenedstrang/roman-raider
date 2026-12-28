import type { ArmyStats, HeroStats, Power } from './types';

export type Slot = 'weapon' | 'helmet' | 'armor' | 'shield' | 'cape' | 'horse' | 'barding' | 'color';
export const SLOTS: Slot[] = ['weapon', 'helmet', 'armor', 'shield', 'cape', 'horse', 'barding', 'color'];

/** One thing of the armory. Its picture is in src/view/wardrobe.ts under the same id. */
export interface Item {
  id: string; slot: Slot; name: string; price: number;
  /** The shop sells it only after the victory in this mission. `king` means after the crown. */
  need?: string;
  dmg?: number; hp?: number; guard?: number; fury?: number; speed?: number; trample?: number; power?: Power;
}
const it = (slot: Slot, id: string, name: string, price: number, o: Omit<Partial<Item>, 'id' | 'slot' | 'name' | 'price'> = {}): Item => ({ id, slot, name, price, ...o });

/** The first thing of each slot is free, and the hero has it from the start. */
export const ITEMS: Item[] = [
  it('weapon', 'gladius', 'Gladius', 0, { dmg: 16 }),
  it('weapon', 'spatha', 'Long sword', 250, { dmg: 19 }),
  it('weapon', 'axe', 'Gaul axe', 450, { dmg: 22, need: 'gauls' }),
  it('weapon', 'scimitar', 'Scimitar', 700, { dmg: 25, need: 'carthage' }),
  it('weapon', 'khopesh', 'Khopesh', 950, { dmg: 27, need: 'egypt' }),
  it('weapon', 'trident', 'Trident', 1200, { dmg: 29 }),
  it('weapon', 'hammer', 'War hammer', 1500, { dmg: 32 }),
  it('weapon', 'bigaxe', 'Viking axe', 1900, { dmg: 35, need: 'vikings' }),
  it('weapon', 'ice', 'Ice sword', 2500, { dmg: 36, power: 'ice', need: 'vikings' }),
  it('weapon', 'flame', 'Fire sword', 3000, { dmg: 38, power: 'fire', need: 'persia' }),
  it('weapon', 'lightning', 'Sword of Jupiter', 4500, { dmg: 44, power: 'lightning', need: 'dark' }),

  it('helmet', 'legion', 'Legion helmet', 0),
  it('helmet', 'centurion', 'Centurion helmet', 150, { hp: 10 }),
  it('helmet', 'gladiator', 'Gladiator helmet', 300, { hp: 18 }),
  it('helmet', 'wolf', 'Wolf head', 350, { hp: 21, need: 'bandits' }),
  it('helmet', 'horned', 'Horned helmet', 450, { hp: 24, need: 'gauls' }),
  it('helmet', 'winged', 'Winged helmet', 650, { hp: 30 }),
  it('helmet', 'nemes', 'Pharaoh cloth', 750, { hp: 33, need: 'egypt' }),
  it('helmet', 'corinth', 'Spartan helmet', 900, { hp: 38, need: 'sparta' }),
  it('helmet', 'laurel', 'Golden laurel', 1000, { hp: 36, fury: 0.1 }),
  it('helmet', 'turban', 'Shah turban', 1100, { hp: 42, need: 'persia' }),
  it('helmet', 'lion', 'Lion head', 1400, { hp: 46 }),
  it('helmet', 'skull', 'Skull helmet', 1800, { hp: 52, need: 'dark' }),
  it('helmet', 'dragon', 'Dragon helmet', 2500, { hp: 60 }),
  it('helmet', 'sun', 'Sun helmet', 3200, { hp: 70, need: 'dark' }),
  it('helmet', 'crown', 'Crown of the king', 0, { hp: 80, need: 'king' }),

  it('armor', 'bands', 'Legion armor', 0),
  it('armor', 'chain', 'Chain mail', 300, { hp: 20 }),
  it('armor', 'scales', 'Scale armor', 600, { hp: 34 }),
  it('armor', 'fur', 'Bear fur', 750, { hp: 40, need: 'gauls' }),
  it('armor', 'bronze', 'Bronze armor', 1000, { hp: 50 }),
  it('armor', 'spartan', 'Spartan armor', 1500, { hp: 62, need: 'sparta' }),
  it('armor', 'plate', 'Knight armor', 2200, { hp: 78 }),
  it('armor', 'black', 'Night armor', 2900, { hp: 90, need: 'dark' }),
  it('armor', 'gold', 'Golden armor', 4000, { hp: 105 }),

  it('shield', 'scutum', 'Legion shield', 0, { guard: 60 }),
  it('shield', 'round', 'Round shield', 200, { guard: 72 }),
  it('shield', 'wood', 'Gaul shield', 350, { guard: 82, need: 'gauls' }),
  it('shield', 'hoplon', 'Spartan shield', 900, { guard: 100, need: 'sparta' }),
  it('shield', 'tower', 'Tower shield', 1100, { guard: 110 }),
  it('shield', 'lionshield', 'Lion shield', 1600, { guard: 125 }),
  it('shield', 'spiked', 'Spiked shield', 2100, { guard: 138, need: 'dark' }),
  it('shield', 'sunshield', 'Sun shield', 3000, { guard: 155 }),

  it('cape', 'red', 'Red cape', 0),
  it('cape', 'blue', 'Blue cape', 100, { fury: 0.05 }),
  it('cape', 'purple', 'Purple cape', 200, { fury: 0.1 }),
  it('cape', 'white', 'White cape', 200, { fury: 0.1 }),
  it('cape', 'furcape', 'Winter cape', 600, { fury: 0.22, need: 'vikings' }),
  it('cape', 'eagle', 'Eagle cape', 1200, { fury: 0.35 }),
  it('cape', 'shadow', 'Shadow cape', 1700, { fury: 0.5, need: 'dark' }),
  it('cape', 'wings', 'Wings of Victory', 3000, { fury: 0.75 }),

  it('horse', 'brown', 'Brown horse', 0, { speed: 13 }),
  it('horse', 'midnight', 'Black horse', 250, { speed: 13.6 }),
  it('horse', 'snow', 'White horse', 500, { speed: 14.1 }),
  it('horse', 'sand', 'Desert horse', 750, { speed: 14.6, need: 'egypt' }),
  it('horse', 'zebra', 'Zebra', 1000, { speed: 14.8 }),
  it('horse', 'unicorn', 'Unicorn', 1700, { speed: 15.4 }),
  it('horse', 'pegasus', 'Pegasus', 2800, { speed: 16.1 }),
  it('horse', 'inferno', 'Fire horse', 4200, { speed: 17, need: 'dark' }),

  it('barding', 'saddle', 'Saddle', 0),
  it('barding', 'mail', 'Steel horse armor', 400, { trample: 12 }),
  it('barding', 'golden', 'Golden horse armor', 1500, { trample: 24 }),
  it('barding', 'dark', 'Night horse armor', 2500, { trample: 36, need: 'dark' }),

  it('color', 'c-red', 'Roman red', 0),
  it('color', 'c-blue', 'Sea blue', 60),
  it('color', 'c-green', 'Forest green', 60),
  it('color', 'c-orange', 'Sunset orange', 60),
  it('color', 'c-white', 'Snow white', 120),
  it('color', 'c-black', 'Night black', 120),
  it('color', 'c-purple', 'Royal purple', 200),
  it('color', 'c-gold', 'Pure gold', 400),
];
const byId = new Map(ITEMS.map((i) => [i.id, i]));
export const itemById = (id: string | undefined): Item | undefined => (id === undefined ? undefined : byId.get(id));
export const firstOf = (slot: Slot): Item => ITEMS.find((i) => i.slot === slot)!;

/** What the hero wears in a slot. An item that he does not own, or that another version wrote, counts as the first one. */
export function wornItem(slot: Slot, worn: Record<string, string>, owned: string[]): Item {
  const i = itemById(worn[slot]);
  return i && i.slot === slot && (owned.includes(i.id) || (i.price === 0 && !i.need)) ? i : firstOf(slot);
}
export function statsOf(items: Item[]): HeroStats {
  const s: HeroStats = { maxHp: 100, dmg: 16, guard: 60, horseSpeed: 13, furyGain: 1, pilumDmg: 38, pilums: 4, trample: 0, power: null };
  for (const i of items) {
    s.maxHp += i.hp ?? 0; s.furyGain += i.fury ?? 0; s.trample += i.trample ?? 0;
    if (i.dmg) s.dmg = i.dmg; if (i.guard) s.guard = i.guard; if (i.speed) s.horseSpeed = i.speed; if (i.power) s.power = i.power;
  }
  s.pilumDmg = 22 + s.dmg;
  return s;
}
export const heroStats = (worn: Record<string, string>, owned: string[]): HeroStats => statsOf(SLOTS.map((s) => wornItem(s, worn, owned)));
export const baseStats = (): HeroStats => statsOf([]);
export const baseArmy = (): ArmyStats => ({ legion: 8, archers: 2, riders: 0, level: 1 });

export type Troop = 'legion' | 'archers' | 'riders' | 'level';
interface Training { name: string; text: string; add: number; prices: number[]; from: number }
/** The barracks: each step costs more than the step before. */
export const TRAINING: Record<Troop, Training> = {
  legion: { name: 'Legionaries', text: 'Two more soldiers with swords', add: 2, from: 8, prices: [120, 220, 360, 560] },
  archers: { name: 'Archers', text: 'Two more soldiers with bows', add: 2, from: 2, prices: [150, 300, 500] },
  riders: { name: 'Riders', text: 'Two more soldiers on horses', add: 2, from: 0, prices: [300, 600, 900] },
  level: { name: 'Training', text: 'All your soldiers get stronger', add: 1, from: 1, prices: [250, 500, 900, 1400, 2000] },
};
export const trainStep = (a: ArmyStats, k: Troop): number => Math.max(0, Math.round((a[k] - TRAINING[k].from) / TRAINING[k].add));
/** The price of the next step, or null when there is no next step. */
export const trainPrice = (a: ArmyStats, k: Troop): number | null => TRAINING[k].prices[trainStep(a, k)] ?? null;
