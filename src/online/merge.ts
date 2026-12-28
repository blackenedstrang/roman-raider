/**
 * The progress as the server stores it, and the rule that brings two copies of it together.
 * The game and the server share this file, so both always come to the same result.
 */
import { ARMY_MOST, type Save } from '../core/save';
import { baseArmy } from '../sim/gear';
import type { ArmyStats } from '../sim/types';
import { isDevice } from './code';

/** The save without the sound, the camera speed, and the shaking: an iPad and a PC need different values, so each device keeps its own. */
export interface CloudSave {
  stars: Record<string, number>; best: Save['best']; king: boolean; seen: string[]; owned: string[]; army: ArmyStats;
  gold: number; worn: Record<string, string>; hard: boolean;
  /** Beaten enemies and taken castles. Each device counts alone under its own random text, and the sum is the total. */
  counts: Record<string, [number, number]>;
  /**
   * How many times the player deleted the progress. A copy with a higher number wins as a whole,
   * so an old copy on another device or on the server cannot bring deleted progress back.
   */
  gen: number;
  /** When the progress changed the last time, in milliseconds. Gold, clothes, and difficulty come from the newer side. 0 is "never". */
  at: number;
}

/** No reign comes near this. The robot of the tests stays below 50 waves. */
export const WAVES_MOST = 200;
/** Nobody has so many devices. A browser that forgets everything looks like a new one, so there is some room. */
export const DEVICES_MOST = 40;
const COUNT_MOST = 1e7;
const LIST_MOST = 200;

// ---------- one form for each copy ----------
/** An id of a battle, a thing, or a scene. A newer version can bring ids that this one does not know, so only the form counts here. */
const ID = /^[a-z][a-z0-9:-]{0,23}$/;
const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const whole = (v: unknown, lo: number, hi: number): number => (typeof v === 'number' && Number.isFinite(v) ? Math.min(hi, Math.max(lo, Math.floor(v))) : lo);
const order = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);
const ids = (v: unknown): string[] => (Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === 'string' && ID.test(x)))].sort(order).slice(0, LIST_MOST) : []);
const table = <T>(v: unknown, read: (x: unknown, k: string) => T | null): Record<string, T> =>
  Object.fromEntries((isObject(v) ? Object.entries(v) : []).map(([k, x]): [string, T | null] => [k, read(x, k)]).filter((e): e is [string, T] => e[1] !== null).sort((a, b) => order(a[0], b[0])).slice(0, LIST_MOST));
function counted(v: unknown): CloudSave['counts'] {
  const all = table(v, (x, k): [number, number] | null => (isDevice(k) && Array.isArray(x) ? [whole(x[0], 0, COUNT_MOST), whole(x[1], 0, COUNT_MOST)] : null));
  // The largest counts stay, on each side the same ones.
  const top = Object.entries(all).filter(([, [k, c]]) => k > 0 || c > 0).sort((a, b) => b[1][0] - a[1][0] || b[1][1] - a[1][1] || order(a[0], b[0])).slice(0, DEVICES_MOST);
  return Object.fromEntries(top.sort((a, b) => order(a[0], b[0])));
}

/** Takes only the known fields, always in the same order, so two equal copies give the same text. Wrong values get their first value. */
export function toCloud(v: Record<keyof CloudSave, unknown>): CloudSave {
  const b = isObject(v.best) ? v.best : {}, a = isObject(v.army) ? v.army : {}, first = baseArmy();
  const troop = (k: keyof ArmyStats) => whole(a[k], first[k], ARMY_MOST[k]);
  return {
    stars: table(v.stars, (x, k) => (ID.test(k) && typeof x === 'number' && x > 0 ? whole(x, 1, 3) : null)),
    best: { normal: whole(b.normal, 0, WAVES_MOST), hard: whole(b.hard, 0, WAVES_MOST) }, king: v.king === true, seen: ids(v.seen), owned: ids(v.owned),
    army: { legion: troop('legion'), archers: troop('archers'), riders: troop('riders'), level: troop('level') },
    gold: whole(v.gold, 0, 1e9), worn: table(v.worn, (x, k) => (ID.test(k) && typeof x === 'string' && ID.test(x) ? x : null)), hard: v.hard === true,
    counts: counted(v.counts), gen: whole(v.gen, 0, 1e6), at: whole(v.at, 0, 1e14),
  };
}
/** The copy of a save on one device. `base` is the last known copy: it brings the counts of the other devices, and the two numbers. */
export const cloudOf = (s: Save, device: string, base: Pick<CloudSave, 'counts' | 'gen' | 'at'>): CloudSave =>
  toCloud({ ...s, counts: { ...base.counts, [device]: [s.kills, s.castles] }, gen: base.gen, at: base.at });

/** Reads a copy from the own storage or database. An older version possibly wrote it, so a missing field gets its first value. */
export const readCloud = (v: unknown): CloudSave | null => (isObject(v) ? toCloud(v as Record<keyof CloudSave, unknown>) : null);
/**
 * Checks a copy that came over the network. It must be exactly in the form of `toCloud`: one wrong field refuses the whole copy.
 * The old versions send their form for ever, so a field that comes later must be allowed to miss here.
 */
export function checkCloud(v: unknown): CloudSave | null {
  const good = readCloud(v);
  return good && (Object.keys(good) as (keyof CloudSave)[]).every((k) => JSON.stringify(good[k]) === JSON.stringify((v as CloudSave)[k])) ? good : null;
}

export const sameCloud = (a: CloudSave, b: CloudSave): boolean => JSON.stringify(a) === JSON.stringify(b);
/** True if a player would miss this progress. */
export const hasProgress = (s: CloudSave): boolean => s.king || s.best.normal > 0 || s.best.hard > 0 || s.owned.length > 0 || Object.keys(s.stars).length > 0;

// ---------- two copies ----------
const highest = (a: Record<string, number>, b: Record<string, number>): Record<string, number> =>
  Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map((k) => [k, Math.max(a[k] ?? 0, b[k] ?? 0)]));

export function merge(a: CloudSave, b: CloudSave): CloudSave {
  if (a.gen !== b.gen) return toCloud(a.gen > b.gen ? a : b);
  // Two changes in the same millisecond still need one answer for both sides.
  const newer = b.at > a.at || (b.at === a.at && JSON.stringify(b) > JSON.stringify(a)) ? b : a;
  const counts: CloudSave['counts'] = { ...a.counts };
  for (const [k, [kills, castles]] of Object.entries(b.counts)) { const had = counts[k] ?? [0, 0]; counts[k] = [Math.max(had[0], kills), Math.max(had[1], castles)]; }
  return toCloud({
    ...newer, counts, king: a.king || b.king, seen: [...a.seen, ...b.seen], owned: [...a.owned, ...b.owned],
    stars: highest(a.stars, b.stars), best: highest(a.best, b.best), army: highest({ ...a.army }, { ...b.army }),
  });
}
/**
 * A device joins a player with a secret code. Both sides keep their best progress: how often this device deleted
 * its own progress before says nothing about the player that it joins. Gold, clothes, and difficulty come from the player.
 */
export const join = (player: CloudSave, device: CloudSave): CloudSave => merge(player, { ...device, gen: player.gen, at: -1 });

/** Beaten enemies and taken castles on all devices. */
export const totals = (s: CloudSave): { kills: number; castles: number } => Object.values(s.counts).reduce((t, [k, c]) => ({ kills: t.kills + k, castles: t.castles + c }), { kills: 0, castles: 0 });
