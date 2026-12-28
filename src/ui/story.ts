import type { Save } from '../core/save';
import type { Shot } from '../view/throne';
import { h } from './dom';

/** One picture of the story: who speaks, what they say, and what the throne room shows. */
export interface Beat { who: 'king' | 'you' | 'army'; text: string; shot: Shot; kneel?: boolean; cheer?: boolean; crown?: boolean }
export interface Story { id: string; /** The scene comes after the victory in this mission. */ after: string | null; age: 0 | 1 | 2; rank: string; beats: Beat[] }

export const STORIES: Story[] = [
  { id: 'start', after: null, age: 0, rank: 'Soldier', beats: [
    { who: 'king', text: 'Come closer, soldier. I am the king of Rome.', shot: 'wide' },
    { who: 'king', text: 'Enemies stand on all sides of my kingdom. They take our gold and burn our villages.', shot: 'king' },
    { who: 'you', text: 'What can I do, my king?', shot: 'hero', kneel: true },
    { who: 'king', text: 'Take this horse and ten brave men. Raid their castles, and bring our gold home!', shot: 'king' },
    { who: 'you', text: 'For Rome!', shot: 'hero', cheer: true },
  ] },
  { id: 'night', after: 'night', age: 0, rank: 'Centurion', beats: [
    { who: 'king', text: 'They came in the night, and you stood at my gate. You saved my life!', shot: 'king' },
    { who: 'king', text: 'Kneel down, soldier. Stand up as a centurion of Rome!', shot: 'wide', kneel: true },
    { who: 'army', text: 'Hail, Centurion!', shot: 'hero', cheer: true },
  ] },
  { id: 'siege', after: 'siege', age: 1, rank: 'General', beats: [
    { who: 'king', text: 'Look at me. My hair is gray now. How many years do we fight together?', shot: 'king' },
    { who: 'you', text: 'Many years, my king. And many more will come.', shot: 'hero' },
    { who: 'king', text: 'The black rider got away. Somebody stronger sends all these armies. Find him, General!', shot: 'king' },
    { who: 'army', text: 'Hail, General!', shot: 'hero', cheer: true },
  ] },
  { id: 'vikings', after: 'vikings', age: 2, rank: 'Right hand of the king', beats: [
    { who: 'king', text: 'My friend, I am too old. I cannot lift my sword anymore.', shot: 'king' },
    { who: 'you', text: 'Then I will be your sword.', shot: 'hero', kneel: true },
    { who: 'king', text: 'Lead the army without me. Persia is next, and behind it waits Malachar, the Dark Emperor.', shot: 'king' },
  ] },
  { id: 'crown', after: 'dark', age: 2, rank: 'King of Rome', beats: [
    { who: 'king', text: 'You did it! Malachar has fallen, and Rome is free.', shot: 'king' },
    { who: 'king', text: 'You came to me as a soldier. You rode in front of every battle.', shot: 'wide' },
    { who: 'king', text: 'I am too old to be king. Rome needs somebody brave. Rome needs you.', shot: 'crown', kneel: true },
    { who: 'king', text: 'Take my crown. Stand up, King of Rome!', shot: 'crown', kneel: true, crown: true },
    { who: 'army', text: 'Hail to the king! Hail to the king!', shot: 'hail', crown: true, cheer: true },
    { who: 'you', text: 'I will protect this kingdom forever!', shot: 'hail', crown: true, cheer: true },
  ] },
];
const mark = (s: Story) => `story:${s.id}`;
const reached = (q: Story, s: Pick<Save, 'stars'>) => !q.after || (s.stars[q.after] ?? 0) > 0;
/** The scene that waits now. A player who comes from an old version sees only the last one. */
export const nextStory = (s: Save): Story | null => { const l = STORIES.filter((q) => reached(q, s)).at(-1)!; return s.seen.includes(mark(l)) ? null : l; };
export const rankOf = (s: Pick<Save, 'stars' | 'king'>): string => (s.king ? STORIES.at(-1)! : STORIES.filter((q) => reached(q, s) && q.id !== 'crown').at(-1)!).rank;
/** Remembers the scene. After the last one the player wears the crown. */
export function endStory(q: Story, s: Save): void {
  // Another device can delete the progress while the king speaks. Then this scene did not happen.
  if (!reached(q, s)) return;
  for (const o of STORIES.slice(0, STORIES.indexOf(q) + 1)) if (!s.seen.includes(mark(o))) s.seen.push(mark(o));
  if (q.id !== 'crown' || s.king) return;
  s.king = true; s.worn.helmet = 'crown';
  if (!s.owned.includes('crown')) s.owned.push('crown');
}

const NAME = { king: 'The king', you: 'You', army: 'The army' };
export function storyPage(q: Story, o: { beat: (b: Beat) => void; click: () => void; end: () => void }): HTMLElement {
  let i = 0, over = false;
  const name = h('b'), text = h('p'), box = h('div.talk', null, name, text, h('i', null, '▶'));
  const end = () => { if (over) return; over = true; o.end(); };
  const draw = () => { const b = q.beats[i]!; name.textContent = NAME[b.who]; text.textContent = b.text; box.className = `talk ${b.who}`; void box.offsetWidth; box.classList.add('in'); o.beat(b); };
  const next = () => { if (over) return; o.click(); if (++i < q.beats.length) draw(); else end(); };
  const page = h('button.page.story', { type: 'button', 'aria-label': 'Next', onclick: next }, h('div.film'), box, h('div.film'));
  draw();
  return h('div.page.stage', null, page, h('button.btn2.quiet.skip', { type: 'button', onclick: () => { o.click(); end(); } }, 'Skip'));
}
