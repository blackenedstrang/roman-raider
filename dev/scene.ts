// A picture of one moment of a mission: /dev/scene.html?m=bandits&t=20&yaw=0&pitch=0.3&boss=1&wear=flame,dragon
import { baseArmy, heroStats, itemById } from '../src/sim/gear';
import { forever } from '../src/sim/forever';
import { missionById } from '../src/sim/missions';
import { Robot } from '../src/sim/robot';
import { World } from '../src/sim/world';
import { Stage } from '../src/view/stage';
import { dressOf } from '../src/view/wardrobe';
const q = new URLSearchParams(location.search), f = (k: string, d: number) => Number(q.get(k) ?? d), m = q.get('m') === 'forever' ? forever(Number(q.get('day') ?? 0)) : missionById(q.get('m') ?? 'bandits');
const owned = q.get('wear')?.split(',') ?? [], worn = Object.fromEntries(owned.map((id) => [itemById(id)!.slot, id]));
const w = new World(m, { hero: { ...heroStats(worn, owned), maxHp: f('hp', 400) }, army: { ...baseArmy(), legion: f('n', 8), riders: f('r', 2) } }), r = new Robot();
const s = new Stage(document.getElementById('g')!, dressOf(worn, owned), q.has('low') ? 0 : 1);
const until = f('t', 0);
if (q.has('wave')) { w.wave = f('wave', 1) - 2; w.waveT = 0.1; }
while (w.t < until - 0.4) { if (w.offer) w.take(w.offer[0]!.id); w.step(1 / 60, r.think(w, 1 / 60)); w.events.length = 0; }
if (q.has('x')) { w.hero.x = f('x', 0); w.hero.z = f('z', 0); }
if (q.has('ride')) { w.mounted = true; w.horse.state = 'ridden'; w.horse.x = w.hero.x; w.horse.z = w.hero.z; }
if (q.has('boss')) { w.dangers = []; const b = w.spawnBoss(m.boss!, w.hero.x + f('bx', -2), w.hero.z + f('bz', 7)); b.yaw = Math.PI; b.cool = f('bc', 9); }
s.load(w, dressOf(worn, owned));
s.yaw = f('yaw', w.hero.yaw); s.pitch = f('pitch', 0.28); s.zoom = f('zoom', 1);
const took: number[] = [];
for (let i = 0; i < f('n2', 24); i++) { const at = performance.now(); w.step(1 / 60, r.think(w, 1 / 60)); for (const e of w.events) s.react(e); w.events.length = 0; if (q.has('yaw')) s.yaw = f('yaw', 0); s.render(1 / 60); took.push(performance.now() - at); }
// With n2=200 it also tells how many milliseconds the script needs for a picture.
if (took.length > 100) { const q = took.slice(80).sort((a, b) => a - b); console.warn('ms for a picture:', 'middle', q[q.length >> 1]!.toFixed(1), 'slow', q[Math.floor(q.length * 0.95)]!.toFixed(1), 'worst', q.at(-1)!.toFixed(1), 'first', Math.max(...took.slice(0, 80)).toFixed(1)); }
console.warn('draw calls', s.renderer.info.render.calls, 'triangles', s.renderer.info.render.triangles);
(window as never as { ready: boolean }).ready = true;
