import * as THREE from 'three';
import { Rng } from '../sim/math';
import { GATE_HW, WALL_H } from '../sim/tuning';
import type { Box, Ring } from '../sim/types';
import type { World } from '../sim/world';
import { ball, Builder, cone, cube, disc, plate, ring as torus, rod } from './build';
import { canvasTexture, paint } from './material';
import type { Style } from './themes';

interface Skin { wall: number; dark: number; roof: number; trim: number; wood: number; flag: number; mark: number; round: boolean; logs: boolean }
export const SKIN: Record<Style, Skin> = {
  wood: { wall: 0x8a6238, dark: 0x5e4024, roof: 0x6d5a34, trim: 0xb58a4c, wood: 0x7a5230, flag: 0x3f5a34, mark: 0xe8dcc0, round: false, logs: true },
  stone: { wall: 0xa9a59a, dark: 0x7d7a72, roof: 0x3f6b8a, trim: 0xd9a441, wood: 0x6b4426, flag: 0x2456a8, mark: 0xf0d060, round: true, logs: false },
  sand: { wall: 0xe2be85, dark: 0xb98f58, roof: 0x2f8f9a, trim: 0xf0c040, wood: 0x8a5c30, flag: 0x1f7f8c, mark: 0xffd75a, round: false, logs: false },
  marble: { wall: 0xece7dc, dark: 0xc4bcae, roof: 0xb5532f, trim: 0xe0ac3c, wood: 0x7a5230, flag: 0x1d3f8f, mark: 0xffffff, round: true, logs: false },
  snow: { wall: 0x6f5640, dark: 0x4a382a, roof: 0x5a4a3a, trim: 0xa83a2a, wood: 0x5e4630, flag: 0x7a2018, mark: 0xf4ead4, round: false, logs: true },
  rome: { wall: 0xe6d8bc, dark: 0xb9a585, roof: 0xb84a28, trim: 0xe0ac3c, wood: 0x7a4a26, flag: 0xa8171c, mark: 0xf2c14a, round: true, logs: false },
  dark: { wall: 0x4d4650, dark: 0x332d38, roof: 0x7a1c18, trim: 0xc9402a, wood: 0x3a2a24, flag: 0x1a1218, mark: 0xff5a2a, round: true, logs: false },
  steppe: { wall: 0xb98a55, dark: 0x8a6238, roof: 0x7a2f3f, trim: 0xe8b84a, wood: 0x7a5230, flag: 0x6a2348, mark: 0xffd060, round: false, logs: false },
};

let bricks: THREE.Texture | null = null, planks: THREE.Texture | null = null;
export const brickMap = (): THREE.Texture => (bricks ??= canvasTexture(256, (c, s) => {
  c.fillStyle = '#b9b4aa'; c.fillRect(0, 0, s, s);
  const r = new Rng(3), rows = 6, h = s / rows;
  for (let y = 0; y < rows; y++) for (let x = 0; x < 4; x++) {
    const w = s / 4, ox = (y % 2) * w * 0.5, v = 214 + r.range(-26, 34);
    for (const dx of [0, -s]) { c.fillStyle = `rgb(${v},${v - 2},${v - 6})`; c.fillRect(x * w + ox + dx + 1.5, y * h + 1.5, w - 3, h - 3); c.fillStyle = 'rgba(255,255,255,.28)'; c.fillRect(x * w + ox + dx + 1.5, y * h + 1.5, w - 3, 3); c.fillStyle = 'rgba(0,0,0,.16)'; c.fillRect(x * w + ox + dx + 1.5, y * h + h - 5, w - 3, 3.5); }
  }
  for (let i = 0; i < 900; i++) { c.fillStyle = r.chance(0.5) ? 'rgba(0,0,0,.06)' : 'rgba(255,255,255,.08)'; c.fillRect(r.range(0, s), r.range(0, s), r.range(1, 5), r.range(1, 5)); }
}, 0.32));
export const plankMap = (): THREE.Texture => (planks ??= canvasTexture(256, (c, s) => {
  const r = new Rng(5);
  for (let x = 0; x < 8; x++) { const v = 205 + r.range(-35, 40); c.fillStyle = `rgb(${v},${v - 4},${v - 10})`; c.fillRect((x * s) / 8, 0, s / 8, s); c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect((x * s) / 8, 0, 2, s); for (let i = 0; i < 16; i++) { c.fillStyle = 'rgba(60,30,10,.12)'; c.fillRect((x * s) / 8 + r.range(3, s / 8 - 3), r.range(0, s), 1.5, r.range(20, 90)); } }
}, 0.4));

