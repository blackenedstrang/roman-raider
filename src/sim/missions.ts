import type { Mission } from './types';

export const MISSIONS: Mission[] = [
  {
    id: 'bandits', type: 'raid', name: 'The Bandit Fort', empire: 'Bandits', theme: 'forest', level: 1, gold: 120, boss: 'grix',
    words: 'Bandits stole our gold and hide behind a wooden wall. Take your horse and your men, break the gate, and bring my gold home!',
    rings: [{ hw: 24, z0: 0, z1: 52, gateHp: 480 }],
    groups: [
      { x: 0, z: -46, kinds: { sword: 4 } },
      { x: -14, z: -24, kinds: { sword: 3, bow: 1 } },
      { x: 13, z: -16, kinds: { sword: 2, spear: 2 } },
      { x: -9, z: 14, kinds: { sword: 4 } },
      { x: 11, z: 20, kinds: { spear: 2, bow: 2, sword: 1 } },
      { x: 0, z: 27, kinds: { brute: 1, sword: 3 } },
      { x: -14, z: 34, kinds: { sword: 3, spear: 2 } },
    ],
    wallBows: 2,
    barricades: [{ x: -9, z: -34, hw: 4 }, { x: 10, z: -32, hw: 4 }],
    chests: [{ x: 34, z: -28 }, { x: -36, z: 8 }, { x: 19, z: 44 }],
    pots: [{ x: 5, z: -17 }, { x: -12, z: -21 }, { x: -13, z: 16 }, { x: 14, z: 24 }],
    ram: false, waves: [],
  },
];
export const missionById = (id: string): Mission => {
  const m = MISSIONS.find((x) => x.id === id);
  if (!m) throw new Error(`No mission ${id}`);
  return m;
};
