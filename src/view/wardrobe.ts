import { SLOTS, wornItem, type Item, type Slot } from '../sim/gear';
import type { HorseLook } from './beasts';
import { look, type Look } from './look';
import type { HeroDress } from './stage';

/** How each thing of the armory looks. The rules and prices are in src/sim/gear.ts under the same id. */
export const PICTURE: Record<string, { man?: Partial<Look>; horse?: Partial<HorseLook> }> = {
  gladius: { man: { weapon: 'gladius' } }, spatha: { man: { weapon: 'spatha' } }, axe: { man: { weapon: 'axe' } },
  scimitar: { man: { weapon: 'scimitar', weaponColor: 0xf0dca0 } }, khopesh: { man: { weapon: 'khopesh', weaponColor: 0xe0b050 } }, trident: { man: { weapon: 'trident', weaponColor: 0x9fd8d0 } },
  hammer: { man: { weapon: 'hammer', weaponColor: 0x9aa4ae } }, bigaxe: { man: { weapon: 'bigaxe' } }, ice: { man: { weapon: 'ice' } }, flame: { man: { weapon: 'flame' } }, lightning: { man: { weapon: 'lightning', weaponColor: 0xffe680 } },

  legion: { man: { helmet: 'legion' } }, centurion: { man: { helmet: 'centurion' } }, gladiator: { man: { helmet: 'gladiator', helmetColor: 0xc98a3a } }, wolf: { man: { helmet: 'wolf', helmetColor: 0x6a625a } },
  horned: { man: { helmet: 'horned', helmetColor: 0xb8903a } }, winged: { man: { helmet: 'winged', helmetColor: 0xd8dee6 } }, nemes: { man: { helmet: 'nemes', helmetColor: 0x2456a8 } }, corinth: { man: { helmet: 'corinth', helmetColor: 0xc98a3a } },
  laurel: { man: { helmet: 'laurel', helmetColor: 0xf2c14a } }, turban: { man: { helmet: 'turban', helmetColor: 0xf0e4c8 } }, lion: { man: { helmet: 'lion', helmetColor: 0xc98a3a, crest: 0x8a4a1a } }, skull: { man: { helmet: 'skull', helmetColor: 0xd8d0c0 } },
  dragon: { man: { helmet: 'dragon', helmetColor: 0x2f8a4a, crest: 0xffb030 } }, sun: { man: { helmet: 'sun', helmetColor: 0xf2c14a } }, crown: { man: { helmet: 'crown', helmetColor: 0xf2c14a } },

  bands: { man: { armor: 'bands', armorColor: 0xb9c0c8 } }, chain: { man: { armor: 'chain', armorColor: 0x9aa4ae } }, scales: { man: { armor: 'scales', armorColor: 0xc9a050 } }, fur: { man: { armor: 'fur', armorColor: 0x6d4c30 } },
  bronze: { man: { armor: 'muscle', armorColor: 0xc07a3a } }, spartan: { man: { armor: 'muscle', armorColor: 0xe0ac3c } }, plate: { man: { armor: 'plate', armorColor: 0xc4ccd6 } }, black: { man: { armor: 'plate', armorColor: 0x2e2a36 } }, gold: { man: { armor: 'plate', armorColor: 0xf0bc3c } },

  scutum: { man: { shield: 'scutum' } }, round: { man: { shield: 'round' } }, wood: { man: { shield: 'wood' } }, hoplon: { man: { shield: 'hoplon' } }, tower: { man: { shield: 'tower' } }, lionshield: { man: { shield: 'lion' } }, spiked: { man: { shield: 'spiked' } }, sunshield: { man: { shield: 'sun' } },

  red: { man: { capeKind: 'plain', cape: 0xa8231c } }, blue: { man: { capeKind: 'plain', cape: 0x2456a8 } }, purple: { man: { capeKind: 'plain', cape: 0x6a2a8a } }, white: { man: { capeKind: 'plain', cape: 0xf0ece4 } },
  furcape: { man: { capeKind: 'fur', cape: 0x4a5a6a } }, eagle: { man: { capeKind: 'eagle', cape: 0x8a1020 } }, shadow: { man: { capeKind: 'rags', cape: 0x1a141e } }, wings: { man: { capeKind: 'wings', cape: 0xffffff } },

  brown: { horse: { coat: 0x7a4a2a, mane: 0x1e120a, extra: 'none' } }, midnight: { horse: { coat: 0x221c20, mane: 0x0e0a0c, extra: 'none' } }, snow: { horse: { coat: 0xf0ece4, mane: 0xd8d0c0, extra: 'none' } }, sand: { horse: { coat: 0xd8a860, mane: 0xf4ead0, extra: 'none' } },
  zebra: { horse: { coat: 0xf0ece4, mane: 0x1b1512, extra: 'stripes' } }, unicorn: { horse: { coat: 0xfaf4fc, mane: 0xe89ac8, extra: 'horn' } }, pegasus: { horse: { coat: 0xf4f6fc, mane: 0xffe9a8, extra: 'wings' } }, inferno: { horse: { coat: 0x2a1410, mane: 0xff5a12, extra: 'flame' } },
  saddle: { horse: { armor: 'saddle' } }, mail: { horse: { armor: 'mail' } }, golden: { horse: { armor: 'gold' } }, dark: { horse: { armor: 'dark' } },

  // The crest, the tunic, the shield, and the cloth of the horse.
  'c-red': paintAll(0xa8231c, 0xc4261d), 'c-blue': paintAll(0x2456a8, 0x3a78d8), 'c-green': paintAll(0x2f7a3a, 0x48a850), 'c-orange': paintAll(0xc8641a, 0xf08a2a), 'c-white': paintAll(0xe8e2d4, 0xffffff), 'c-black': paintAll(0x26222a, 0x3a343e), 'c-purple': paintAll(0x6a2a8a, 0x8a3ab0), 'c-gold': paintAll(0xd89a20, 0xffc83a),
};
function paintAll(c: number, crest: number): { man: Partial<Look>; horse: Partial<HorseLook> } { return { man: { tunic: c, crest, shieldColor: c }, horse: { cloth: c } }; }

const HORSE: HorseLook = { coat: 0x7a4a2a, mane: 0x1e120a, cloth: 0xa8231c, trim: 0xe0ac3c, armor: 'saddle', extra: 'none' };
/** The color comes first, because a lion head keeps its own mane. */
const ORDER: Slot[] = ['color', ...SLOTS.filter((s) => s !== 'color')];
export function dressOf(worn: Record<string, string>, owned: string[], tryOn?: Item): HeroDress {
  let man: Partial<Look> = {}, horse: HorseLook = HORSE;
  for (const s of ORDER) { const p = PICTURE[(tryOn?.slot === s ? tryOn : wornItem(s, worn, owned)).id]; man = { ...man, ...p?.man }; horse = { ...horse, ...p?.horse }; }
  return { look: look(man), horse };
}
