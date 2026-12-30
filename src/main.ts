import '@fontsource/cinzel/latin-700.css';
import '@fontsource/cinzel/latin-900.css';
import './ui/style.css';
import { Sound } from './audio';
import { deviceStore, freshSave, loadSave, storeSave } from './core/save';
import { Online } from './online/sync';
import { clamp, dist } from './sim/math';
import { forever, tribute } from './sim/forever';
import { baseStats, heroStats } from './sim/gear';
import { isOpen, MISSIONS, rewardOf } from './sim/missions';
import { Robot } from './sim/robot';
import type { Ev, Mission } from './sim/types';
import { World } from './sim/world';
import { armoryPage, fresh as news } from './ui/armory';
import { Controls } from './ui/controls';
import { h, svg } from './ui/dom';
import { Hud } from './ui/hud';
import { mapPage } from './ui/map';
import { boardPage, codePage, namePage, onlineBlock } from './ui/online';
import { boonPage, briefPage, pausePage, reignPage, resultPage, settingsPage, titlePage, versionsPage } from './ui/pages';
import { endStory, nextStory, rankOf, storyPage, type Story } from './ui/story';
import { keepFresh } from './update';
import { Showroom } from './view/showroom';
import { Stage, type HeroDress } from './view/stage';
import { Throne } from './view/throne';
import { dressOf } from './view/wardrobe';

/** `hall` is the story, the map, and the armory, where no battle runs. In `boon` the battle waits for the choice of a gift. */
type State = 'menu' | 'hall' | 'play' | 'pause' | 'boon' | 'end';
const $ = (id: string) => document.getElementById(id)!;
const ui = $('ui'), save = loadSave(), sound = new Sound();
const dress = (): HeroDress => dressOf(save.worn, save.owned);

// `?low` draws less, for tests and old devices.
const stage = new Stage($('game'), dress(), new URLSearchParams(location.search).has('low') ? 0 : 1);
const controls = new Controls($('pad'));
controls.onPause = () => pause();
// The sign "Turn your device" (style.css) hides the battle, so the battle waits.
matchMedia('(orientation: portrait) and (max-width: 900px)').addEventListener('change', (e) => { if (e.matches) pause(); });
const hud = new Hud(controls, () => pause());
ui.append(hud.el, h('div.turnme', null, svg('<rect x="14" y="4" width="20" height="36" rx="3" fill="none" stroke="#f2c14a" stroke-width="3"/><path d="M38 30a18 18 0 0 1-12 13l4-6m-4 6 7 1" fill="none" stroke="#fff" stroke-width="3"/>'), 'Turn your device to the side'));

/**
 * The single HTML file has no server, so it has no online part, and `online` is null. Everywhere else the game goes on when the server is away.
 * News from another device changes `save` in place, and then the open page draws itself again.
 */
const online = import.meta.env.MODE === 'single' ? null : new Online(save, deviceStore(), { changed: () => redraw?.(), network: () => navigator.onLine !== false, leaving: () => document.hidden });
let redraw: (() => void) | null = null;

let state: State = 'menu', world: World, robot: Robot | null = null, page: HTMLElement | null = null, mission: Mission = MISSIONS[0]!;
let room: Showroom | null = null, throne: Throne | null = null, inside: 'shop' | 'throne' | null = null;
let fresh: { check(): void } | null = null;
let stop = 0, slow = 0, hoof = 0, endT = 0, lesson = 0, lessonT = 0, demoT = 0, coins = 0, giftT = 0;

/** `again` draws the page new when another device sent something. */
function show(p: HTMLElement | null, again: (() => void) | null = null): void { page?.remove(); page = p; redraw = again; if (p) ui.append(p); }
const tick = () => { sound.wake(); sound.fx('click'); }, click = (f: () => void) => () => { tick(); f(); };
function keep(): void { storeSave(save); online?.note(); sound.sound = save.sound; sound.music = save.music; sound.volumes(); controls.sens = save.sens; stage.shakeOn = save.shake; }
function setState(s: State): void {
  state = s; inside = null; controls.active = s === 'play'; controls.clear();
  hud.el.classList.toggle('on', s === 'play' || s === 'pause' || s === 'boon' || (s === 'end' && !page));
  if (s !== 'play') document.exitPointerLock?.();
}

