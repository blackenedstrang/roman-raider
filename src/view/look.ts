/** How a person looks. The items of the shop and all soldiers are made of these words. */
export interface Look {
  skin: number;
  tunic: number;
  /** The second color, for the crest, the belt strips, and the cape edge. */
  trim: number;
  armor: 'none' | 'bands' | 'scales' | 'muscle' | 'chain' | 'leather' | 'fur' | 'robe' | 'plate';
  armorColor: number;
  helmet: 'none' | 'legion' | 'centurion' | 'corinth' | 'gladiator' | 'horned' | 'winged' | 'crown' | 'laurel' | 'wolf' | 'lion' | 'nemes' | 'turban' | 'cone' | 'hood' | 'skull' | 'dragon' | 'sun';
  helmetColor: number;
  crest: number;
  hair: number;
  beard: number;
  cape: number;
  capeKind: 'none' | 'plain' | 'fur' | 'eagle' | 'wings' | 'rags';
  weapon: 'none' | 'gladius' | 'spatha' | 'axe' | 'spear' | 'club' | 'hammer' | 'khopesh' | 'scimitar' | 'bow' | 'trident' | 'flame' | 'ice' | 'lightning' | 'bigaxe' | 'staff';
  weaponColor: number;
  shield: 'none' | 'scutum' | 'round' | 'hoplon' | 'tower' | 'lion' | 'spiked' | 'sun' | 'wood';
  shieldColor: number;
  /** The sign on the shield. Without it, the shield has the sign of its kind. */
  sign?: 'legion' | 'lambda' | 'rose' | 'eagle' | 'spiral' | 'claws' | 'waves';
  wide: number;
}
export const LOOK: Look = {
  skin: 0xe0a878, tunic: 0xa8231c, trim: 0xd9a441, armor: 'bands', armorColor: 0xb9c0c8, helmet: 'legion', helmetColor: 0xc9ced4, crest: 0xc4261d,
  hair: 0x3a2416, beard: -1, cape: 0xa8231c, capeKind: 'none', weapon: 'gladius', weaponColor: 0xdfe6ec, shield: 'scutum', shieldColor: 0xb0241b, wide: 1,
};
export const look = (o: Partial<Look>): Look => ({ ...LOOK, ...o });
export const lookKey = (l: Look): string => Object.values(l).join('|');
