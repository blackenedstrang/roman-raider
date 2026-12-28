import { clamp, dist } from '../sim/math';
import type { Ev, Order } from '../sim/types';
import type { World } from '../sim/world';
import type { Stage } from '../view/stage';
import type { Controls } from './controls';
import { h } from './dom';
import { icon, type Icon } from './icons';

const ORDERS: Record<Order, string> = { follow: 'Follow me!', charge: 'Charge!', wall: 'Shield wall!' };
const bar = (cls: string) => { const fill = h('i'), late = h('b'); return { el: h(`div.bar.${cls}`, null, late, fill), set: (v: number) => { const p = `scaleX(${clamp(v, 0, 1).toFixed(3)})`; fill.style.transform = p; late.style.transform = p; } }; };

/** Everything on the screen during a mission. */
export class Hud {
  readonly el: HTMLElement;
  private hp = bar('hp'); private guard = bar('guard'); private fury = bar('fury'); private boss = bar('boss'); private king = bar('king');
  private lives = h('div.lives'); private gold = h('span'); private goal = h('div.goal'); private big = h('div.big'); private note = h('div.note');
  private bossBox: HTMLElement; private bossName = h('span'); private kingBox: HTMLElement; private kingName = h('span'); private arrow = h('div.arrow', null, h('i')); private hurt = h('div.hurt'); private glow = h('div.furyglow');
  private stick = h('div.stick', null, h('i')); private army = h('b'); private men = h('span');
  private btn: Record<'attack' | 'shield' | 'dodge' | 'pilum' | 'fury' | 'use' | 'order', HTMLElement>;
  private pil = h('b'); private nums: { el: HTMLElement; t: number; x: number; y: number; z: number; vx: number }[] = [];
  private icons: Record<string, string> = {}; private seenLives = -1; private bigT = 0; private noteT = 0; private queue: [string, string][] = []; private shownGold = -1;
  private cross = h('div.cross');

  constructor(private c: Controls, onPause: () => void) {
    const b = (k: keyof Hud['btn'], i: Icon, key: string, ...kids: Node[]) => { const e = h(`div.btn.${k}`, { role: 'button', 'aria-label': k }, h('div.face', null, icon(i)), h('kbd', null, key), ...kids); this.icons[k] = i; c.bind(e, k); return e; };
    this.btn = { attack: b('attack', 'sword', 'Left click'), shield: b('shield', 'shield', 'Right click'), dodge: b('dodge', 'roll', 'Space'), pilum: b('pilum', 'pilum', 'F', this.pil), fury: b('fury', 'fury', 'R'), use: b('use', 'whistle', 'E'), order: b('order', 'follow', 'Q', this.army) };
    for (let i = 0; i < 18; i++) this.nums.push({ el: h('div.num'), t: 9, x: 0, y: 0, z: 0, vx: 0 });
    this.bossBox = h('div.bossbox', null, this.bossName, this.boss.el);
    this.kingBox = h('div.kingbox', null, this.kingName, this.king.el);
    this.el = h('div.hud', null, this.hurt, this.glow, ...this.nums.map((n) => n.el), this.cross, this.arrow,
      h('div.me', null, h('div.face', null, icon('eagle')), h('div.bars', null, this.hp.el, this.guard.el, this.fury.el, h('div.row', null, this.lives, this.men))),
      h('div.top', null, this.goal, this.kingBox, this.bossBox),
      h('div.right', null, h('div.gold', null, icon('coin'), this.gold), h('button.pause', { 'aria-label': 'Pause', onclick: onPause }, icon('pause'))),
      this.big, this.note, this.stick, h('div.pad', null, ...Object.values(this.btn)));
  }

