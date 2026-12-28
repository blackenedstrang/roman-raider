// A picture of one moment of a mission: /dev/scene.html?m=bandits&t=20&yaw=0&pitch=0.3
import { baseArmy, baseStats } from '../src/sim/gear';
import { missionById } from '../src/sim/missions';
import { Robot } from '../src/sim/robot';
import { World } from '../src/sim/world';
import { OUR_HORSE } from '../src/view/empires';
import { look } from '../src/view/look';
import { Stage } from '../src/view/stage';
const q = new URLSearchParams(location.search), f = (k: string, d: number) => Number(q.get(k) ?? d);
const w = new World(missionById(q.get('m') ?? 'bandits'), { hero: baseStats(), army: { ...baseArmy(), legion: f('n', 8) } }), r = new Robot();
const s = new Stage(document.getElementById('g')!, { look: look({ capeKind: 'plain', helmet: 'centurion' }), horse: OUR_HORSE });
const until = f('t', 0);
while (w.t < until - 0.4) { w.step(1 / 60, r.think(w, 1 / 60)); w.events.length = 0; }
if (q.has('x')) { w.hero.x = f('x', 0); w.hero.z = f('z', 0); }
if (q.has('ride')) { w.mounted = true; w.horse.state = 'ridden'; w.horse.x = w.hero.x; w.horse.z = w.hero.z; }
s.load(w, { look: look({ capeKind: 'plain', helmet: 'centurion' }), horse: OUR_HORSE });
s.yaw = f('yaw', w.hero.yaw); s.pitch = f('pitch', 0.28); s.zoom = f('zoom', 1);
for (let i = 0; i < 24; i++) { w.step(1 / 60, r.think(w, 1 / 60)); for (const e of w.events) s.react(e); w.events.length = 0; if (q.has('yaw')) s.yaw = f('yaw', 0); s.render(1 / 60); }
console.warn('draw calls', s.renderer.info.render.calls, 'triangles', s.renderer.info.render.triangles);
(window as never as { ready: boolean }).ready = true;
