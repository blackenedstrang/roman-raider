import type { Kind } from '../sim/types';
import type { HorseLook } from './beasts';
import { look, type Look } from './look';
import type { Style } from './themes';

/** The clothes of each empire. The first part is for all its soldiers, the rest changes it for one kind of soldier. */
const BASE: Record<string, Partial<Look>> = {
  Bandits: { sign: 'claws', tunic: 0x5c6b3a, trim: 0x9a7a4a, armor: 'leather', armorColor: 0x7a4a26, helmet: 'hood', helmetColor: 0x46532f, weapon: 'spatha', shield: 'none', beard: 0x2a1a10, crest: 0x46532f },
  Gauls: { sign: 'spiral', tunic: 0x2f6a5a, trim: 0xd0a040, armor: 'none', helmet: 'none', hair: 0xb8662a, beard: 0xb8662a, weapon: 'spatha', shield: 'wood', shieldColor: 0x3a7a5a, helmetColor: 0xb8903a },
  Carthage: { sign: 'rose', tunic: 0xf0e8d8, trim: 0xe0ac3c, armor: 'chain', armorColor: 0xb0a890, helmet: 'cone', helmetColor: 0xd8a83a, skin: 0xb07a4a, shield: 'round', shieldColor: 0x6a2a8a, weapon: 'scimitar', hair: 0x18100c, beard: 0x18100c },
  Egypt: { sign: 'eagle', tunic: 0xf4ecd8, trim: 0xf0c040, armor: 'none', helmet: 'nemes', helmetColor: 0x2456a8, skin: 0x9a6238, shield: 'round', shieldColor: 0x2f8f9a, weapon: 'khopesh', hair: 0x100c0a },
  Sparta: { sign: 'lambda', tunic: 0x1d3f8f, trim: 0xe0ac3c, armor: 'muscle', armorColor: 0xc98a3a, helmet: 'corinth', helmetColor: 0xc98a3a, crest: 0x1d3f8f, shield: 'hoplon', shieldColor: 0x1d3f8f, weapon: 'gladius', cape: 0x1d3f8f },
  Vikings: { sign: 'spiral', tunic: 0x4a5a6a, trim: 0xb0b8c0, armor: 'fur', armorColor: 0x6d5a48, helmet: 'horned', helmetColor: 0x9aa4ae, hair: 0xd8b060, beard: 0xd8a850, shield: 'wood', shieldColor: 0x7a2a20, weapon: 'axe', skin: 0xf0c4a0 },
  Persia: { sign: 'waves', tunic: 0x6a2348, trim: 0xf0c040, armor: 'scales', armorColor: 0xc9a040, helmet: 'turban', helmetColor: 0xe8d8b0, crest: 0xffffff, skin: 0xb8804e, shield: 'round', shieldColor: 0x6a2348, weapon: 'scimitar', beard: 0x140e0a, hair: 0x140e0a },
  Dark: { sign: 'claws', tunic: 0x241a2a, trim: 0xc9402a, armor: 'plate', armorColor: 0x3a3442, helmet: 'skull', helmetColor: 0xb8b0a4, shield: 'spiked', shieldColor: 0x2a2030, weapon: 'spatha', skin: 0xa8a098, cape: 0x4a1014, capeKind: 'rags' },
};
const cache = new Map<string, Look>();
export function foeLook(empire: string, kind: Kind, id: number): Look {
  const v = id % 3, key = `${empire}|${kind}|${v}`;
  let l = cache.get(key);
  if (l) return l;
  const b = BASE[empire] ?? BASE.Bandits!, dark = empire === 'Dark';
  const o: Partial<Look> = { ...b };
  if (kind === 'sword' && v === 1 && empire !== 'Dark') o.beard = -1;
  if (kind === 'sword' && v === 2 && (empire === 'Bandits' || empire === 'Vikings')) { o.helmet = 'none'; o.hair = 0x5a3018; }
  if (kind === 'sword' && empire !== 'Bandits') o.wide = 0.98;
  if (kind === 'spear') { o.weapon = empire === 'Egypt' ? 'trident' : 'spear'; if (empire === 'Bandits') { o.helmet = 'cone'; o.helmetColor = 0x8d8a80; } if (empire === 'Gauls') { o.helmet = 'horned'; o.helmetColor = 0xb8903a; } }
  if (kind === 'bow') { o.weapon = 'bow'; o.shield = 'none'; o.armor = empire === 'Bandits' ? 'leather' : 'robe'; o.helmet = empire === 'Bandits' ? 'hood' : empire === 'Egypt' ? 'none' : b.helmet; o.beard = -1; o.wide = 0.94; if (dark) o.helmet = 'hood'; if (dark) o.helmetColor = 0x3a1418; }
  if (kind === 'shield') { o.shield = 'tower'; o.wide = 1.06; if (b.armor === 'none') { o.armor = 'scales'; o.armorColor = b.trim!; } if (empire === 'Bandits') { o.shieldColor = 0x6a4a2a; o.helmet = 'cone'; } }
  if (kind === 'brute') { o.wide = 1.34; o.weapon = dark ? 'bigaxe' : empire === 'Bandits' ? 'club' : empire === 'Egypt' || empire === 'Carthage' ? 'hammer' : 'bigaxe'; o.weaponColor = o.weapon === 'club' ? 0x6b4426 : 0xc9d0d8; o.shield = 'none'; o.beard = o.beard === -1 || o.beard === undefined ? 0x2a1a10 : o.beard; if (empire === 'Bandits') { o.helmet = 'wolf'; o.helmetColor = 0x5a4a3c; o.armor = 'fur'; o.armorColor = 0x5a4030; } }
  if (kind === 'horseman') { o.weapon = empire === 'Persia' || empire === 'Carthage' ? 'scimitar' : 'spatha'; o.shield = 'round'; o.capeKind = 'plain'; o.cape = b.tunic; }
  cache.set(key, (l = look(o)));
  return l;
}
export const foeHorse = (empire: string): HorseLook => ({ coat: empire === 'Dark' ? 0x1c181c : empire === 'Persia' ? 0xd8c8a8 : 0x4a2f1c, mane: empire === 'Dark' ? 0x401010 : 0x1a100a, cloth: BASE[empire]?.tunic ?? 0x444444, trim: BASE[empire]?.trim ?? 0xaaaaaa, armor: empire === 'Dark' ? 'dark' : empire === 'Persia' ? 'gold' : 'none', extra: empire === 'Dark' ? 'flame' : 'none' });
export const BEAST: Record<string, [number, number, boolean]> = { Carthage: [0x6a2a8a, 0xe0ac3c, false], Persia: [0x8a1f4a, 0xf0c040, false], Dark: [0x2a1a2a, 0xc9402a, true] };

