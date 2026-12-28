import type { ArmyStats, HeroStats } from './types';
export const baseStats = (): HeroStats => ({ maxHp: 100, dmg: 16, guard: 60, horseSpeed: 13, furyGain: 1, pilumDmg: 38, pilums: 4 });
export const baseArmy = (): ArmyStats => ({ legion: 8, archers: 2, riders: 0, level: 1 });
