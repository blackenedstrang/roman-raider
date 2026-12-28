/** The pages of the online part: the name, the best Romans, the secret code, and the block in the settings. */
import { CODE_LENGTH, CODE_SIGNS, CODE_START, formCode } from '../online/code';
import { cleanName, NAME_MOST, nameProblem, randomName, type NameProblem } from '../online/names';
import type { List } from '../online/ranking';
import type { Board, Online, Row } from '../online/sync';
import { MISSIONS } from '../sim/missions';
import { h } from './dom';
import { icon } from './icons';
import { button, sheet } from './pages';
import { rankOf } from './story';

type Go = () => void;

// ---------- the name ----------
const PROBLEMS: Record<NameProblem, string> = {
  short: 'Your name needs 2 letters or more.',
  long: `Your name can have ${NAME_MOST} letters.`,
  signs: 'Use letters and numbers only.',
  digits: 'Not so many numbers, please.',
  word: 'Please pick another name.',
};
/**
 * The player types a name. The keyboard of a tablet covers the lower half, so everything stands at the top.
 * `code` is for the first start: a second device gets the name and the progress with the secret code. Later there is `back`.
 */
export function namePage(o: { now: string; done: (name: string) => void; sound: Go; code?: Go; back?: Go }): HTMLElement {
  const field = h<'input'>('input.namefield', { type: 'text', maxLength: NAME_MOST, placeholder: 'Type here', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'words', enterKeyHint: 'done', dir: 'auto', 'aria-label': 'Your Roman name' });
  // An invented name is no mistake in spelling. `h` leaves out a prop that is false.
  field.spellcheck = false;
  field.value = o.now;
  const text = h('p.hint', { role: 'status' }), leave = (then: Go) => { field.blur(); then(); };
  const send = () => { const name = cleanName(field.value); if (name) leave(() => o.done(name)); else paint(true); };
  const ok = button('OK', send, 'go');
  /** While the player types the first letters, the page does not complain yet. */
  function paint(strict = false): void {
    const wrong = nameProblem(field.value), tell = wrong !== null && (strict || wrong !== 'short');
    ok.disabled = wrong !== null;
    text.textContent = tell ? PROBLEMS[wrong] : 'Pick a fun name. Do not use your real name.';
    text.classList.toggle('bad', tell);
  }
  field.addEventListener('input', () => paint());
  // Enter also ends a word of a keyboard for Chinese or Japanese. That is not an OK.
  field.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); send(); } });
  // Safari can leave the page moved up when the keyboard closes.
  field.addEventListener('blur', () => { setTimeout(() => scrollTo(0, 0), 50); });
  const dice = h('button.btn2.dice', { type: 'button', 'aria-label': 'A random name', onclick: () => { o.sound(); field.value = randomName(); paint(); } }, icon('dice'));
  paint();
  const page = sheet(h('h2', null, 'What is your Roman name?'), h('div.namerow', null, field, dice, ok), text,
    o.code || o.back ? h('div.btns.center', null, o.code ? button('I have a code', () => leave(o.code!), 'btn2.quiet') : null, o.back ? button('Back', () => leave(o.back!), 'btn2.quiet') : null) : null);
  page.classList.add('high');
  return page;
}

// ---------- the best Romans ----------
const SIDES: [List, string][] = [['campaign', 'Campaign'], ['normal', 'Kingdom'], ['hard', 'Kingdom, Hard']];
const rank = (battles: number): string => rankOf({ stars: Object.fromEntries(MISSIONS.slice(0, battles).map((m) => [m.id, 1])), king: battles >= MISSIONS.length });
const line = (r: Row, list: List) => h(`li${r.me ? '.me' : ''}${r.place && r.place < 4 ? `.m${r.place}` : ''}`, null,
  h('b', null, r.place === null ? '…' : String(r.place)), h('bdi', null, r.name),
  ...(list === 'campaign'
    ? [h('em', null, rank(r.battles)), h('span', { 'aria-label': `${r.battles} of ${MISSIONS.length} battles` }, icon('castle'), `${r.battles}/${MISSIONS.length}`), h('span', { 'aria-label': `${r.stars} stars` }, icon('star'), String(r.stars))]
    : [h('em'), h('span'), h('span', null, `${r.waves} ${r.waves === 1 ? 'wave' : 'waves'}`)]));

export function boardPage(o: { online: Online; king: boolean; sound: Go; back: Go }): HTMLElement {
  const box = h('div.board', { role: 'status' }), tabs = h('div.seg');
  let list: List = 'campaign', asked = 0;
  const tell = (text: string) => box.replaceChildren(h('p', null, text));
  async function show(): Promise<void> {
    const mine = ++asked;
    tabs.replaceChildren(...SIDES.map(([k, name]) => h('button', { type: 'button', 'aria-pressed': String(k === list), onclick: () => { o.sound(); list = k; void show(); } }, name)));
    tell('A rider brings the list …');
    const b: Board | null = await o.online.board(list);
    // The player can touch another side before the answer comes.
    if (mine !== asked) return;
    if (!b) { tell('The list is on the internet, and our riders cannot get there now. You can still play. Look again later!'); return; }
    const hint = b.me ? null : !o.online.on ? 'Your progress is only on this device. Select "Save it online" in the settings, and your name gets a place here.' : list === 'campaign' ? 'Win a battle, and your name gets a place here.' : o.king ? 'Defend your kingdom, and your name gets a place here.' : 'Only a king has a kingdom. Win the crown first!';
    const own = b.me && !b.top.some((r) => r.me) ? h('ol.own', null, line(b.me, list)) : null;
    box.replaceChildren(...[b.top.length ? h('ol', null, ...b.top.map((r) => line(r, list))) : h('p', null, 'Nobody is in this list yet. Be the first one!'), own, hint ? h('p.hint', null, hint) : null].filter((x) => x !== null));
  }
  void show();
  const { kills, castles } = o.online.totals;
  const mine = h('p.hint', null, `You beat ${kills} ${kills === 1 ? 'enemy' : 'enemies'} and took ${castles} ${castles === 1 ? 'castle' : 'castles'}.`);
  const page = sheet(h('h2', null, 'Best Romans'), tabs, box, mine, h('div.btns.center', null, button('Back', o.back)));
  page.classList.add('romans');
  return page;
}