export interface GateView { leaves: THREE.Object3D[]; fall: number }
export interface CastleView { group: THREE.Group; gates: GateView[]; flames: THREE.Vector3[]; flags: THREE.ShaderMaterial[]; pole: THREE.Group; cloth: THREE.Mesh; tick(t: number): void }

export function flagMaterial(c: number, mark: number, eagle = false): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide, fog: true, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), t: { value: 0 }, c: { value: new THREE.Color(c) }, m: { value: new THREE.Color(mark) }, e: { value: eagle ? 1 : 0 } },
    vertexShader: `varying vec2 q; varying float s; uniform float t;\n#include <fog_pars_vertex>\nvoid main(){ q=uv; vec3 p=position; float k=uv.x; float a=t*5.+position.y*.8-uv.x*5.; p.z+=sin(a)*.22*k; s=.82+.24*cos(a)*k; vec4 mvPosition=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}`,
    fragmentShader: `varying vec2 q; varying float s; uniform vec3 c, m; uniform float e;\n#include <common>\n#include <fog_pars_fragment>
      void main(){ vec2 p=q-.5; float b=step(.43,max(abs(p.x),abs(p.y))); float d=length(p); float r=smoothstep(.02,.0,abs(d-.27)-.02);
      float w=smoothstep(.012,.0,abs(p.y-.02-.35*abs(p.x)+1.1*p.x*p.x)-.05*(1.-abs(p.x)*3.))*step(abs(p.x),.24); float bd=smoothstep(.01,.0,length(p*vec2(2.2,1.))-.11);
      float x=smoothstep(.012,.0,abs(abs(p.x)-abs(p.y))-.03)*step(d,.25);
      float k=max(max(b,r),e>.5?max(w,bd):x); gl_FragColor=vec4(mix(c,m,k)*s,1.);\n#include <colorspace_fragment>\n#include <fog_fragment>\n}`,
  });
}