/** Behind the menu a robot plays, so there is always something to see. */
function menu(): void {
  setState('menu');
  fresh?.check();
  const won = MISSIONS.filter((m) => m.type === 'raid' && save.stars[m.id]), m = won[Math.floor(Math.random() * won.length)] ?? MISSIONS[0]!;
  world = new World(m, { hero: { ...baseStats(), maxHp: 300 + m.level * 100, dmg: 14 + m.level * 3 }, army: { legion: 12, archers: 4, riders: 2, level: 2 }, seed: 5 });
  robot = new Robot(); demoT = 0;
  for (let i = 0; i < 60 * 11; i++) { world.step(1 / 60, robot.think(world, 1 / 60)); world.events.length = 0; }
  stage.load(world, dress());
  sound.setMood('camp');
  title();
}
/** A new player gives a name first. The story starts at once after it and does not wait for the server. */
function play(): void { if (online && !online.name) naming(title, map); else map(); }
function naming(back: () => void, done: () => void): void {
  const o = online!, first = !o.name;
  show(namePage({ now: o.name ?? '', sound: tick, done: (name) => { tick(); o.setName(name); done(); }, ...(first ? { code: click(() => code(() => naming(back, done), done)) } : { back: click(back) }) }));
}
function code(back: () => void, done: () => void): void { show(codePage({ use: (c) => online!.useCode(c), sound: tick, back: click(back), done: () => { keep(); done(); } })); }
function board(): void { show(boardPage({ online: online!, king: save.king, sound: tick, back: click(map) })); }
function title(): void { show(titlePage({ king: save.king, name: online?.name ?? null, rename: click(() => naming(title, title)), play: click(play), settings: click(() => settings(title)), versions: click(() => show(versionsPage(click(title)))) }), title); }
function map(): void {
  const q = nextStory(save);
  if (q) { story(q); return; }
  setState('hall'); fresh?.check(); sound.setMood('camp');
  show(mapPage({ rank: rankOf(save), best: save.best[save.hard ? 'hard' : 'normal'], reign: save.king ? click(() => brief(forever(Math.floor(Math.random() * 4)))) : null, won: save.stars, gold: save.gold, news: news(save).length > 0, pick: (m) => click(() => brief(m))(), armory: click(() => shop()), board: online && click(board), back: click(menu) }), map);
}
function story(q: Story): void {
  setState('hall'); sound.setMood('hall');
  throne ??= new Throne(stage.renderer, dress()); throne.cast(q.age, dress());
  const t = throne;
  show(storyPage(q, { click: click(() => undefined), end: () => { endStory(q, save); keep(); map(); }, beat: (b) => { t.show(b); if (b.cheer) sound.fx('cheer'); if (b.crown && b.shot === 'crown') sound.fx('win'); } }));
  inside = 'throne';
}
function shop(): void {
  setState('hall');
  room ??= new Showroom(stage.renderer, dress()); room.dress(dress());
  show(armoryPage(save, room, { back: click(map), keep, sound: (k) => { sound.wake(); sound.fx(k); } }));
  inside = 'shop';
}
function brief(m: Mission): void { show(briefPage(m, save.stars[m.id] ?? 0, { back: click(map), go: click(() => start(m)) })); }
function settings(back: () => void): void {
  const again = () => settings(back), block = online && onlineBlock(online, { sound: tick, useCode: click(() => code(again, again)) });
  show(settingsPage(save, { change: keep, back: click(back), online: block && block.el, wipe: () => { if (online) online.wipe(); else Object.assign(save, freshSave()); keep(); sound.fx('no'); menu(); } }), block && block.refresh);
}

