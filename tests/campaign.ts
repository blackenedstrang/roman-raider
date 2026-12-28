import { baseArmy, heroStats, itemById, ITEMS, SLOTS, TRAINING, trainPrice, wornItem, type Troop } from '../src/sim/gear';
import { MISSIONS, rewardOf } from '../src/sim/missions';
import { Robot } from '../src/sim/robot';
import type { ArmyStats, Mission } from '../src/sim/types';
import { World } from '../src/sim/world';

export interface Purse { gold: number; owned: string[]; worn: Record<string, string>; army: ArmyStats; won: string[] }
export const newPurse = (): Purse => ({ gold: 0, owned: [], worn: {}, army: baseArmy(), won: [] });

/** Buys like a player: always the cheapest thing that helps, first for the hero and then for the army. */
export function shop(p: Purse): void {
  for (;;) {
    const offers: { price: number; buy: () => void }[] = [];
    for (const s of SLOTS) {
      if (s === 'color' || s === 'cape') continue;
      const now = wornItem(s, p.worn, p.owned), value = (i: typeof now) => (i.dmg ?? 0) * 2 + (i.hp ?? 0) + (i.guard ?? 0) + (i.speed ?? 0) * 3 + (i.trample ?? 0);
      for (const i of ITEMS) if (i.slot === s && value(i) > value(now) && !p.owned.includes(i.id) && (!i.need || p.won.includes(i.need))) offers.push({ price: i.price, buy: () => { p.owned.push(i.id); p.worn[s] = i.id; } });
    }
    for (const k of Object.keys(TRAINING) as Troop[]) { const price = trainPrice(p.army, k); if (price !== null) offers.push({ price: price * 1.2, buy: () => { p.army[k] += TRAINING[k].add; } }); }
    const o = offers.filter((q) => q.price <= p.gold).sort((a, b) => a.price - b.price)[0];
    if (!o) return;
    p.gold -= o.price; o.buy();
  }
}
export function fight(m: Mission, p: Purse, seed: number, hard = false): World {
  const w = new World(m, { hero: heroStats(p.worn, p.owned), army: { ...p.army }, seed, hard }), r = new Robot();
  while (w.phase === 'play' && w.t < 900) { w.step(1 / 60, r.think(w, 1 / 60)); w.events.length = 0; }
  return w;
}
/** Plays the whole campaign. After a lost battle the player keeps half of the gold, shops, and tries again. */
export function campaign(seed: number, tries = 5, hard = false): { p: Purse; log: string[]; done: boolean } {
  const p = newPurse(), log: string[] = [];
  for (const m of MISSIONS) {
    let won = false;
    for (let n = 0; n < tries && !won; n++) {
      shop(p);
      const gear = `${itemById(p.worn.weapon)?.id ?? 'gladius'} hp${heroStats(p.worn, p.owned).maxHp} army${p.army.legion}/${p.army.archers}/${p.army.riders} L${p.army.level}`;
      const w = fight(m, p, seed * 100 + n, hard);
      won = w.phase === 'won';
      const gain = won ? w.gold + rewardOf(m, false) : Math.floor(w.gold / 2);
      p.gold += gain;
      log.push(`${m.id} ${w.phase} ${w.t.toFixed(0)}s lives ${w.lives} kills ${w.kills} +${gain} | ${gear}${won ? '' : ` | ${w.goal().text} boss ${w.boss ? Math.round(w.boss.hp) : '-'} hero ${w.hero.x.toFixed(0)},${w.hero.z.toFixed(0)} broken ${w.broken} wave ${w.wave} king ${w.king ? Math.round(w.king.hp) : '-'} foes ${w.units.filter((u) => u.side === 1).map((u) => `${u.kind}@${u.x.toFixed(0)},${u.z.toFixed(0)}`).slice(0, 5)}`}`);
    }
    if (!won) return { p, log, done: false };
    p.won.push(m.id);
  }
  return { p, log, done: true };
}
