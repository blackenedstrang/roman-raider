import type { BossDef, Kind } from './types';

export const RUN = 6.4;
export const HORSE_ACC = 13;
export const TRAMPLE_SPEED = 8;
export const WALL_H = 5.5;
export const GATE_HW = 4;
export const FURY_TIME = 8;
export const JUMP = 7.2;
export const GRAVITY = 18;
export const LIVES = 3;

interface Base { hp: number; dmg: number; speed: number; reach: number; r: number; wind: number; cool: number; gold: number }
export const UNITS: Record<Kind, Base> = {
  hero: { hp: 100, dmg: 16, speed: RUN, reach: 2.7, r: 0.5, wind: 0.12, cool: 0, gold: 0 },
  king: { hp: 420, dmg: 14, speed: 3, reach: 2.3, r: 0.55, wind: 0.4, cool: 1.6, gold: 0 },
  eagle: { hp: 500, dmg: 0, speed: 0, reach: 0, r: 0.9, wind: 1, cool: 9, gold: 0 },
  legion: { hp: 70, dmg: 9, speed: 5.6, reach: 2, r: 0.45, wind: 0.32, cool: 1.1, gold: 0 },
  archer: { hp: 45, dmg: 9, speed: 5.4, reach: 24, r: 0.45, wind: 0.7, cool: 1.9, gold: 0 },
  rider: { hp: 95, dmg: 14, speed: 9.5, reach: 2.8, r: 0.85, wind: 0.25, cool: 1.2, gold: 0 },
  sword: { hp: 56, dmg: 9, speed: 4.6, reach: 2, r: 0.45, wind: 0.5, cool: 1.5, gold: 4 },
  spear: { hp: 60, dmg: 11, speed: 4.2, reach: 3, r: 0.45, wind: 0.6, cool: 1.8, gold: 5 },
  bow: { hp: 38, dmg: 9, speed: 4, reach: 25, r: 0.45, wind: 0.9, cool: 2.6, gold: 5 },
  shield: { hp: 84, dmg: 10, speed: 3.9, reach: 2.1, r: 0.5, wind: 0.5, cool: 1.8, gold: 7 },
  brute: { hp: 250, dmg: 26, speed: 3.4, reach: 3, r: 0.75, wind: 0.95, cool: 2.4, gold: 16 },
  horseman: { hp: 110, dmg: 15, speed: 9, reach: 2.8, r: 0.85, wind: 0.3, cool: 2.2, gold: 10 },
  elephant: { hp: 700, dmg: 28, speed: 3.6, reach: 4.2, r: 2.1, wind: 1, cool: 2.8, gold: 45 },
  siege: { hp: 260, dmg: 40, speed: 1.7, reach: 60, r: 1.7, wind: 1.1, cool: 6, gold: 30 },
  boss: { hp: 700, dmg: 22, speed: 4, reach: 3.2, r: 0.9, wind: 0.6, cool: 1.8, gold: 160 },
};

const man = 'man' as const;
export const BOSSES: Record<string, BossDef> = {
  grix: { id: 'grix', name: 'Grix the Bandit Chief', hp: 1100, dmg: 17, speed: 4, scale: 1.45, body: man, moves: ['slam', 'spin'], guards: ['sword'] },
  vercan: { id: 'vercan', name: 'Vercan the Gaul', hp: 1500, dmg: 19, speed: 4.4, scale: 1.45, body: man, moves: ['leap', 'slam', 'spin'], guards: ['sword'] },
  grix2: { id: 'grix2', name: 'Grix the Angry', hp: 1500, dmg: 20, speed: 4.5, scale: 1.55, body: man, moves: ['slam', 'spin', 'charge'], guards: ['sword', 'bow'] },
  hanno: { id: 'hanno', name: 'Hanno and his war elephant', hp: 2500, dmg: 23, speed: 3.9, scale: 1.25, body: 'elephant', moves: ['slam', 'charge', 'spin'], guards: ['spear'] },
  khefru: { id: 'khefru', name: 'Pharaoh Khefru', hp: 2400, dmg: 22, speed: 3.6, scale: 1.45, body: man, moves: ['volley', 'fire', 'summon', 'slam'], guards: ['spear', 'sword'] },
  rider: { id: 'rider', name: 'The Black Rider', hp: 2600, dmg: 25, speed: 7, scale: 1.25, body: 'rider', moves: ['charge', 'slam', 'charge'], guards: ['horseman'] },
  leonax: { id: 'leonax', name: 'Leonax of Sparta', hp: 3100, dmg: 26, speed: 4.8, scale: 1.45, body: man, moves: ['leap', 'charge', 'spin'], guards: ['shield'] },
  ragnar: { id: 'ragnar', name: 'Ragnar the Ice Giant', hp: 3700, dmg: 28, speed: 4.2, scale: 1.8, body: man, moves: ['slam', 'leap', 'spin', 'volley'], guards: ['brute'] },
  daraxes: { id: 'daraxes', name: 'Shah Daraxes', hp: 3700, dmg: 28, speed: 7.5, scale: 1.3, body: 'rider', moves: ['charge', 'volley', 'slam', 'summon'], guards: ['horseman'] },
  malachar: { id: 'malachar', name: 'Malachar the Dark Emperor', hp: 5600, dmg: 31, speed: 4.6, scale: 1.75, body: man, moves: ['slam', 'fire', 'leap', 'spin', 'volley', 'summon'], guards: ['shield', 'sword'] },
};