function start(m: Mission): void {
  mission = m; robot = null;
  world = new World(m, { hero: heroStats(save.worn, save.owned), army: { ...save.army }, hard: save.hard, seed: Date.now() });
  stage.load(world, dress());
  banked = { gold: 0, kills: 0, best: save.best[world.hard ? 'hard' : 'normal'] };
  show(null); hud.reset(); setState('play');
  sound.setMood('battle'); sound.fx('horn');
  controls.order = 'follow'; lesson = 0; lessonT = 0; stop = slow = 0; endT = giftT = 0;
  if (m.type === 'endless' ? !save.best.normal && !save.best.hard : !save.stars[m.id]) for (const [touch, keys] of TIPS[m.id] ?? []) hud.tell(touch, keys);
}
/** After the last blow there is nothing to pause: the result comes at once, so nobody can lose the gold. */
function pause(): void { if (state !== 'play') return; if (world.phase !== 'play') { finish(); return; } setState('pause'); sound.fx('click'); paused(); }
function paused(): void { show(pausePage({ go: click(() => { show(null); setState('play'); }), again: click(() => { if (mission.type === 'endless') bank(); start(mission); }), settings: click(() => settings(paused)), quit: click(() => { if (mission.type === 'endless') reignOver(); else map(); }) })); }

/** What `bank` stored of this reign before, and the record when it began. */
let banked = { gold: 0, kills: 0, best: 0 };
/** Keeps the gold and the record of a reign: after each wave, when the page hides, and at the end. It counts nothing twice. */
function bank(): { waves: number; gift: number; best: number; record: boolean } {
  const k = world.hard ? 'hard' : 'normal', waves = world.wave + (world.waveOn ? 0 : 1), gift = tribute(waves, world.hard), record = waves > banked.best, gold = world.gold + gift;
  // Another device can delete the progress in the middle of a battle. Then there is no kingdom any more, and below no battle that was open.
  if (save.king) save.best[k] = Math.max(save.best[k], waves);
  save.gold += gold - banked.gold; save.kills += world.kills - banked.kills;
  banked.gold = gold; banked.kills = world.kills;
  keep();
  return { waves, gift, best: save.best[k], record };
}
function reignOver(): void {
  const { waves, gift, best, record } = bank();
  show(reignPage(world, waves, gift, best, record, { next: click(map), armory: click(shop), again: click(() => start(forever(Math.floor(Math.random() * 4)))) }));
  setState('end'); if (record && waves > 0) sound.fx('record');
}
/** Between two waves the player picks one of three gifts. */
function gifts(): void {
  setState('boon');
  show(boonPage(world.offer!, world.wave + 1, world.taken, (id) => { world.take(id); sound.fx('click'); show(null); setState('play'); }));
}
function finish(): void {
  if (mission.type === 'endless') { reignOver(); return; }
  const won = world.phase === 'won', reward = won ? rewardOf(mission, !!save.stars[mission.id], world.hard) : 0, before = news(save);
  save.gold += won ? world.gold + reward : Math.floor(world.gold / 2);
  save.kills += world.kills;
  if (won && isOpen(mission.id, save.stars)) { save.stars[mission.id] = Math.max(save.stars[mission.id] ?? 0, world.stars()); if (mission.type === 'raid') save.castles++; }
  keep();
  const things = news(save).filter((i) => !before.includes(i));
  show(resultPage(world, reward, things.map((i) => i.name), { next: click(map), armory: click(shop), again: click(() => start(mission)) }));
  setState('end');
}

