import type { Save } from '../core/save';
import type { Mission } from '../sim/types';
import type { World } from '../sim/world';
import { h } from './dom';
import { icon } from './icons';

declare const __VERSION__: string;
declare const __OLD_VERSIONS__: { version: string; date: string; title: string }[];
type Go = () => void;
const button = (text: string, go: Go, cls = 'btn2') => h(`button.${cls}`, { type: 'button', onclick: go }, text);
const sheet = (...kids: (Node | string | null)[]) => h('div.page.veil', null, h('div.sheet', null, ...kids));
export const stars = (n: number, fresh = false) => h('div.stars', { 'aria-label': `${n} of 3 stars` }, ...[1, 2, 3].map((i) => { const s = icon(i <= n ? 'star' : 'nostar', fresh && i <= n ? 'new' : ''); s.style.animationDelay = `${0.25 + i * 0.28}s`; return s; }));

export function titlePage(o: { play: Go; settings: Go; versions: Go; king: boolean }): HTMLElement {
  return h('div.page.title', null, h('div.in', null,
    h('h1.logo', null, 'Roman Raider', h('small', null, o.king ? 'Hail to the king! Protect your kingdom forever.' : 'Serve your king. Raid the empires. Win the crown.')),
    button('Play', o.play, 'go'), h('div.btns', null, button('Settings', o.settings, 'btn2.quiet')), h('button.ver', { type: 'button', onclick: o.versions }, `Version ${__VERSION__}`)));
}
export function briefPage(m: Mission, had: number, o: { go: Go; back: Go }): HTMLElement {
  return sheet(h('h2', null, m.name), h('p', null, `“${m.words}”`), had ? stars(had) : null, aims(m), h('div.btns.center', null, button('Back', o.back, 'btn2.quiet'), button(m.type === 'raid' ? 'Attack!' : 'To the walls!', o.go, 'go')));
}
const aims = (m: Mission, w?: World) => { const full = w ? w.stars() >= 2 && w.lives >= (w.hard ? 2 : 3) : true, third = w ? (m.type === 'raid' ? w.chests.every((c) => c.open) : w.gates.every((g) => g.hp > 0)) : true, won = w ? w.phase === 'won' : true; const li = (ok: boolean, t: string) => h(ok ? 'li' : 'li.off', null, icon(ok ? 'star' : 'nostar'), t); return h('ul.goals', null, li(won, m.type === 'raid' ? 'Raise your flag in the castle' : 'Protect the king'), li(full, 'Do not fall once'), li(third, m.type === 'raid' ? `Find all ${m.chests.length} treasure chests` : 'Do not let them break the gate')); };
export function pausePage(o: { go: Go; again: Go; settings: Go; quit: Go }): HTMLElement { return sheet(h('h2', null, 'Pause'), h('div.btns.center', null, button('Go on', o.go, 'go')), h('div.btns.center', null, button('Start again', o.again, 'btn2.quiet'), button('Settings', o.settings, 'btn2.quiet'), button('Leave the battle', o.quit, 'btn2.quiet'))); }
export function resultPage(w: World, reward: number, things: string[], o: { next: Go; again: Go; armory: Go }): HTMLElement {
  const won = w.phase === 'won', time = `${Math.floor(w.t / 60)}:${String(Math.floor(w.t % 60)).padStart(2, '0')}`;
  return sheet(h('h2', null, won ? 'Victory!' : 'The battle is lost'), won ? stars(w.stars(), true) : h('p', null, 'Rome was not built in a day. You keep half of the gold that you found.'), won ? aims(w.m, w) : null,
    h('div.facts', null, 'Enemies beaten', h('b', null, String(w.kills)), 'Time', h('b', null, time), 'Gold found', h('b', null, String(won ? w.gold : Math.floor(w.gold / 2))), ...(won ? ['Reward of the king', h('b', null, String(reward))] : []), h('span.sum', null, 'Your gold'), h('b.sum', null, `+${won ? w.gold + reward : Math.floor(w.gold / 2)}`)),
    things.length ? h('p.unlock', null, `New in the armory: ${things.join(', ')}`) : null,
    h('div.btns.center', null, button(won ? 'Play again' : 'Try again', o.again, 'btn2.quiet'), button('Armory', o.armory, 'btn2.quiet'), button('Go on', o.next, 'go')));
}
export function settingsPage(s: Save, o: { change: Go; back: Go; wipe: Go }): HTMLElement {
  const range = (k: 'sound' | 'music' | 'sens', lo: number, hi: number, name: string) => { const e = h<'input'>('input', { type: 'range', min: lo, max: hi, step: 0.05, 'aria-label': name }); e.value = String(s[k]); e.addEventListener('input', () => { s[k] = Number(e.value); o.change(); }); return e; };
  const seg = (names: [string, boolean][], get: () => boolean, set: (v: boolean) => void) => { const box = h('div.seg'), draw = () => box.replaceChildren(...names.map(([n, v]) => h('button', { type: 'button', 'aria-pressed': String(get() === v), onclick: () => { set(v); o.change(); draw(); } }, n))); draw(); return box; };
  let sure = false; const wipe = h('button.btn2.quiet', { type: 'button', onclick: () => { if (!sure) { sure = true; wipe.textContent = 'Really delete everything?'; } else o.wipe(); } }, 'Delete progress');
  return sheet(h('h2', null, 'Settings'), h('div.set', null, 'Battles', seg([['Normal', false], ['Hard', true]], () => s.hard, (v) => { s.hard = v; }), 'Sound', range('sound', 0, 1, 'Sound'), 'Music', range('music', 0, 1, 'Music'), 'Camera speed', range('sens', 0.3, 2.5, 'Camera speed'), 'Shaking', seg([['On', true], ['Off', false]], () => s.shake, (v) => { s.shake = v; })),
    h('dl.keyshelp', null, ...([['W A S D, mouse', 'Move and look'], ['Left click or J', 'Sword'], ['Right click, Shift or K', 'Shield'], ['Space', 'Roll, or jump on the horse'], ['F', 'Throw a spear'], ['R', 'Fury of Rome'], ['E', 'Horse, or a machine'], ['Q or 1, 2, 3', 'Orders for your army']] as const).flatMap(([a, b]) => [h('dt', null, a), h('dd', null, b)])),
    h('div.btns.center', null, wipe, button('Done', o.back)));
}
export function versionsPage(back: Go): HTMLElement {
  // An old version lives in a folder like /v0.1/, and the newest one lives at the main address.
  const archived = /\/v\d+\.\d+\//.test(location.pathname), base = archived ? '../' : './';
  return sheet(h('h2', null, 'Versions'), h('div.versions', null,
    archived ? h('a', { href: '../' }, 'New', h('span', null, 'The newest version'), '') : null,
    h('a', { href: './', 'aria-current': 'true' }, `v${__VERSION__}`, h('span', null, 'You play this one'), ''),
    ...__OLD_VERSIONS__.map((v) => h('a', { href: `${base}v${v.version}/` }, `v${v.version}`, h('span', null, v.title), v.date))),
  h('div.btns.center', null, button('Back', back)));
}
