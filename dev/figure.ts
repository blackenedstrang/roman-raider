// Figures from near, in the light of the game: /dev/figure.html?who=hero,legion,Gauls.sword&act=stand&turn=0.4&at=1&level=0&h=2.2&y=1
// `who` takes hero, legion, archer, rider, king0 to king2, horse, elephant, a chief (grix), an empire with a kind (Gauls.bow), or things of the armory (~muscle+corinth).
// The first text of each console line is fixed, because the browser reads it as a pattern. A name from the address never stands there.
import * as THREE from 'three';
import { itemById } from '../src/sim/gear';
import type { Kind } from '../src/sim/types';
import type { Level } from '../src/view/build';
import { ARCHER, BEAST, BOSS_LOOK, foeHorse, foeLook, kingLook, LEGION, OUR_HORSE, RIDER } from '../src/view/empires';
import { Elephant, Man, Steed, type ManAct } from '../src/view/rig';
import { dressOf } from '../src/view/wardrobe';
const q = new URLSearchParams(location.search), f = (k: string, d: number) => Number(q.get(k) ?? d);
const r = new THREE.WebGLRenderer({ antialias: true }); r.setPixelRatio(f('px', 1)); r.setSize(innerWidth, innerHeight); document.body.append(r.domElement);
r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
const s = new THREE.Scene(); s.background = new THREE.Color(0x8fb0cc);
{ // The same kind of light as in src/view/stage.ts: a sky, a ground, and a sun.
  const sky = new THREE.Scene(), g = new THREE.SphereGeometry(10, 24, 16), p = g.attributes.position!, c = new Float32Array(p.count * 3), top = new THREE.Color(0x3f86d8), low = new THREE.Color(0xd8e8f0), soil = new THREE.Color(0x6a7a40), k = new THREE.Color();
  for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 10; if (y > 0) k.copy(low).lerp(top, y ** 0.6); else k.copy(soil).multiplyScalar(0.6); c.set([k.r, k.g, k.b], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3)); sky.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(1.5, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xfff0d0).multiplyScalar(14) })); lamp.position.set(-4, 5, 5); sky.add(lamp);
  s.environment = new THREE.PMREMGenerator(r).fromScene(sky, 0.02).texture; s.environmentIntensity = 0.7;
}
const sun = new THREE.DirectionalLight(0xfff0d8, 3); sun.position.set(-6, 9, 8); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02; Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 }); s.add(sun, new THREE.HemisphereLight(0xbfdcff, 0x7a7048, 0.8));
const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshStandardMaterial({ color: 0x74864a })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; s.add(ground);
const who = (q.get('who') ?? 'hero').split(','), act = (q.get('act') ?? 'stand') as ManAct, level = f('level', 0) as Level, gap = f('gap', 1.3), turn = f('turn', 0.35);
let tri = 0;
const count = (g: THREE.BufferGeometry) => { tri += g.index!.count / 3; return g.index!.count / 3; };
who.forEach((w, i) => {
  const x = (i - (who.length - 1) / 2) * gap;
  if (w === 'elephant') { const e = new Elephant(...BEAST.Carthage!, level); for (let k = 0; k < 60; k++) e.pose(f('speed', 0), f('step', 0.9), 'walk', 0, 0.03); e.root.position.x = x; e.root.rotation.y = turn; s.add(e.root); console.warn('triangles of', w, count(e.mesh.geometry)); return; }
  if (w.startsWith('horse')) { const h = new Steed(w === 'horse' ? OUR_HORSE : w.includes('.') ? foeHorse(w.split('.')[1]!) : dressOf(Object.fromEntries(w.slice(6).split(/[+ ]/).map((id) => [itemById(id)!.slot, id])), w.slice(6).split(/[+ ]/)).horse, level); for (let k = 0; k < 60; k++) h.pose(f('speed', 0), f('step', 0.9), 0, 0.03); h.root.position.x = x; h.root.rotation.y = turn; s.add(h.root); console.warn('triangles of', w, count(h.mesh.geometry)); return; }
  const l = w === 'hero' ? dressOf({}, []).look : w === 'legion' ? LEGION : w === 'archer' ? ARCHER : w === 'rider' ? RIDER : w.startsWith('king') ? kingLook(+w.slice(4)) : w.startsWith('~') ? dressOf(Object.fromEntries(w.slice(1).split(/[+ ]/).map((id) => [itemById(id)!.slot, id])), w.slice(1).split(/[+ ]/)).look : w.includes('.') ? foeLook(w.split('.')[0]!, w.split('.')[1]! as Kind, +(w.split('.')[2] ?? 0)) : BOSS_LOOK[w]!;
  const m = new Man(l, level); for (let k = 0; k < 90; k++) m.pose({ act, t: f('t', 0.2), dur: f('dur', 0.4), speed: f('speed', 0), step: f('step', 0.9), mounted: q.has('ride'), guard: false, big: l.wide > 1.15 }, 0.03);
  if (q.has('ride')) { const h = new Steed(OUR_HORSE); for (let k = 0; k < 60; k++) h.pose(f('speed', 0), f('step', 0.9), 0, 0.03); h.root.position.x = x; h.root.rotation.y = turn; s.add(h.root); m.root.position.y = 0.62; }
  m.root.position.x = x; m.root.rotation.y = turn; s.add(m.root); console.warn('triangles of', w, count(m.mesh.geometry));
});
const high = f('h', 2.3), mid = f('y', 1.02), cam = new THREE.PerspectiveCamera(28, innerWidth / innerHeight, 0.1, 100), d = high / 2 / Math.tan((14 * Math.PI) / 180);
cam.position.set(f('x', 0), mid + f('up', 0.25), d); cam.lookAt(f('x', 0), mid, 0);
r.render(s, cam); console.warn('triangles of all', tri); (window as never as { ready: boolean }).ready = true;