/** Short lessons in the first battle. Each one waits until the player did it. */
const LESSONS: { touch: string; keys: string; done: (w: World) => boolean }[] = [
  { touch: 'Put your left thumb on the screen and walk to your horse.', keys: 'Walk with W, A, S, D. Look around with the mouse.', done: (w) => dist(w.hero.x, w.hero.z, 0, -76) > 2.5 || w.mounted },
  { touch: 'Touch the horse button to ride.', keys: 'Press E near the horse to ride.', done: (w) => w.mounted },
  { touch: 'Gallop right into the bandits!', keys: 'Gallop right into the bandits!', done: (w) => w.kills > 0 || w.hero.z > -40 },
  { touch: 'Tap the sword. Three quick blows make a strong one.', keys: 'Click to swing the sword. Three quick blows make a strong one.', done: (w) => w.kills > 2 },
  { touch: 'Hold the shield. Block just before a blow lands for a perfect block.', keys: 'Hold the right mouse button to block. Block just before a blow lands for a perfect block.', done: (w) => w.hero.blocking },
  { touch: 'Touch the flag to give an order: follow, charge, or shield wall.', keys: 'Press Q to give an order: follow, charge, or shield wall.', done: (w) => w.order !== 'follow' },
  { touch: 'Break the gate with your sword. Your men help you!', keys: 'Break the gate with your sword. Your men help you!', done: (w) => w.broken > 0 },
];
/** What is new in a mission. The player reads it until the first victory there. */
const TIPS: Record<string, [string, string?][]> = {
  gauls: [['Stay near the battering ram. It rolls only when no enemy is close to it.'], ['A soldier with a big shield? Your third blow breaks his guard!']],
  night: [['The big bows beside the gate are yours. Go near one and touch its button.', 'The big bows beside the gate are yours. Go near one and press E.'], ['Hit the red pots when enemies stand near them. Boom!']],
  carthage: [['Elephants stamp on the red circle. Leave it quickly, and then hit back!']],
  egypt: [['Archers stand on the walls. Throw your spears at them!']],
  siege: [['Destroy the catapults first. Their rocks break the gate.']],
  sparta: [['Spartans hide behind big shields. Ride into them, or use your third blow.']],
  vikings: [['Ragnar is slow. Roll away when he jumps, and then hit him.']],
  persia: [['Fight on your horse. The shah is too fast for your feet.']],
  forever: [['The golden eagle stands in your castle. When it falls, your reign ends.'], ['After each wave you choose a gift from Rome.']],
  dark: [['Keep your fury for Malachar. When it burns, nobody can hurt you.']],
};
function teach(dt: number): void {
  if (mission.id !== 'bandits' || (save.stars.bandits ?? 0) > 0 || lesson >= LESSONS.length) return;
  const l = LESSONS[lesson]!;
  if (l.done(world)) { lesson++; lessonT = 0; return; }
  lessonT -= dt;
  if (lessonT <= 0 && !hud.telling) { hud.tell(l.touch, l.keys); lessonT = 13; }
}

const LOUD: Partial<Record<Ev['k'], string>> = { gatebreak: 'gatebreak', bossdown: 'boom', reinforce: 'horn', waveclear: 'cheer', wave: 'horn', flag: 'horn', won: 'win', lost: 'lose', respawn: 'horn', trample: 'heavy', dismount: 'land' };
function react(e: Ev): void {
  stage.react(e);
  if (state === 'menu') return;
  hud.react(e, world);
  const far = clamp((dist(e.x, e.z, world.hero.x, world.hero.z) - 6) / 45, 0, 1);
  if (e.k === 'waveclear' && mission.type === 'endless') bank();
  if (e.k === 'coin') coins++;
  if (!(e.k === 'hit' && e.s === 'n') && e.k !== 'roar') sound.fx(LOUD[e.k] ?? e.k, far, e.k === 'coin' ? coins : e.k === 'order' ? (e.s === 'charge' ? 1 : e.s === 'wall' ? 2 : 0) : e.n);
  if (e.k === 'roar') sound.fx('roar', e.n ? 0.55 : 0);
  if (e.k === 'heavy' || e.k === 'trample') stop = Math.max(stop, 0.045);
  if (e.k === 'parry') stop = 0.1;
  if (e.k === 'bossdown') { slow = 1.1; sound.setMood('battle'); sound.fx('cheer'); }
  if (e.k === 'bossin') sound.setMood('boss');
  if (e.k === 'won' || e.k === 'lost') sound.setMood('win');
  if (e.k === 'order') controls.order = world.order;
}

