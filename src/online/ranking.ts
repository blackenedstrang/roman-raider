/** The three lists of the best Romans, and which progress can be true. The game and the server share this file. */
import { itemById, SLOTS, type Item } from '../sim/gear';
import { isOpen, MISSIONS } from '../sim/missions';
import type { CloudSave } from './merge';

/** The battles of the campaign, and the longest reign in the endless battle on Normal and on Hard. */
export const LISTS = ['campaign', 'normal', 'hard'] as const;
export type List = (typeof LISTS)[number];
export const isList = (v: unknown): v is List => LISTS.some((l) => l === v);

/** Won battles count first, and then stars. One number holds both, so the database can sort it. All battles together have fewer than 100 stars. */
const BATTLE = 100;
export const battlesOf = (score: number): number => Math.floor(score / BATTLE);
export const starsOf = (score: number): number => score % BATTLE;
export function scoreOf(s: CloudSave, list: List): number {
  if (list !== 'campaign') return s.best[list];
  const stars = Object.values(s.stars);
  return stars.length * BATTLE + stars.reduce((a, b) => a + b, 0);
}

/** A browser game cannot stop all cheating. This only refuses what cannot happen. */
export function isPossible(s: CloudSave): boolean {
  const won = (id: string) => (s.stars[id] ?? 0) > 0;
  const sold = (i: Item) => !i.need || (i.need === 'king' ? s.king : won(i.need));
  return Object.keys(s.stars).every((id) => isOpen(id, s.stars))
    && (!s.king || won(MISSIONS.at(-1)!.id))
    && (s.king || (!s.best.normal && !s.best.hard))
    && s.owned.every((id) => { const i = itemById(id); return !!i && sold(i); })
    && Object.entries(s.worn).every(([slot, id]) => SLOTS.some((x) => x === slot) && itemById(id)?.slot === slot);
}
