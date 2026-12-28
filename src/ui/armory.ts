import type { Save } from '../core/save';
import { heroStats, ITEMS, SLOTS, TRAINING, trainPrice, trainStep, wornItem, type Item, type Slot, type Troop } from '../sim/gear';
import { missionById } from '../sim/missions';
import type { HeroStats } from '../sim/types';
import type { Showroom } from '../view/showroom';
import { dressOf } from '../view/wardrobe';
import { h } from './dom';
import { icon, type Icon } from './icons';

const NAMES: Record<Slot | 'army', [string, Icon]> = { weapon: ['Weapons', 'sword'], helmet: ['Helmets', 'helmet'], armor: ['Armor', 'armor'], shield: ['Shields', 'shield'], cape: ['Capes', 'cape'], horse: ['Horses', 'horse'], barding: ['Horse armor', 'saddle'], color: ['Colors', 'paint'], army: ['Army', 'follow'] };
const POWER = { fire: 'Burns enemies', ice: 'Makes enemies slow', lightning: 'Jumps to more enemies' };
const TROOP: Record<Troop, Icon> = { legion: 'shield', archers: 'bow', riders: 'horse', level: 'star' };

/** True when the shop sells this thing already. */
export const sold = (i: Item, s: Save): boolean => !i.need || (i.need === 'king' ? s.king : (s.stars[i.need] ?? 0) > 0);
/** Things that a victory brought into the shop and that the player has not looked at. */
export const fresh = (s: Save): Item[] => ITEMS.filter((i) => i.need && sold(i, s) && !s.seen.includes(i.id) && !s.owned.includes(i.id));