let last = performance.now();
function frame(now: number): void {
  requestAnimationFrame(frame);
  const real = Math.min(0.1, (now - last) / 1000); last = now;
  if (real <= 0) return;
  let dt = real;
  if (stop > 0) { stop -= real; dt *= 0.05; } else if (slow > 0) { slow -= real; dt *= 0.3; }
  if (state === 'menu') {
    demoT += real; stage.yaw = Math.PI * 0.2 + demoT * 0.07; stage.pitch = 0.24; stage.zoom = 1.75;
    advance(dt, () => robot!.think(world, 1 / 60));
    if (world.phaseT > 5 || world.t > 170) menu();
  } else if (state === 'play' || (state === 'end' && !page)) {
    stage.zoom = 1;
    stage.yaw -= controls.dx; stage.pitch = clamp(stage.pitch + controls.dy, world.at ? -0.3 : -0.12, 1.15); controls.dx = controls.dy = 0;
    if (controls.idle > (controls.touch ? 0.7 : 3)) stage.follow(real, world.mounted ? 2.1 : 1.1);
    const input = controls.read(real, stage.yaw, world.at ? clamp(0.32 - stage.pitch, -0.12, 0.45) : stage.pitch);
    // A tap counts one time, also when one picture needs some steps of the rules.
    advance(dt, () => { if (robot) return robot.think(world, 1 / 60); const i = { ...input }; Object.assign(input, { dodge: false, pilum: false, fury: false, use: false, order: null }); return i; });
    teach(real);
    if (world.mounted && world.hero.y < 0.05) { hoof += world.horse.speed * dt * 0.42; if (hoof > 1) { hoof = 0; sound.fx('hoof'); } }
    hud.update(world, stage, real);
    if (world.offer && !page && (giftT += real) > 1.2) { giftT = 0; gifts(); }
    if (world.phase !== 'play' && (endT += real) > (world.phase === 'won' ? 3.4 : 2.2) && !page) finish();
  }
  if (state === 'hall') { if (inside === 'shop') room!.render(real, 0.56); else if (inside === 'throne') throne!.render(real); return; }
  if (state === 'pause') return;
  stage.render(dt);
}
/** Moves the rules on in small steps, so that a slow picture does not change the game. */
function advance(dt: number, input: () => ReturnType<Robot['think']>): void {
  const n = Math.max(1, Math.ceil(dt / (1 / 45)));
  for (let k = 0; k < n; k++) world.step(dt / n, input());
  for (const e of world.events) react(e);
  world.events.length = 0;
}

for (const n of ['pointerdown', 'keydown'] as const) addEventListener(n, () => sound.wake(), { capture: true });
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (mission.type === 'endless' && (state === 'play' || state === 'pause' || state === 'boon')) bank(); pause(); sound.pause(true); online?.flush(); } else { sound.pause(false); void online?.sync(); } });
addEventListener('online', () => void online?.sync());
document.addEventListener('gesturestart', (e) => e.preventDefault());
keep();
menu();
void online?.sync();
requestAnimationFrame((t) => { last = t; frame(t); $('loading').classList.add('off'); });
if (import.meta.env.MODE === 'production' && 'serviceWorker' in navigator) fresh = keepFresh('./sw.js', () => state !== 'menu' && !(state === 'hall' && !inside));

/** The browser tests look at the game through this. */
declare global { interface Window { game: { world: () => World; state: () => State; start: (id: string) => void; yaw: () => number; robot: (on: boolean) => void; win: () => void; save: typeof save } } }
window.game = { world: () => world, state: () => state, start: (id) => start(id === 'forever' ? forever() : MISSIONS.find((m) => m.id === id)!), yaw: () => stage.yaw, robot: (on) => { robot = on ? new Robot() : null; }, win: () => { const r = new Robot(); while (world.phase === 'play' && world.t < 1500) { if (world.offer) world.take(world.offer[0]!.id); if (world.lives < 2) world.lives = 2; world.step(1 / 60, r.think(world, 1 / 60)); world.events.length = 0; } }, save };