export const LEGION = look({});
export const ARCHER = look({ armor: 'leather', armorColor: 0x7a4a26, helmet: 'legion', crest: -1, weapon: 'bow', shield: 'none', wide: 0.95 });
export const RIDER = look({ sign: 'eagle', armor: 'chain', shield: 'round', capeKind: 'plain', weapon: 'spatha', crest: 0xf4f0e6 });
export const OUR_HORSE: HorseLook = { coat: 0x7a4a2a, mane: 0x1e120a, cloth: 0xa8231c, trim: 0xe0ac3c, armor: 'saddle', extra: 'none' };
export const kingLook = (age: number): Look => look({ armor: 'robe', tunic: 0x7a1530, trim: 0xf2c14a, helmet: 'crown', capeKind: 'fur', cape: 0x8a1020, weapon: 'spatha', shield: 'none', hair: [0x6a4a2a, 0x9a8a7a, 0xe8e8e8][age]!, beard: [0x6a4a2a, 0x9a8a7a, 0xf4f4f4][age]! });

export const BOSS_LOOK: Record<string, Look> = {
  grix: look({ tunic: 0x6a2f20, trim: 0xd9a441, armor: 'fur', armorColor: 0x4a3424, helmet: 'wolf', helmetColor: 0x6a625a, beard: 0x1a100a, weapon: 'bigaxe', shield: 'none', capeKind: 'rags', cape: 0x3a2a20, wide: 1.18 }),
  grix2: look({ tunic: 0x7a1f18, trim: 0xe0ac3c, armor: 'plate', armorColor: 0x5a4a40, helmet: 'wolf', helmetColor: 0x3a3230, beard: 0x1a100a, weapon: 'bigaxe', weaponColor: 0xe0c070, shield: 'none', capeKind: 'rags', cape: 0x5a1a14, wide: 1.22 }),
  vercan: look({ tunic: 0x2f6a5a, trim: 0xe0b040, armor: 'fur', armorColor: 0x8a5a30, helmet: 'horned', helmetColor: 0xd8a83a, hair: 0xb8662a, beard: 0xc06a28, weapon: 'bigaxe', shield: 'none', capeKind: 'plain', cape: 0x2f6a5a, wide: 1.2 }),
  hanno: look({ sign: 'rose', tunic: 0x6a2a8a, trim: 0xf0c040, armor: 'scales', armorColor: 0xe0b040, helmet: 'cone', helmetColor: 0xf0c040, skin: 0xb07a4a, beard: 0x18100c, weapon: 'spear', shield: 'round', shieldColor: 0x6a2a8a, capeKind: 'plain', cape: 0x6a2a8a }),
  khefru: look({ tunic: 0xf4ecd8, trim: 0xf0c040, armor: 'scales', armorColor: 0xf0c040, helmet: 'nemes', helmetColor: 0x1f4fb0, skin: 0x9a6238, weapon: 'staff', weaponColor: 0x50e0ff, shield: 'none', capeKind: 'plain', cape: 0x2f8f9a }),
  rider: look({ sign: 'claws', tunic: 0x18141a, trim: 0xc9402a, armor: 'plate', armorColor: 0x26222c, helmet: 'corinth', helmetColor: 0x2a2630, crest: 0xb02018, skin: 0x5a4a50, weapon: 'spatha', weaponColor: 0x9a8aa8, shield: 'spiked', shieldColor: 0x1a141c, capeKind: 'rags', cape: 0x5a0c10 }),
  leonax: look({ sign: 'lambda', tunic: 0x1d3f8f, trim: 0xf0c040, armor: 'muscle', armorColor: 0xe0a83a, helmet: 'corinth', helmetColor: 0xe0a83a, crest: 0xd8302a, weapon: 'spear', shield: 'hoplon', shieldColor: 0xb02018, capeKind: 'plain', cape: 0xb02018, wide: 1.12 }),
  ragnar: look({ tunic: 0x3a5a7a, trim: 0xc0e0ff, armor: 'fur', armorColor: 0xd8e4f0, helmet: 'horned', helmetColor: 0x8fc8f0, hair: 0xe8f4ff, beard: 0xe8f4ff, skin: 0x9ac4e0, weapon: 'ice', weaponColor: 0x9fe0ff, shield: 'none', capeKind: 'fur', cape: 0x4a7aa8, wide: 1.25 }),
  daraxes: look({ sign: 'waves', tunic: 0x8a1f58, trim: 0xf0c040, armor: 'scales', armorColor: 0xf0c040, helmet: 'turban', helmetColor: 0xf4ecd8, crest: 0xffffff, skin: 0xb8804e, beard: 0x140e0a, weapon: 'scimitar', shield: 'sun', shieldColor: 0x8a1f58, capeKind: 'plain', cape: 0x8a1f58 }),
  malachar: look({ tunic: 0x1c121e, trim: 0xff5a2a, armor: 'plate', armorColor: 0x2c2634, helmet: 'dragon', helmetColor: 0x3a3040, crest: 0xff5a2a, skin: 0x6a5a68, weapon: 'flame', shield: 'none', capeKind: 'rags', cape: 0x7a1014, wide: 1.2 }),
};
export const BOSS_HORSE: Record<string, HorseLook> = {
  rider: { coat: 0x141216, mane: 0x2a0c0c, cloth: 0x2a1018, trim: 0xc9402a, armor: 'dark', extra: 'flame' },
  daraxes: { coat: 0xf2ece0, mane: 0xd8b040, cloth: 0x6a1a48, trim: 0xf0c040, armor: 'gold', extra: 'none' },
};
/** The castle of an empire that does not follow from its land. */
export const FLAG: Partial<Record<string, number>> = { Carthage: 0x6a2a8a };
export const CASTLE: Partial<Record<string, Style>> = { Gauls: 'stone' };
