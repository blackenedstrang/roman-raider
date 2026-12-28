import * as THREE from 'three';
import { ball, Builder, cone, cube, disc, gem, ring, rod } from './build';
import { paint } from './material';
import { plankMap } from './castle';

const GOLD = { metal: 0.95, rough: 0.25 }, IRON = { metal: 0.75, rough: 0.4 };
const mesh = (b: Builder, wood = false): THREE.Mesh => { const m = new THREE.Mesh(b.build(true), paint(wood ? { map: plankMap() } : {})); m.castShadow = m.receiveShadow = true; return m; };
const wheel = (b: Builder, x: number, y: number, z: number, r: number) => { b.add(ring(0.13), 0x5e4024, [x, y, z], [0, Math.PI / 2, 0], [r, r, r * 1.3]); b.add(disc(10), 0x3a3a40, [x, y, z], [0, 0, Math.PI / 2], [r * 0.22, 0.32, r * 0.22], IRON); for (let i = 0; i < 4; i++) b.add(cube(), 0x7a5230, [x, y, z], [(i * Math.PI) / 4, 0, 0], [0.09, r * 1.9, 0.11]); };

export function makeChest(): { group: THREE.Group; lid: THREE.Object3D } {
  const group = new THREE.Group(), a = new Builder(), l = new Builder();
  a.add(cube(), 0x8a4a22, [0, 0.36, 0], [0, 0, 0], [1.25, 0.72, 0.82]); a.add(cube(), 0xffc83a, [0, 0.7, 0], [0, 0, 0], [1.08, 0.08, 0.66], { ...GOLD, glow: 0.6 });
  for (const x of [-0.5, 0, 0.5]) a.add(cube(), 0xe0ac3c, [x, 0.36, 0], [0, 0, 0], [0.12, 0.76, 0.87], GOLD);
  l.add(rod(1, 16), 0x9a5628, [0, 0, 0.41], [0, 0, Math.PI / 2], [0.42, 1.25, 0.42]);
  for (const x of [-0.5, 0, 0.5]) l.add(rod(1, 16), 0xe0ac3c, [x, 0, 0.41], [0, 0, Math.PI / 2], [0.45, 0.12, 0.45], GOLD);
  l.add(cube(), 0xffd75a, [0, -0.02, 0.86], [0, 0, 0], [0.26, 0.3, 0.1], { ...GOLD, glow: 0.3 });
  const lid = new THREE.Group(); lid.add(mesh(l)); lid.position.set(0, 0.72, -0.41); group.add(mesh(a), lid);
  return { group, lid };
}
export function makePot(): THREE.Object3D { const b = new Builder(); b.add(ball(14, 10), 0xc0451f, [0, 0.62, 0], [0, 0, 0], [0.46, 0.6, 0.46], { rough: 0.6 }); b.add(rod(0.8, 12), 0xa53a1a, [0, 1.2, 0], [0, 0, 0], [0.24, 0.32, 0.24]); b.add(ring(0.2), 0x2a1a12, [0, 0.74, 0], [Math.PI / 2, 0, 0], [0.45, 0.45, 0.6]); b.add(ball(8, 6), 0xff9a20, [0, 1.36, 0], [0, 0, 0], [0.16, 0.2, 0.16], { glow: 3 }); for (const s of [1, -1]) b.add(ring(0.16), 0xa53a1a, [0.38 * s, 1.0, 0], [0, 0, 0], [0.16, 0.22, 0.2]); return mesh(b); }
export function makeRam(): { group: THREE.Group; beam: THREE.Object3D } {
  const b = new Builder(), h = new Builder();
  for (const s of [1, -1]) for (const z of [-1.7, 1.7]) { b.add(rod(0.9, 8), 0x6b4426, [s * 1.1, 1.7, z], [0, 0, s * 0.2], [0.15, 3.4, 0.15]); wheel(b, s * 1.45, 0.6, z, 0.6); }
  for (const s of [1, -1]) { b.add(cube(), 0x7a5230, [s * 1.15, 0.8, 0], [0, 0, 0], [0.2, 0.25, 4.6]); b.add(cube(), 0x9a2a20, [s * 0.85, 3.35, 0], [0, 0, -s * 0.72], [2.2, 0.14, 5]); }
  b.add(cube(), 0xe0ac3c, [0, 4.05, 0], [0, 0, 0], [0.24, 0.2, 5.1], GOLD);
  h.add(rod(0.95, 12), 0x5e4024, [0, 0, 0], [Math.PI / 2, 0, 0], [0.36, 5.6, 0.36]); h.add(ball(12, 9), 0x8d8a92, [0, 0.03, 2.95], [0, 0, 0], [0.5, 0.52, 0.62], IRON);
  for (const s of [1, -1]) { h.add(ring(0.24, 4.4), 0xe0ac3c, [0.48 * s, 0.1, 2.8], [0, Math.PI / 2, 0], [0.32, 0.32, 0.4], GOLD); h.add(ball(6, 5), 0xff7020, [0.24 * s, 0.22, 3.42], [0, 0, 0], 0.08, { glow: 2 }); }
  for (const z of [-1.5, 0, 1.5]) h.add(ring(0.12), 0x3a3a40, [0, 0, z], [0, 0, 0], [0.38, 0.38, 0.7], IRON);
  const group = new THREE.Group(), beam = mesh(h, true); beam.position.y = 1.65; group.add(mesh(b, true), beam);
  return { group, beam };
}
export function makeCatapult(color: number): { group: THREE.Group; arm: THREE.Object3D } {
  const b = new Builder(), h = new Builder();
  for (const s of [1, -1]) { b.add(cube(), 0x6b4426, [s * 0.95, 0.85, 0], [0, 0, 0], [0.26, 0.32, 4.2]); b.add(cube(), 0x7a5230, [s * 0.95, 1.9, 0.5], [0.3, 0, 0], [0.24, 2.3, 0.28]); b.add(cube(), 0x7a5230, [s * 0.95, 1.7, 1.2], [-0.5, 0, 0], [0.2, 2.2, 0.22]); for (const z of [-1.5, 1.5]) wheel(b, s * 1.3, 0.62, z, 0.62); b.add(cube(), color, [s * 1.1, 1.45, 0.4], [0, 0, 0], [0.05, 0.9, 1]); }
  b.add(rod(1, 10), 0x5e4024, [0, 2.9, 0.95], [0, 0, Math.PI / 2], [0.17, 2.2, 0.17]); b.add(rod(1, 10), 0xcbb68a, [0, 1.05, 0], [0, 0, Math.PI / 2], [0.26, 1.7, 0.26]);
  h.add(rod(0.8, 8), 0x8a6238, [0, 1.65, 0], [0, 0, 0], [0.15, 3.3, 0.15]); h.add(ball(12, 8), 0x5e4024, [0, 3.35, -0.12], [0, 0, 0], [0.5, 0.34, 0.5]); h.add(ball(10, 8), 0x77726c, [0, 3.45, -0.3], [0, 0, 0], 0.4);
  const group = new THREE.Group(), arm = mesh(h, true); arm.position.set(0, 1.05, 0); group.add(mesh(b, true), arm);
  return { group, arm };
}
export function makeBallista(): { group: THREE.Group; head: THREE.Object3D } {
  const b = new Builder(), h = new Builder();
  for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + 0.5; b.add(rod(0.8, 8), 0x6b4426, [Math.sin(a) * 0.5, 0.6, Math.cos(a) * 0.5], [-0.65 * Math.cos(a), 0, 0.65 * Math.sin(a)], [0.09, 1.5, 0.09]); }
  b.add(disc(12), 0xe0ac3c, [0, 1.2, 0], [0, 0, 0], [0.26, 0.12, 0.26], GOLD);
  h.add(cube(), 0x7a5230, [0, 0.1, 0.1], [0, 0, 0], [0.24, 0.22, 2.6]); h.add(cube(), 0xe0ac3c, [0, 0.23, 0.1], [0, 0, 0], [0.08, 0.05, 2.5], GOLD);
  for (const s of [1, -1]) { h.add(cube(), 0xa8231c, [s * 0.42, 0.25, 0.95], [0, 0, 0], [0.26, 0.85, 0.26]); h.add(rod(0.6, 8), 0x8a6238, [s * 1.0, 0.25, 0.72], [0, 0.35 * s, -Math.PI / 2 * s], [0.08, 1.2, 0.08]); h.add(rod(1, 5), 0xefe6d0, [s * 0.76, 0.25, 0.0], [Math.PI / 2, 0, 0.0], [0.014, 0.01, 0.014]); h.add(cube(), 0xefe6d0, [s * 0.76, 0.25, 0.02], [0, 0.82 * s, 0], [0.02, 0.02, 1.95]); }
  h.add(cone(6), 0xdfe6ec, [0, 0.32, 1.55], [Math.PI / 2, 0, 0], [0.09, 0.4, 0.09], IRON); h.add(rod(1, 6), 0x5e4024, [0, 0.32, 0.5], [Math.PI / 2, 0, 0], [0.045, 2, 0.045]);
  const group = new THREE.Group(), head = mesh(h); head.position.y = 1.35; group.add(mesh(b), head);
  return { group, head };
}
/** The golden eagle of the legion. */
export function makeEagle(): THREE.Object3D {
  const b = new Builder(); b.add(disc(20), 0xe6d8bc, [0, 0.4, 0], [0, 0, 0], [1.1, 0.8, 1.1]); b.add(rod(0.8, 10), 0x7a1a1a, [0, 2.4, 0], [0, 0, 0], [0.11, 3.6, 0.11]); b.add(disc(18), 0xf2c14a, [0, 3.1, 0.1], [Math.PI / 2, 0, 0], [0.4, 0.08, 0.4], GOLD); b.add(cube(), 0xa8171c, [0, 2.3, 0.1], [0, 0, 0], [1.0, 0.9, 0.05]);
  b.add(ball(12, 9), 0xf2c14a, [0, 4.55, 0], [0.4, 0, 0], [0.26, 0.42, 0.26], { ...GOLD, glow: 0.25 }); b.add(ball(10, 8), 0xf2c14a, [0, 5.02, 0.12], [0, 0, 0], 0.17, { ...GOLD, glow: 0.25 }); b.add(cone(6), 0xffe08a, [0, 4.99, 0.33], [Math.PI / 2, 0, 0], [0.07, 0.2, 0.07], GOLD);
  for (const s of [1, -1]) for (let i = 0; i < 7; i++) b.add(ball(7, 5), i % 2 ? 0xf2c14a : 0xd89a2a, [s * (0.3 + i * 0.17), 4.75 + i * 0.12, -0.04], [0, 0, s * -0.35], [0.1, 0.62 - i * 0.05, 0.05], { ...GOLD, glow: 0.25 });
  return mesh(b);
}
export const lootGeometry = (k: 'coin' | 'gem' | 'bread'): THREE.BufferGeometry => {
  const b = new Builder();
  if (k === 'coin') { b.add(disc(16), 0xffc93a, [0, 0, 0], [Math.PI / 2, 0, 0], [0.24, 0.06, 0.24], { ...GOLD, glow: 0.35 }); b.add(ring(0.12), 0xffe08a, [0, 0, 0], [0, 0, 0], [0.22, 0.22, 0.5], { ...GOLD, glow: 0.35 }); b.add(cube(), 0xfff0b0, [0, 0, 0], [0, 0, Math.PI / 4], [0.14, 0.14, 0.09], { ...GOLD, glow: 0.4 }); }
  else if (k === 'gem') b.add(gem(), 0xff2a55, [0, 0, 0], [0, 0, 0], [0.26, 0.36, 0.26], { metal: 0.3, rough: 0.05, glow: 0.9 });
  else { b.add(ball(12, 8), 0xd08a3c, [0, 0, 0], [0, 0, 0], [0.36, 0.22, 0.24], { rough: 0.8, glow: 0.15 }); for (let i = -1; i <= 1; i++) b.add(cube(), 0xf6dca0, [i * 0.16, 0.19, 0], [0, 0.4, 0], [0.05, 0.05, 0.28], { glow: 0.2 }); }
  return b.build(true);
};
export const shotGeometry = (k: 'arrow' | 'pilum' | 'bolt' | 'boulder'): THREE.BufferGeometry => {
  const b = new Builder();
  if (k === 'boulder') { b.add(ball(10, 8), 0x77726c, [0, 0, 0], [0, 0, 0], 0.6); return b.build(true); }
  const s = k === 'arrow' ? 1 : k === 'pilum' ? 1.6 : 2.2, r = k === 'arrow' ? 0.022 : 0.034;
  b.add(rod(1, 6), k === 'arrow' ? 0xc9a06a : 0x7a5230, [0, 0, 0], [Math.PI / 2, 0, 0], [r, s, r]); b.add(cone(6), 0xdfe6ec, [0, 0, s / 2 + 0.1], [Math.PI / 2, 0, 0], [r * 2.6, 0.3, r * 2.6], IRON);
  for (let i = 0; i < 3; i++) b.add(cube(), k === 'arrow' ? 0xffffff : 0xd9322a, [0, 0, -s / 2 + 0.12], [0, 0, (i * Math.PI) / 3], [0.17, 0.012, 0.24]);
  return b.build(true);
};