export function armoryPage(s: Save, room: Showroom, o: { back: () => void; keep: () => void; sound: (k: string) => void; first?: Slot }): HTMLElement {
  let tab: Slot | 'army' = o.first ?? 'weapon', pick: Item = wornItem(tab as Slot, s.worn, s.owned);
  const gold = h('div.gold'), tabs = h('div.tabs', { role: 'tablist' }), list = h('div.wares'), about = h('div.about'), bars = h('div.power');
  const now = () => heroStats(s.worn, s.owned);
  const tried = (): HeroStats => heroStats({ ...s.worn, [pick.slot]: pick.id }, [...s.owned, pick.id]);

  function draw(): void {
    gold.replaceChildren(icon('coin'), String(s.gold));
    const news = fresh(s);
    tabs.replaceChildren(...([...SLOTS, 'army'] as const).map((k) => h(`button.tab${news.some((i) => i.slot === k) ? '.new' : ''}`, { type: 'button', role: 'tab', 'aria-selected': String(k === tab), 'aria-label': NAMES[k][0], onclick: () => open(k) }, icon(NAMES[k][1]))));
    if (tab === 'army') army(); else wares();
  }
  function open(k: Slot | 'army'): void {
    tab = k; o.sound('click');
    if (k !== 'army') { pick = wornItem(k, s.worn, s.owned); s.seen.push(...fresh(s).filter((i) => i.slot === k).map((i) => i.id)); o.keep(); }
    room.focus(k); room.dress(dressOf(s.worn, s.owned)); draw(); list.scrollTop = 0;
  }
  function wares(): void {
    const slot = tab as Slot, worn = wornItem(slot, s.worn, s.owned), top = list.scrollTop;
    list.className = 'wares';
    list.replaceChildren(...ITEMS.filter((i) => i.slot === slot && (i.need !== 'king' || s.king)).map((i) => {
      const own = has(i), can = sold(i, s);
      return h(`button.ware${i === pick ? '.on' : ''}${can ? '' : '.shut'}`, { type: 'button', 'aria-label': i.name, 'aria-pressed': String(i === pick), onclick: () => { pick = i; o.sound('click'); room.dress(dressOf(s.worn, s.owned, i)); draw(); } },
        h('img', { src: room.picture(i), alt: '', draggable: false }), h('span', null, i.name),
        i === worn ? h('em.worn', null, 'Worn') : own ? h('em', null, 'Yours') : can ? h(`em.price${i.price > s.gold ? '.poor' : ''}`, null, icon('coin'), String(i.price)) : h('em', null, icon('lock')));
    }));
    list.scrollTop = top;
    const own = has(pick), can = sold(pick, s), a = now(), b = tried();
    const act = pick === worn ? h('button.btn2', { type: 'button', disabled: true }, 'You wear it') : own ? h('button.go', { type: 'button', onclick: wear }, 'Wear it')
      : !can ? h('p.need', null, `Win “${missionById(pick.need!).name}” first.`)
      : h('button.go', { type: 'button', disabled: s.gold < pick.price, onclick: buy }, s.gold < pick.price ? `You need ${pick.price - s.gold} more gold` : `Buy for ${pick.price}`);
    about.replaceChildren(h('div', null, h('h3', null, pick.name), h('p', null, pick.power ? POWER[pick.power] : effect(pick))), act);
    power(a, b);
  }
  const has = (i: Item) => s.owned.includes(i.id) || (i.price === 0 && sold(i, s));
  function effect(i: Item): string {
    const t = [i.dmg ? `Strength ${i.dmg}` : '', i.hp ? `Life +${i.hp}` : '', i.guard ? `Block ${i.guard}` : '', i.fury ? `Fury fills ${Math.round(i.fury * 100)}% faster` : '', i.speed ? `Speed ${i.speed}` : '', i.trample ? `Ride over enemies: +${i.trample}` : ''].filter(Boolean);
    return t.join(' · ') || (i.slot === 'color' ? 'For your crest, tunic, and shield' : 'Good and simple');
  }
  function power(a: HeroStats, b: HeroStats): void {
    const row = (i: Icon, name: string, x: number, y: number, max: number) => h('div', { title: name, 'aria-label': `${name} ${Math.round(y * 10) / 10}` }, icon(i), h('div.meter', null, h(`i${y > x ? '.up' : y < x ? '.down' : ''}`, { style: `width:${Math.min(100, (Math.max(x, y) / max) * 100)}%` }), h('b', { style: `width:${Math.min(100, (Math.min(x, y) / max) * 100)}%` })));
    bars.replaceChildren(row('heart', 'Life', a.maxHp, b.maxHp, 290), row('sword', 'Strength', a.dmg, b.dmg, 46), row('shield', 'Block', a.guard, b.guard, 160), row('horse', 'Speed', a.horseSpeed - 9, b.horseSpeed - 9, 8), row('fury', 'Fury', a.furyGain, b.furyGain, 1.9));
  }
  function wear(): void { s.worn[pick.slot] = pick.id; o.keep(); o.sound('equip'); room.dress(dressOf(s.worn, s.owned)); room.cheer(pick.slot); draw(); }
  function buy(): void { if (s.gold < pick.price || has(pick) || !sold(pick, s)) return; s.gold -= pick.price; s.owned.push(pick.id); o.sound('buy'); wear(); }
  function army(): void {
    list.className = 'wares troops';
    list.replaceChildren(...(Object.keys(TRAINING) as Troop[]).map((k) => {
      const t = TRAINING[k], price = trainPrice(s.army, k), step = trainStep(s.army, k);
      return h('div.troop', null, icon(TROOP[k]), h('div', null, h('h3', null, `${t.name}: ${s.army[k]}`), h('p', null, t.text), h('div.pips', { 'aria-hidden': 'true' }, ...t.prices.map((_, i) => h(i < step ? 'i.on' : 'i')))),
        price === null ? h('button.btn2', { type: 'button', disabled: true }, 'Full') : h('button.btn2', { type: 'button', disabled: s.gold < price, 'aria-label': `${t.name} for ${price} gold`, onclick: () => { if (s.gold < price) return; s.gold -= price; s.army[k] += t.add; o.keep(); o.sound('horn'); room.cheer('cape'); draw(); } }, icon('coin'), String(price)));
    }));
    about.replaceChildren(h('div', null, h('h3', null, `${s.army.legion + s.army.archers + s.army.riders} soldiers follow you`), h('p', null, 'New soldiers join you in the next battle.')));
    power(now(), now());
  }

  // A finger on the left side turns the hero.
  const stage = h('div.fitting');
  let held = -1, x = 0;
  stage.addEventListener('pointerdown', (e) => { held = e.pointerId; x = e.clientX; try { stage.setPointerCapture(e.pointerId); } catch { /* The finger is gone already. */ } });
  stage.addEventListener('pointermove', (e) => { if (e.pointerId !== held) return; room.turn((e.clientX - x) * 0.011); x = e.clientX; });
  for (const n of ['pointerup', 'pointercancel'] as const) stage.addEventListener(n, () => { held = -1; });
  const page = h('div.page.armory', null, stage, h('div.shop', null, h('div.head', null, h('button.btn2.quiet', { type: 'button', onclick: o.back }, 'Back'), h('h2', null, 'Armory'), gold), tabs, list, about, bars));
  open(tab);
  return page;
}
