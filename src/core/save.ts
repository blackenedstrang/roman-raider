import type { ArmyStats } from '../sim/types';
import { baseArmy } from '../sim/gear';

export interface Save {
  v: 1; gold: number; stars: Record<string, number>; owned: string[]; worn: Record<string, string>; army: ArmyStats;
  best: { normal: number; hard: number }; hard: boolean; sound: number; music: number; sens: number; shake: boolean; seen: string[]; king: boolean; kills: number; castles: number;
}
export const freshSave = (): Save => ({ v: 1, gold: 0, stars: {}, owned: [], worn: {}, army: baseArmy(), best: { normal: 0, hard: 0 }, hard: false, sound: 0.9, music: 0.55, sens: 1, shake: true, seen: [], king: false, kills: 0, castles: 0 });
export const SAVE_KEY = 'roman-raider';
/** The largest army that a save can hold. The barracks stop before that. */
export const ARMY_MOST: ArmyStats = { legion: 24, archers: 10, riders: 8, level: 6 };

const num = (v: unknown, d: number, lo = 0, hi = 1e9): number => (typeof v === 'number' && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d);
const texts = (v: unknown): string[] => (Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === 'string'))] : []);
const map = <T>(v: unknown, ok: (x: unknown) => x is T): Record<string, T> => (v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter((e): e is [string, T] => ok(e[1]))) : {});

/** Reads a stored text. Wrong or missing parts get their first value, and parts of a newer version stay. */
export function parseSave(text: string | null): Save {
  const f = freshSave();
  let r: Record<string, unknown>;
  try { const q: unknown = JSON.parse(text ?? ''); if (!q || typeof q !== 'object' || Array.isArray(q)) return f; r = q as Record<string, unknown>; } catch { return f; }
  const a = (r.army ?? {}) as Record<string, unknown>, b = (r.best ?? {}) as Record<string, unknown>;
  return {
    ...r, v: 1, gold: Math.floor(num(r.gold, 0)), stars: map(r.stars, (x): x is number => typeof x === 'number'), owned: texts(r.owned), worn: map(r.worn, (x): x is string => typeof x === 'string'),
    army: { legion: num(a.legion, f.army.legion, 0, ARMY_MOST.legion), archers: num(a.archers, f.army.archers, 0, ARMY_MOST.archers), riders: num(a.riders, f.army.riders, 0, ARMY_MOST.riders), level: num(a.level, 1, 1, ARMY_MOST.level) },
    best: { normal: num(b.normal, 0), hard: num(b.hard, 0) }, hard: r.hard === true, sound: num(r.sound, f.sound, 0, 1), music: num(r.music, f.music, 0, 1), sens: num(r.sens, 1, 0.3, 2.5), shake: r.shake !== false,
    seen: texts(r.seen), king: r.king === true, kills: num(r.kills, 0), castles: num(r.castles, 0),
  };
}
type Store = Pick<Storage, 'getItem' | 'setItem'>;
/** The storage of the browser, or null if it does not permit one. */
export const deviceStore = (): Store | null => { try { return localStorage; } catch { return null; } };
export function loadSave(store = deviceStore()): Save { try { return parseSave(store?.getItem(SAVE_KEY) ?? null); } catch { return freshSave(); } }
export function storeSave(s: Save, store = deviceStore()): void { try { store?.setItem(SAVE_KEY, JSON.stringify(s)); } catch { /* A private window can refuse this. The game goes on without it. */ } }