export function buildCastle(w: World, style: Style, own: boolean, flagColor?: number): CastleView {
  const k = flagColor === undefined ? SKIN[style] : { ...SKIN[style], flag: flagColor }, group = new THREE.Group(), stone = new Builder(), wood = new Builder(), plain = new Builder(), rng = new Rng(21);
  const flames: THREE.Vector3[] = [], flags: THREE.ShaderMaterial[] = [], gates: GateView[] = [];
  const flagM = flagMaterial(k.flag, k.mark, style === 'rome'); flags.push(flagM);
  const flagG = new THREE.PlaneGeometry(1, 1, 10, 5); flagG.translate(0.5, 0, 0);
  const flag = (x: number, y: number, z: number, sx: number, sy: number, yaw = 0) => { const m = new THREE.Mesh(flagG, flagM); m.position.set(x, y, z); m.scale.set(sx, sy, 1); m.rotation.y = yaw; group.add(m); plain.add(rod(1, 6), k.wood, [x, y - 0.6, z], [0, 0, 0], [0.05, sy + 1.6, 0.05]); plain.add(ball(8, 6), k.trim, [x, y + sy / 2 + 0.25, z], [0, 0, 0], 0.11, { metal: 0.9, rough: 0.3 }); };
  const torch = (x: number, y: number, z: number) => { plain.add(cone(6), 0x4a2c18, [x, y - 0.3, z], [Math.PI, 0, 0], [0.09, 0.6, 0.09]); plain.add(ball(6, 5), 0xffa030, [x, y + 0.05, z], [0, 0, 0], [0.1, 0.16, 0.1], { glow: 3 }); flames.push(new THREE.Vector3(x, y + 0.1, z)); };
  /** Hanging cloth on a wall. */
  const drape = (x: number, y: number, z: number, h: number, yaw: number) => { const s = Math.sin(yaw), c = Math.cos(yaw); plain.add(cube(), k.flag, [x, y, z], [0, yaw, 0], [1.5, h, 0.05]); plain.add(cube(), k.trim, [x, y + h / 2, z], [0, yaw, 0], [1.8, 0.12, 0.12], { metal: 0.8, rough: 0.35 }); plain.add(cube(), k.mark, [x + s * 0.035, y + 0.15, z + c * 0.035], [0, yaw, Math.PI / 4], [0.6, 0.6, 0.03]); plain.add(cube(), k.flag, [x + s * 0.05, y + 0.15, z + c * 0.05], [0, yaw, Math.PI / 4], [0.36, 0.36, 0.03]); plain.add(cone(4), k.flag, [x, y - h / 2 - 0.3, z], [Math.PI, Math.PI / 4 + yaw, 0], [0.95, 0.6, 0.06]); };

  const wallBox = (b: Box, out: number) => {
    const lx = b.x1 - b.x0, lz = b.z1 - b.z0, alongX = lx > lz, len = alongX ? lx : lz, cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2;
    if (k.logs) {
      const n = Math.round(len / 0.62);
      for (let i = 0; i < n; i++) { const t = -len / 2 + (i + 0.5) * (len / n), h = WALL_H + 0.9 + rng.range(-0.25, 0.35), c = new THREE.Color(k.wall).multiplyScalar(rng.range(0.78, 1.12)).getHex(), x = alongX ? cx + t : cx + out * 0.75, z = alongX ? cz + out * 0.75 : cz + t; wood.add(rod(0.94, 7), c, [x, h / 2, z], [0, i, 0], [0.36, h, 0.36]); wood.add(cone(7), k.trim, [x, h + 0.32, z], [0, i, 0], [0.34, 0.66, 0.34]); if (style === 'snow') plain.add(cone(7), 0xf6faff, [x, h + 0.4, z], [0, 0, 0], [0.3, 0.56, 0.3]); }
      wood.add(cube(), k.dark, [cx, WALL_H - 0.12, cz], [0, 0, 0], alongX ? [len, 0.24, 2.1] : [2.1, 0.24, len]);
      wood.add(cube(), k.dark, [cx + (alongX ? 0 : -out * 0.2), WALL_H * 0.5, cz + (alongX ? -out * 0.2 : 0)], [0, 0, 0], alongX ? [len, WALL_H, 1.3] : [1.3, WALL_H, len]);
      return;
    }
    stone.add(cube(), k.wall, [cx, WALL_H / 2, cz], [0, 0, 0], [lx, WALL_H, lz]);
    stone.add(cube(), k.dark, [cx, 0.45, cz], [0, 0, 0], [lx + 0.35, 0.9, lz + 0.35]);
    stone.add(cube(), k.dark, [cx, WALL_H - 0.1, cz], [0, 0, 0], [lx + 0.3, 0.3, lz + 0.3]);
    const n = Math.floor(len / 1.9);
    for (let i = 0; i < n; i++) { const t = -len / 2 + (i + 0.5) * (len / n), x = alongX ? cx + t : cx + out * 0.95, z = alongX ? cz + out * 0.95 : cz + t; stone.add(cube(), k.wall, [x, WALL_H + 0.55, z], [0, 0, 0], alongX ? [1.1, 1.1, 0.5] : [0.5, 1.1, 1.1]); if (style === 'sand' || style === 'steppe') stone.add(cone(4), k.wall, [x, WALL_H + 1.3, z], [0, Math.PI / 4, 0], [0.6, 0.5, 0.6]); }
    for (let i = 1; i < len / 11; i++) { const t = -len / 2 + i * 11, x = alongX ? cx + t : cx + out * 1.35, z = alongX ? cz + out * 1.35 : cz + t; if (Math.abs(x) > GATE_HW + 5) stone.add(cube(), k.dark, [x, WALL_H / 2 - 0.2, z], [0, 0, 0], alongX ? [1.2, WALL_H - 0.4, 0.7] : [0.7, WALL_H - 0.4, 1.2]); }
  };
  const tower = (x: number, z: number, r: number, h: number, top: 'roof' | 'open') => {
    if (k.logs) {
      for (let i = 0; i < 4; i++) wood.add(rod(0.9, 7), k.wall, [x + (i % 2 ? r : -r) * 0.8, h / 2, z + (i > 1 ? r : -r) * 0.8], [0, 0, 0], [0.32, h, 0.32]);
      wood.add(cube(), k.dark, [x, h * 0.3, z], [0, 0, 0], [r * 1.7, h * 0.6, r * 1.7]); wood.add(cube(), k.wall, [x, h * 0.66, z], [0, 0, 0], [r * 2.3, 0.3, r * 2.3]);
      for (const s of [1, -1]) { wood.add(cube(), k.trim, [x + s * r * 1.1, h * 0.66 + 0.6, z], [0, 0, 0], [0.12, 1, r * 2.3]); wood.add(cube(), k.trim, [x, h * 0.66 + 0.6, z + s * r * 1.1], [0, 0, 0], [r * 2.3, 1, 0.12]); }
      wood.add(cone(4), k.roof, [x, h + 0.9, z], [0, Math.PI / 4, 0], [r * 2, 2.2, r * 2]); if (style === 'snow') plain.add(cone(4), 0xf6faff, [x, h + 1.15, z], [0, Math.PI / 4, 0], [r * 1.8, 1.95, r * 1.8]);
      return;
    }
    const body = k.round ? rod(0.92, 18) : cube(), s = k.round ? r : r * 1.8;
    stone.add(body, k.wall, [x, h / 2, z], [0, 0, 0], [s, h, s]); stone.add(body, k.dark, [x, 0.6, z], [0, 0, 0], [s * 1.1, 1.2, s * 1.1]);
    stone.add(k.round ? rod(1.0, 18) : cube(), k.wall, [x, h + 0.35, z], [0, 0, 0], [s * 1.12, 0.9, s * 1.12]); stone.add(k.round ? rod(1.12, 18) : cube(), k.dark, [x, h - 0.3, z], [0, 0, 0], [s * 1.02, 0.5, s * 1.02]);
    if (top === 'roof' && k.round) { plain.add(cone(18), k.roof, [x, h + 2.6, z], [0, 0, 0], [s * 1.32, 3.8, s * 1.32], { rough: 0.75 }); plain.add(ball(8, 6), k.trim, [x, h + 4.6, z], [0, 0, 0], 0.2, { metal: 0.9, rough: 0.3 }); }
    else for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2, q = k.round ? r * 1.02 : r * 0.92; const px = k.round ? Math.cos(a) * q : [1, 1, 1, 0, -1, -1, -1, 0][i]! * q, pz = k.round ? Math.sin(a) * q : [-1, 0, 1, 1, 1, 0, -1, -1][i]! * q; stone.add(cube(), k.wall, [x + px, h + 1.2, z + pz], [0, k.round ? -a : 0, 0], [0.62, 0.95, 0.62]); }
    for (let i = 0; i < 2; i++) for (const a of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) plain.add(cube(), 0x1c1512, [x + Math.sin(a) * (k.round ? r * 0.97 : r * 0.89), h * (0.45 + i * 0.25), z + Math.cos(a) * (k.round ? r * 0.97 : r * 0.89)], [0, a, 0], [0.24, 0.95, 0.12]);
  };

  const walls = w.boxes.filter((b) => !b.low && b.h === WALL_H);
  w.m.rings.forEach((r: Ring, i) => {
    const b = walls.slice(i * 5, i * 5 + 5), big = i > 0 ? 1.15 : 1;
    wallBox(b[0]!, -1); wallBox(b[1]!, -1); wallBox(b[2]!, -1); wallBox(b[3]!, 1); wallBox(b[4]!, 1);
    for (const s of [1, -1]) {
      tower(s * r.hw, r.z0, 2.3 * big, 9 * big, 'roof'); tower(s * r.hw, r.z1, 2.3 * big, 8.4 * big, 'roof');
      tower(s * (GATE_HW + 1.9), r.z0, 1.75, 8.6 * big, 'open');
      flag(s * (GATE_HW + 1.9), 11.4 * big, r.z0, 2.6, 1.5, own ? Math.PI : 0);
      if (!k.logs) drape(s * (GATE_HW + 6), 3.5, r.z0 - 1.45, 2.6, Math.PI);
      torch(s * (GATE_HW + 0.1), 3.1, r.z0 - 1.9); torch(s * (GATE_HW + 0.1), 3.1, r.z0 + 1.9);
    }
    // The arch above the gate.
    const m = k.logs ? wood : stone;
    m.add(cube(), k.dark, [0, WALL_H + 0.35, r.z0], [0, 0, 0], [GATE_HW * 2 + 1, 1.5, 2.6]); m.add(cube(), k.wall, [0, WALL_H + 1.3, r.z0], [0, 0, 0], [GATE_HW * 2 + 1.4, 0.5, 3]);
    for (let j = -2; j <= 2; j++) m.add(cube(), k.wall, [j * 1.7, WALL_H + 1.95, r.z0 - 1.1], [0, 0, 0], [0.9, 0.9, 0.5]);
    plain.add(plate('sign', [[-1, 0.5], [1, 0.5], [0.8, -0.3], [0, -0.8], [-0.8, -0.3]], 0.12), k.trim, [0, WALL_H + 0.55, r.z0 - 1.42], [0, 0, 0], 0.95, { metal: 0.85, rough: 0.35 });
    plain.add(plate('sign2', [[-0.7, 0.34], [0.7, 0.34], [0.55, -0.2], [0, -0.55], [-0.55, -0.2]], 0.14), k.flag, [0, WALL_H + 0.55, r.z0 - 1.46], [0, 0, 0], 0.95);
    // Two doors with iron bands.
    const leaves = [1, -1].map((s) => {
      const d = new Builder();
      for (let j = 0; j < 6; j++) d.add(cube(), new THREE.Color(k.wood).multiplyScalar(j % 2 ? 0.86 : 1.06).getHex(), [-s * (0.33 + j * 0.655), 2.45, 0], [0, 0, 0], [0.63, 4.9, 0.32]);
      for (const y of [0.7, 2.45, 4.2]) { d.add(cube(), 0x3a3a40, [-s * GATE_HW / 2, y, 0], [0, 0, 0], [GATE_HW - 0.1, 0.32, 0.44], { metal: 0.7, rough: 0.45 }); for (let j = 0; j < 6; j++) d.add(ball(6, 5), 0x6a6a72, [-s * (0.33 + j * 0.655), y, -0.24], [0, 0, 0], 0.08, { metal: 0.8, rough: 0.35 }); }
      d.add(torus(0.18), k.trim, [-s * (GATE_HW - 0.5), 2.3, -0.32], [0, 0, 0], 0.24, { metal: 0.9, rough: 0.3 });
      const mesh = new THREE.Mesh(d.build(true), paint({ map: plankMap() })); mesh.castShadow = mesh.receiveShadow = true;
      const hinge = new THREE.Group(); hinge.position.set(s * GATE_HW, 0, r.z0); hinge.add(mesh); group.add(hinge);
      return hinge;
    });
    gates.push({ leaves, fall: 0 });
  });

  // The keep at the back.
  const last = w.m.rings[w.m.rings.length - 1]!, kz = last.z1 - 6, front = last.z1 - 12;
  if (k.logs) {
    wood.add(cube(), k.wall, [0, 2.6, kz], [0, 0, 0], [20, 5.2, 12]);
    for (let i = 0; i <= 10; i++) if (i !== 5) wood.add(rod(0.9, 7), k.trim, [-10 + i * 2, 2.8, front], [0, 0, 0], [0.26, 5.6, 0.26]);
    for (const s of [1, -1]) { wood.add(cube(), k.roof, [0, 7.6, kz + s * 3.3], [s * 0.72, 0, 0], [22, 0.4, 9.4]); if (style === 'snow') plain.add(cube(), 0xf6faff, [0, 7.9, kz + s * 3.3], [s * 0.72, 0, 0], [21.6, 0.3, 9]); for (const e of [1, -1]) wood.add(cube(), k.trim, [s * 10.6, 10.9, kz + e * 0.9], [e * 0.72 + Math.PI, 0, 0], [0.4, 0.4, 4]); }
    for (const s of [1, -1]) plain.add(ball(10, 8), k.trim, [s * 3, 4.2, front - 0.25], [0, 0, 0], [0.7, 0.7, 0.15]);
  } else if (style === 'marble' || style === 'rome') {
    for (let i = 0; i < 3; i++) stone.add(cube(), k.wall, [0, 0.3 + i * 0.5, kz], [0, 0, 0], [21.5 - i, 0.5, 12.6 - i * 0.2]);
    stone.add(cube(), k.dark, [0, 4.8, kz + 1], [0, 0, 0], [17, 7, 9]);
    for (let i = 0; i < 7; i++) { const x = -9 + i * 3; plain.add(rod(0.86, 14), 0xf6f1e6, [x, 4.8, front + 0.7], [0, 0, 0], [0.62, 6.8, 0.62], { rough: 0.55 }); plain.add(cube(), 0xf6f1e6, [x, 8.25, front + 0.7], [0, 0, 0], [1.5, 0.4, 1.5]); plain.add(cube(), 0xf6f1e6, [x, 1.55, front + 0.7], [0, 0, 0], [1.5, 0.35, 1.5]); }
    stone.add(cube(), k.wall, [0, 8.95, kz], [0, 0, 0], [21, 1.1, 12.6]); plain.add(cube(), k.trim, [0, 8.95, front - 0.35], [0, 0, 0], [18, 0.35, 0.08], { metal: 0.9, rough: 0.3 });
    plain.add(plate('gable', [[-10.8, 0], [10.8, 0], [0, 3.6]], 12.4, 0), k.wall, [0, 9.5, kz], [0, 0, 0]);
    for (const s of [1, -1]) plain.add(cube(), k.roof, [s * 5.5, 11.5, kz], [0, 0, -s * 0.322], [11.7, 0.35, 13.2], { rough: 0.8 });
    plain.add(torus(0.12), k.trim, [0, 10.9, front - 0.3], [0, 0, 0], [1.1, 1.1, 1], { metal: 0.9, rough: 0.3 });
  } else if (style === 'sand') {
    for (let i = 0; i < 5; i++) stone.add(cube(), i % 2 ? k.dark : k.wall, [0, 1.3 + i * 2.5, kz], [0, 0, 0], [20 - i * 3.4, 2.6, 12 - i * 1.9]);
    plain.add(cone(4), k.trim, [0, 14.6, kz], [0, Math.PI / 4, 0], [2.6, 3, 2.6], { metal: 0.9, rough: 0.3 });
    for (const s of [1, -1]) { stone.add(cone(4), k.wall, [s * 6, 5, front - 0.6], [0, Math.PI / 4, 0], [0.8, 10, 0.8]); plain.add(cone(4), k.trim, [s * 6, 9.6, front - 0.6], [0, Math.PI / 4, 0], [0.24, 1.1, 0.24], { metal: 0.9, rough: 0.3 }); }
  } else {
    stone.add(cube(), k.wall, [0, 5, kz], [0, 0, 0], [20, 10, 12]); stone.add(cube(), k.dark, [0, 0.8, kz], [0, 0, 0], [20.6, 1.6, 12.6]); stone.add(cube(), k.wall, [0, 12, kz + 1], [0, 0, 0], [10, 6, 8]);
    for (let i = 0; i < 9; i++) stone.add(cube(), k.wall, [-9.3 + i * 2.33, 10.5, front + 0.3], [0, 0, 0], [1.2, 1.1, 0.6]);
    for (const s of [1, -1]) { tower(s * 9.5, front + 0.6, 1.9, 13, 'roof'); drape(s * 5.4, 5.6, front - 0.1, 4.6, Math.PI); }
  }
  plain.add(cube(), 0x2a1a12, [0, 2.3, front - 0.05], [0, 0, 0], [3.4, 4.6, 0.2]); if (!k.logs) plain.add(disc(20), 0x2a1a12, [0, 4.5, front - 0.05], [Math.PI / 2, 0, 0], [1.7, 0.2, 1.7]);
  for (const s of [1, -1]) { torch(s * 2.6, 3.2, front - 0.5); plain.add(cube(), k.trim, [s * 1.85, 2.4, front - 0.12], [0, 0, 0], [0.3, 4.8, 0.3], { metal: 0.6, rough: 0.5 }); }

  // Things along the walls: crates, barrels, hay, tents.
  const decor = (r: Ring, inner: boolean) => {
    for (const s of [1, -1]) for (let z = r.z0 + 5; z < r.z1 - 4; z += 5.2) {
      const x = s * (r.hw - 2.9), q = rng.int(4); if (inner && Math.abs(x) < 13 && z > r.z1 - 16) continue;
      if (q === 0) { wood.add(cube(), k.wood, [x, 0.55, z], [0, 0.2, 0], [1.1, 1.1, 1.1]); wood.add(cube(), k.dark, [x, 1.5, z + 0.1], [0, 0.6, 0], [0.8, 0.8, 0.8]); wood.add(cube(), k.wood, [x + s * 0.2, 0.45, z + 1.2], [0, 0, 0], [0.9, 0.9, 0.9]); }
      else if (q === 1) for (let i = 0; i < 3; i++) { const bx = x + (i === 1 ? 0.5 : -0.3) * s, bz = z + i * 0.85; wood.add(rod(1, 12), 0x7a4a26, [bx, 0.6, bz], [0, 0, 0], [0.42, 1.2, 0.42]); for (const y of [0.25, 0.95]) plain.add(torus(0.08), 0x44444a, [bx, y, bz], [Math.PI / 2, 0, 0], [0.43, 0.43, 0.5], { metal: 0.7, rough: 0.4 }); }
      else if (q === 2 && k.logs) { plain.add(cone(7), 0xcbb68a, [x - s * 0.2, 1.7, z], [0, 0, 0], [2, 3.4, 2]); plain.add(cone(4), 0x2a1a12, [x - s * 1.55, 0.85, z], [0, 0, 0], [0.5, 1.7, 0.5]); }
      else if (q === 3) { plain.add(rod(1, 14), 0xd9b24e, [x, 0.6, z], [0, 0, Math.PI / 2], [0.7, 1.4, 0.7]); plain.add(rod(1, 14), 0xc49c3c, [x, 0.6, z + 1.5], [Math.PI / 2, 0, 0.4], [0.62, 1.2, 0.62]); }
    }
  };
  w.m.rings.forEach((r, i) => decor(r, i === w.m.rings.length - 1));
  // Sharp stakes on the field.
  for (const b of w.boxes) if (b.low) {
    const n = Math.round((b.x1 - b.x0) / 0.7), z = (b.z0 + b.z1) / 2;
    wood.add(rod(1, 7), 0x6b4426, [(b.x0 + b.x1) / 2, 0.62, z], [0, 0, Math.PI / 2], [0.13, b.x1 - b.x0, 0.13]);
    for (let i = 0; i <= n; i++) { const x = b.x0 + (i / n) * (b.x1 - b.x0), s = i % 2 ? 1 : -1; wood.add(rod(0.85, 6), 0x8a6238, [x, 0.6, z], [s * 0.75, 0, 0], [0.09, 1.9, 0.09]); wood.add(cone(6), 0xd8b98a, [x, 1.42, z + s * 0.76], [s * 0.75, 0, 0], [0.085, 0.42, 0.085]); }
  }
  for (const [b, map] of [[stone, brickMap()], [wood, plankMap()], [plain, null]] as const) {
    if (!b.parts.length) continue;
    const m = new THREE.Mesh(b.build(true), paint(map ? { map } : {}));
    m.castShadow = m.receiveShadow = true;
    group.add(m);
  }

  // The flag of the castle, which the winner changes.
  const pole = new THREE.Group(), pb = new Builder();
  pb.add(rod(0.8, 10), 0x8a6238, [0, 4, 0], [0, 0, 0], [0.12, 8, 0.12]); pb.add(ball(10, 8), 0xe0ac3c, [0, 8.1, 0], [0, 0, 0], 0.22, { metal: 0.9, rough: 0.3 }); pb.add(disc(16), k.dark, [0, 0.12, 0], [0, 0, 0], [1.1, 0.24, 1.1]);
  const pm = new THREE.Mesh(pb.build(true), paint()); pm.castShadow = true; pole.add(pm);
  const clothM = flagMaterial(k.flag, k.mark, style === 'rome'); flags.push(clothM);
  const cloth = new THREE.Mesh(flagG, clothM); cloth.scale.set(3.4, 2.1, 1); cloth.position.y = 6.7; cloth.rotation.y = Math.PI; pole.add(cloth);
  pole.position.set(own ? 5 : 0, 0, last.z1 - 17); if (own) pole.position.z = last.z1 - 14;
  group.add(pole);
  return { group, gates, flames, flags, pole, cloth, tick: (t) => { for (const f of flags) f.uniforms.t!.value = t; } };
}