  reset(): void { this.queue = []; this.bigT = this.noteT = 0; this.big.className = 'big'; this.note.className = 'note'; for (const n of this.nums) { n.t = 9; n.el.style.opacity = '0'; } this.shownGold = -1; this.seenLives = -1; }
  shout(text: string, cls = ''): void { this.big.textContent = text; this.big.className = 'big'; void this.big.offsetWidth; this.big.className = `big on ${cls}`; this.bigT = 2.1; }
  tell(touch: string, keys = touch): void { this.queue.push([touch, keys]); }
  get telling(): boolean { return this.noteT > 0 || this.queue.length > 0; }

  react(e: Ev, w: World): void {
    const num = (text: string, cls: string, y = e.y + 0.6) => { const n = this.nums.reduce((a, b) => (a.t > b.t ? a : b)); Object.assign(n, { t: 0, x: e.x, y, z: e.z, vx: (Math.random() - 0.5) * 1.6 }); n.el.textContent = text; n.el.className = `num ${cls}`; };
    switch (e.k) {
      case 'hit': if (e.s === 'n' && e.n >= 1) num(String(Math.round(e.n)), e.n > 45 ? 'crit' : ''); break;
      case 'hurt': num(`-${Math.round(e.n)}`, 'bad', 2.4); this.hurt.classList.remove('on'); void this.hurt.offsetWidth; this.hurt.classList.add('on'); break;
      case 'parry': num('Perfect block!', 'good', 2.6); break;
      case 'bread': num(`+${e.n}`, 'good', 2.4); break;
      case 'chest': this.shout('Treasure!', 'gold'); break;
      case 'gatebreak': this.shout(w.m.type === 'raid' ? 'The gate is open!' : 'The gate is broken!', w.m.type === 'raid' ? 'gold' : 'bad'); break;
      case 'bossin': this.shout(e.s, 'bad'); break;
      case 'bossdown': this.shout('Victory over the chief!', 'gold'); break;
      case 'wave': this.shout(w.m.type === 'endless' || e.n < w.m.waves.length ? `Wave ${e.n}` : 'Last wave!', 'bad'); break;
      case 'waveclear': this.shout('Wave beaten!', 'gold'); break;
      case 'fury': this.shout('Fury of Rome!', 'fire'); break;
      case 'order': this.shout(ORDERS[e.s as Order], 'small'); break;
      case 'down': this.shout(e.n > 0 ? 'Get up, soldier!' : 'You have fallen', 'bad'); break;
      case 'reinforce': if (w.t > 2) this.tell(`${e.n} new soldiers join you!`); break;
      case 'flag': this.shout('For Rome!', 'gold'); break;
      default: break;
    }
  }

  private swap(k: keyof Hud['btn'], i: Icon): void { if (this.icons[k] === i) return; this.icons[k] = i; this.btn[k].querySelector('svg')!.replaceWith(icon(i)); }