// ---------- the secret code ----------
/** Big keys with exactly the signs of a code. The keyboard of a tablet would cover half of the page, and it has too many signs. */
export function codePage(o: { use: (code: string) => Promise<'ok' | 'wrong' | 'offline'>; sound: Go; back: Go; done: Go }): HTMLElement {
  let signs = '', busy = false;
  const HINT = 'It is in the settings of your other device.';
  const boxes = Array.from({ length: CODE_LENGTH }, () => h('i')), text = h('p.hint', { role: 'status' });
  const say = (t: string, bad = false) => { text.textContent = t; text.classList.toggle('bad', bad); };
  const use = button('Use it', () => void send(), 'go');
  const paint = () => { boxes.forEach((b, i) => { b.textContent = signs[i] ?? ''; b.classList.toggle('now', i === signs.length); }); use.disabled = busy || signs.length < CODE_LENGTH; };
  const add = (s: string) => { if (busy || signs.length >= CODE_LENGTH) return; o.sound(); signs += s; say(HINT); paint(); };
  const drop = () => { if (busy) return; o.sound(); signs = signs.slice(0, -1); say(HINT); paint(); };
  async function send(): Promise<void> {
    if (busy || signs.length < CODE_LENGTH) return;
    busy = true; paint(); say('Our riders look for your progress …');
    const r = await o.use(formCode(signs));
    // The player can leave the page before the answer comes. Then nothing may pull the player out of a battle.
    if (!text.isConnected) return;
    busy = false; paint();
    if (r === 'ok') o.done();
    else if (r === 'wrong') say('No Roman has this code. Look at each letter again.', true);
    else say('That did not work now. Is the internet on? Try again later.', true);
  }
  const part = (from: number) => h('span', null, ...boxes.slice(from, from + 4));
  const page = sheet(h('h2', null, 'Type your code'), h('div.codeboxes', null, h('b', null, CODE_START), part(0), part(4), part(8)), text,
    h('div.keys32', null, ...[...CODE_SIGNS].map((s) => h('button', { type: 'button', onclick: () => add(s) }, s))),
    h('div.btns.center', null, button('Back', o.back, 'btn2.quiet'), button('Delete one', drop, 'btn2.quiet'), use));
  page.classList.add('code'); page.tabIndex = -1;
  page.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const s = e.key.toUpperCase();
    if (s.length === 1 && CODE_SIGNS.includes(s)) add(s); else if (e.key === 'Backspace') drop(); else if (e.key === 'Enter' && e.target === page) void send();
  });
  // The page gets the keys of a real keyboard as soon as it is there.
  queueMicrotask(() => page.focus({ preventScroll: true }));
  say(HINT); paint();
  return page;
}

// ---------- the block in the settings ----------
export function onlineBlock(online: Online, o: { useCode: Go; sound: Go }): { el: HTMLElement; refresh: Go } {
  const box = h('div.online'), other = () => button('Use a code', o.useCode, 'btn2.quiet');
  const text = (title: string, hint: string) => h('div', null, h('b', null, title), h('span', null, hint));
  const act = (name: string, f: Go, cls = 'btn2.quiet') => button(name, () => { o.sound(); f(); }, cls);
  function show(note = ''): void {
    if (!online.on) box.replaceChildren(text('Your progress is only on this device', note || 'Nothing of it is on the internet.'), act('Save it online', () => { show('Our riders carry it to Rome …'); void online.turnOn().then(() => show()); }), other());
    else if (online.code) box.replaceChildren(text('Your secret code', note || 'Write it down. It brings your progress to another device.'), h('code', null, online.code), other(), act('Delete my online data', ask));
    else box.replaceChildren(text('Your progress on another device', note || 'You get a secret code here as soon as the internet is on.'), other());
  }
  function ask(): void {
    box.replaceChildren(h('p.question', null, 'Really delete your online data? Your code and your places in the lists go away. The progress on this device stays.'),
      act('Yes, delete it', () => {
        box.replaceChildren(h('p.question', null, 'Our riders clean up …'));
        void online.deleteOnline().then((r) => show(r === 'ok' ? 'Your online data is deleted.' : 'That did not work now. Is the internet on? Try again later.'));
      }), act('No, keep it', () => show()));
  }
  show();
  // A question that is open stays open.
  return { el: box, refresh: () => { if (!box.querySelector('.question')) show(); } };
}