  update(w: World, s: Stage, dt: number): void {
    const p = w.hero;
    this.hp.set(p.hp / p.maxHp); this.guard.set(w.guard / w.stats.guard); this.guard.el.classList.toggle('broken', w.guardBroken > 0);
    this.fury.set(w.furyT > 0 ? w.furyT / 8 : w.furyMeter / 100); this.fury.el.classList.toggle('full', w.furyMeter >= 100 || w.furyT > 0);
    this.glow.classList.toggle('on', w.furyT > 0);
    if (this.seenLives !== w.lives) { this.seenLives = w.lives; this.lives.replaceChildren(...Array.from({ length: Math.max(0, w.lives) }, () => icon('heart'))); }
    if (this.shownGold !== w.gold) { this.shownGold = w.gold; this.gold.textContent = String(w.gold); this.gold.parentElement!.classList.remove('pop'); void this.gold.offsetWidth; this.gold.parentElement!.classList.add('pop'); }
    const men = w.allies().length; this.army.textContent = String(men); this.men.textContent = `${men} soldiers`;
    const g = w.goal(); if (this.goal.textContent !== g.text) this.goal.textContent = g.text;
    const b = w.boss && w.alive(w.boss) ? w.boss : null; this.bossBox.classList.toggle('on', !!b); if (b) { this.bossName.textContent = b.boss!.name; this.boss.set(b.hp / b.maxHp); }
    this.kingBox.classList.toggle('on', !!w.king); if (w.king) { const gate = w.gates[0]!, up = gate.hp > 0; this.kingName.textContent = up ? 'Gate' : w.m.type === 'endless' ? 'Eagle' : 'King'; this.king.set(up ? gate.hp / gate.maxHp : w.king.hp / w.king.maxHp); this.kingBox.classList.toggle('danger', !up); }
    // Buttons
    const hint = w.useHint(); this.swap('use', hint === 'mount' || hint === 'dismount' ? 'horse' : hint === 'ballista' ? 'ballista' : hint === 'leave' ? 'leave' : 'whistle');
    this.btn.use.classList.toggle('hot', hint === 'mount' || hint === 'ballista'); this.swap('dodge', w.mounted ? 'jump' : 'roll'); this.swap('order', w.order); this.swap('attack', w.at ? 'ballista' : 'sword');
    this.btn.fury.classList.toggle('hot', w.furyMeter >= 100 && w.furyT <= 0); this.btn.fury.classList.toggle('dim', w.furyMeter < 100);
    this.pil.textContent = String(w.pilums); this.btn.pilum.classList.toggle('dim', w.pilums < 1); this.btn.dodge.classList.toggle('dim', w.dodgeCool > 0.05); this.btn.shield.classList.toggle('dim', w.guardBroken > 0);
    this.el.classList.toggle('keys', !this.c.touch); this.cross.classList.toggle('on', !!w.at || !this.c.touch);
    const st = this.c.stick; this.stick.classList.toggle('on', st.on);
    if (st.on) { this.stick.style.transform = `translate(${st.bx}px, ${st.by}px)`; (this.stick.firstChild as HTMLElement).style.transform = `translate(${st.x * 46}px, ${-st.y * 46}px)`; } else { this.stick.style.transform = ''; (this.stick.firstChild as HTMLElement).style.transform = ''; }
    // An arrow at the edge shows the goal when it is not in the picture.
    const q = s.project(g.x, 1.5, g.z), off = !q.front || q.x < 0.06 || q.x > 0.94 || q.y < 0.05 || q.y > 0.95; this.arrow.classList.toggle('on', g.show && off && dist(g.x, g.z, p.x, p.z) > 4);
    if (g.show && off) { let x = (q.x - 0.5) * (q.front ? 1 : -1), y = (q.y - 0.5) * (q.front ? 1 : -1); if (!q.front) y = Math.abs(y) + 0.2; const l = Math.max(Math.abs(x) / 0.4, Math.abs(y) / 0.3, 0.01); x /= l; y /= l; this.arrow.style.transform = `translate(${(x + 0.5) * innerWidth}px, ${(y + 0.5) * innerHeight}px) rotate(${Math.atan2(y * innerHeight, x * innerWidth)}rad)`; }
    for (const n of this.nums) { if (n.t > 1) continue; n.t += dt * 1.25; const k = s.project(n.x + n.vx * n.t, n.y + n.t * 1.4, n.z); n.el.style.opacity = k.front ? String(clamp(2.2 - n.t * 2.2, 0, 1)) : '0'; n.el.style.transform = `translate(${k.x * innerWidth}px, ${k.y * innerHeight}px) translate(-50%, -50%) scale(${1.5 - Math.min(0.5, n.t * 3)})`; }
    if (this.bigT > 0 && (this.bigT -= dt) <= 0) this.big.className = 'big';
    if (this.noteT > 0) { if ((this.noteT -= dt) <= 0) this.note.className = 'note'; } else if (this.queue.length) { const [t, k] = this.queue.shift()!; this.note.textContent = this.c.touch ? t : k; this.note.className = 'note on'; this.noteT = 2.4 + this.note.textContent.length * 0.045; }
  }
}
