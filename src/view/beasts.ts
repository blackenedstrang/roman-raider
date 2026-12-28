import * as THREE from 'three';
import { ball, Builder, cone, cube, lathe, pill, plate, ring, rod } from './build';

export interface HorseLook { coat: number; mane: number; cloth: number; trim: number; armor: 'none' | 'saddle' | 'mail' | 'gold' | 'dark'; extra: 'none' | 'wings' | 'horn' | 'flame' | 'stripes' }
export const H = { body: 0, neck: 1, head: 2, tail: 3, fl: 4, fl2: 5, fr: 6, fr2: 7, bl: 8, bl2: 9, br: 10, br2: 11, wingL: 12, wingR: 13 } as const;
export const HORSE_BONES: { p: number; at: [number, number, number] }[] = [
  { p: -1, at: [0, 1.15, 0] }, { p: 0, at: [0, 1.32, 0.6] }, { p: 1, at: [0, 1.98, 1.02] }, { p: 0, at: [0, 1.4, -0.8] },
  { p: 0, at: [0.17, 1.05, 0.52] }, { p: 4, at: [0.17, 0.55, 0.52] }, { p: 0, at: [-0.17, 1.05, 0.52] }, { p: 6, at: [-0.17, 0.55, 0.52] },
  { p: 0, at: [0.18, 1.1, -0.58] }, { p: 8, at: [0.18, 0.56, -0.62] }, { p: 0, at: [-0.18, 1.1, -0.58] }, { p: 10, at: [-0.18, 0.56, -0.62] },
  { p: 0, at: [0.26, 1.5, 0.2] }, { p: 0, at: [-0.26, 1.5, 0.2] },
];
const GOLD = { metal: 0.95, rough: 0.28 }, STEEL = { metal: 0.85, rough: 0.35 }, HAIR = { rough: 0.9 }, COAT = { rough: 0.55 };
const shade = (c: number, f: number): number => new THREE.Color(c).multiplyScalar(f).getHex();

const horses = new Map<string, THREE.BufferGeometry>();
export function horseGeometry(l: HorseLook): THREE.BufferGeometry {
  const key = Object.values(l).join('|');
  let g = horses.get(key);
  if (g) return g;
  const b = new Builder(), c = l.coat, dark = shade(c, 0.55);
  b.bone = H.body;
  b.add(pill(1.55), c, [0, 1.18, -0.02], [Math.PI / 2, 0, 0], [0.3, 0.36, 0.33], COAT);
  b.add(ball(16, 12), c, [0, 1.2, 0.48], [0, 0, 0], [0.31, 0.36, 0.34], COAT);
  b.add(ball(16, 12), c, [0, 1.24, -0.52], [0, 0, 0], [0.33, 0.36, 0.38], COAT);
  if (l.extra === 'stripes') for (let i = 0; i < 9; i++) b.add(ring(0.045), 0x1b1512, [0, 1.19, -0.75 + i * 0.17], [0.1, 0, 0], [0.318, 0.362, 0.9], COAT);
  b.bone = H.neck;
  b.add(rod(0.62, 14), c, [0, 1.66, 0.82], [0.56, 0, 0], [0.215, 0.86, 0.27], COAT);
  for (let i = 0; i < 9; i++) b.add(l.extra === 'flame' ? cone(6) : ball(8, 6), l.extra === 'flame' ? (i % 2 ? 0xffb52a : 0xff5a12) : i % 2 ? l.mane : shade(l.mane, 0.8), [0, 1.5 + i * 0.078, 0.47 + i * 0.05], [0.4, 0, 0], l.extra === 'flame' ? [0.07, 0.34, 0.09] : [0.05, 0.12, 0.12], l.extra === 'flame' ? { glow: 2 } : HAIR);
  b.bone = H.head;
  b.add(ball(14, 10), c, [0, 2.06, 1.06], [0.5, 0, 0], [0.135, 0.165, 0.2], COAT);
  b.add(rod(0.72, 12), c, [0, 1.95, 1.26], [Math.PI / 2 + 0.55, 0, 0], [0.12, 0.38, 0.125], COAT);
  b.add(ball(12, 9), shade(c, 0.75), [0, 1.85, 1.43], [0.5, 0, 0], [0.09, 0.085, 0.1], COAT);
  for (const s of [1, -1]) {
    b.add(cone(7), c, [0.075 * s, 2.27, 1.0], [-0.1, 0, -0.18 * s], [0.04, 0.17, 0.03], COAT);
    b.add(ball(8, 6), l.extra === 'flame' ? 0xffa020 : 0x150d08, [0.113 * s, 2.07, 1.14], [0, 0, 0], [0.022, 0.03, 0.032], l.extra === 'flame' ? { glow: 3 } : { rough: 0.15 });
    b.add(ball(6, 5), 0x150d08, [0.05 * s, 1.86, 1.52], [0, 0, 0], 0.017);
    b.add(cube(), 0x4a2814, [0.118 * s, 1.97, 1.27], [0.55, 0, 0], [0.012, 0.03, 0.34]);
  }
  b.add(ring(0.1), 0x4a2814, [0, 1.9, 1.36], [0.55, 0, 0], [0.108, 0.108, 0.14]);
  b.add(ball(8, 6), l.mane, [0, 2.2, 1.12], [0.7, 0, 0], [0.05, 0.05, 0.14], l.extra === 'flame' ? { glow: 2 } : HAIR);
  if (l.extra === 'horn') b.add(cone(8), 0xfff2c0, [0, 2.38, 1.22], [0.6, 0, 0], [0.035, 0.46, 0.035], { metal: 0.5, rough: 0.2, glow: 0.8 });
  b.bone = H.tail;
  for (let i = 0; i < 5; i++) b.add(ball(8, 7), l.extra === 'flame' ? (i % 2 ? 0xffb52a : 0xff5a12) : l.mane, [0, 1.36 - i * 0.15, -0.88 - Math.sin(i * 0.8) * 0.1], [0.15, 0, 0], [0.075 - i * 0.004, 0.14, 0.075], l.extra === 'flame' ? { glow: 2 } : HAIR);
  for (const [up, low, x, z] of [[H.fl, H.fl2, 0.17, 0.52], [H.fr, H.fr2, -0.17, 0.52], [H.bl, H.bl2, 0.18, -0.6], [H.br, H.br2, -0.18, -0.6]] as const) {
    const back = z < 0;
    b.add(rod(0.55, 10), c, [x, 0.82, z], [Math.PI, 0, 0], [back ? 0.155 : 0.12, 0.62, back ? 0.18 : 0.135], { ...COAT, bone: up });
    b.add(ball(8, 7), c, [x, 0.54, z], [0, 0, 0], 0.076, { ...COAT, bone: low });
    b.add(rod(0.8, 8), dark, [x, 0.32, z], [Math.PI, 0, 0], [0.064, 0.44, 0.066], { ...COAT, bone: low });
    b.add(ball(8, 6), l.extra === 'flame' ? 0xff7a1c : l.mane, [x, 0.17, z - 0.02], [0, 0, 0], [0.078, 0.07, 0.085], { rough: 0.9, bone: low, glow: l.extra === 'flame' ? 2 : 0 });
    b.add(rod(0.8, 10), 0x1f1713, [x, 0.06, z + 0.02], [0, 0, 0], [0.088, 0.12, 0.1], { rough: 0.5, bone: low });
  }
  b.bone = H.body;
  // Saddle cloth with a gold edge.
  const cloth = lathe('saddle', [[1.02, -0.5], [1.03, 0.5]], 20);
  b.add(cloth, l.trim, [0, 1.2, -0.04], [Math.PI / 2, 0, 0], [0.318, 0.72, 0.378], GOLD);
  b.add(cloth, l.cloth, [0, 1.2, -0.04], [Math.PI / 2, 0, 0], [0.324, 0.64, 0.384], { rough: 0.9 });
  b.add(ball(12, 8), 0x5b3620, [0, 1.56, -0.04], [0, 0, 0], [0.2, 0.06, 0.28], { rough: 0.6 });
  b.add(ball(8, 6), 0x5b3620, [0, 1.63, -0.27], [0, 0, 0], [0.18, 0.1, 0.05], { rough: 0.6 });
  if (l.armor !== 'none') {
    const m = l.armor === 'gold' ? 0xe8b53c : l.armor === 'dark' ? 0x35303c : l.armor === 'mail' ? 0xaab2bb : l.trim, f = l.armor === 'gold' ? GOLD : STEEL;
    b.add(plate('face', [[-0.07, 0.17], [0.07, 0.17], [0.05, -0.2], [0, -0.26], [-0.05, -0.2]], 0.02), m, [0, 2.02, 1.29], [-1.0, 0, 0], 1, { ...f, bone: H.head });
    if (l.armor !== 'saddle') {
      b.add(lathe('chestplate', [[0.98, -0.5], [1.0, 0], [0.8, 0.5]], 18), m, [0, 1.2, 0.6], [Math.PI / 2, 0, 0], [0.345, 0.42, 0.39], f);
      for (let i = 0; i < 4; i++) b.add(rod(0.93, 14), i % 2 ? m : shade(m, 0.8), [0, 1.44 + i * 0.14, 0.7 + i * 0.09], [0.56, 0, 0], [0.225 - i * 0.021, 0.15, 0.285 - i * 0.027], { ...f, bone: H.neck });
      b.add(lathe('rump', [[1.0, -0.5], [1.02, 0.1], [0.7, 0.5]], 18), m, [0, 1.24, -0.62], [-Math.PI / 2, 0, 0], [0.35, 0.5, 0.385], f);
      if (l.armor === 'dark') for (let i = 0; i < 5; i++) b.add(cone(6), 0xc9ced4, [0, 1.62 + i * 0.12, 0.42 + i * 0.1], [-0.9, 0, 0], [0.028, 0.2, 0.028], { ...STEEL, bone: H.neck });
    }
  }
  if (l.extra === 'wings') for (const s of [1, -1]) for (let i = 0; i < 9; i++) b.add(ball(8, 6), i % 2 ? 0xffffff : 0xe3e9f4, [(0.45 + i * 0.13) * s, 1.62 - i * 0.012, 0.2 - 0.09 - i * 0.03], [0.1, 0.1 * s, (0.0) * s], [0.085, 0.022, 0.5 - i * 0.028], { rough: 0.9, bone: s > 0 ? H.wingL : H.wingR });
  g = b.build();
  horses.set(key, g);
  return g;
}

export const EL = { body: 0, head: 1, t1: 2, t2: 3, t3: 4, earL: 5, earR: 6, fl: 7, fr: 8, bl: 9, br: 10, tail: 11 } as const;
export const ELEPHANT_BONES: { p: number; at: [number, number, number] }[] = [
  { p: -1, at: [0, 2.3, 0] }, { p: 0, at: [0, 2.9, 1.45] }, { p: 1, at: [0, 2.55, 2.3] }, { p: 2, at: [0, 1.85, 2.5] }, { p: 3, at: [0, 1.25, 2.55] },
  { p: 1, at: [0.55, 3.0, 1.55] }, { p: 1, at: [-0.55, 3.0, 1.55] },
  { p: 0, at: [0.6, 1.7, 0.95] }, { p: 0, at: [-0.6, 1.7, 0.95] }, { p: 0, at: [0.62, 1.7, -0.95] }, { p: 0, at: [-0.62, 1.7, -0.95] }, { p: 0, at: [0, 2.5, -1.6] },
];
const elephants = new Map<string, THREE.BufferGeometry>();
export function elephantGeometry(cloth: number, trim: number, dark: boolean): THREE.BufferGeometry {
  const key = `${cloth},${trim},${dark}`;
  let g = elephants.get(key);
  if (g) return g;
  const b = new Builder(), c = dark ? 0x4b4650 : 0x8a8580, f = { rough: 0.95 };
  b.bone = EL.body;
  b.add(ball(20, 14), c, [0, 2.35, 0], [0, 0, 0], [1.12, 1.15, 1.65], f);
  b.add(ball(16, 12), c, [0, 2.6, 1.0], [0, 0, 0], [0.85, 0.85, 0.8], f);
  // Cloth and the wooden tower.
  b.add(ball(20, 14), trim, [0, 2.42, -0.1], [0, 0, 0], [1.155, 1.13, 1.12], GOLD);
  b.add(ball(20, 14), cloth, [0, 2.43, -0.1], [0, 0, 0], [1.17, 1.14, 1.04], { rough: 0.9 });
  b.add(cube(), 0x6b4426, [0, 3.65, -0.1], [0, 0, 0], [1.35, 0.16, 1.6]);
  for (const s of [1, -1]) {
    b.add(cube(), 0x7a5230, [0.66 * s, 4.02, -0.1], [0, 0, 0], [0.08, 0.65, 1.6]); b.add(cube(), 0x7a5230, [0, 4.02, -0.1 + 0.78 * s], [0, 0, 0], [1.35, 0.65, 0.08]);
    b.add(cube(), trim, [0.68 * s, 4.32, -0.1], [0, 0, 0], [0.1, 0.09, 1.68], GOLD); b.add(cube(), trim, [0, 4.32, -0.1 + 0.8 * s], [0, 0, 0], [1.44, 0.09, 0.1], GOLD);
    for (let i = -1; i <= 1; i++) b.add(ball(10, 8), cloth, [0.71 * s, 4.0, -0.1 + i * 0.5], [0, 0, 0], [0.05, 0.2, 0.2], { rough: 0.5 });
  }
  b.bone = EL.head;
  b.add(ball(18, 14), c, [0, 2.95, 1.85], [0.2, 0, 0], [0.68, 0.75, 0.7], f);
  b.add(plate('forehead', [[-0.36, 0.38], [0.36, 0.38], [0.26, -0.2], [0, -0.44], [-0.26, -0.2]], 0.05), trim, [0, 3.15, 2.5], [-0.3, 0, 0], 1, GOLD);
  for (const s of [1, -1]) {
    b.add(ball(8, 6), dark ? 0xff4010 : 0x140d08, [0.56 * s, 2.98, 2.22], [0, 0, 0], 0.075, dark ? { glow: 3 } : { rough: 0.1 });
    // Tusks bend up.
    for (let i = 0; i < 6; i++) b.add(rod(0.84, 9), 0xf6edd6, [0.35 * s, 2.35 - 0.16 * i + i * i * 0.032, 2.35 + i * 0.2], [1.9 - i * 0.16, 0, 0], [0.105 - i * 0.012, 0.28, 0.105 - i * 0.012], { rough: 0.35 });
    b.add(ring(0.25), trim, [0.35 * s, 2.24, 2.48], [0.25, 0, 0], 0.115, GOLD);
  }
  for (const [bone, y, z, r] of [[EL.t1, 2.2, 2.42, 0.25], [EL.t2, 1.55, 2.53, 0.19], [EL.t3, 1.0, 2.57, 0.145]] as const) b.add(pill(2), c, [0, y, z], [-0.12, 0, 0], [r, r * 1.35, r], { ...f, bone });
  for (const s of [1, -1]) { b.add(ball(16, 10), c, [1.05 * s, 2.85, 1.45], [0, 0.35 * s, 0], [0.62, 0.78, 0.07], { ...f, bone: s > 0 ? EL.earL : EL.earR }); b.add(ball(16, 10), shade(c, 1.35), [1.05 * s, 2.82, 1.49], [0, 0.35 * s, 0], [0.5, 0.64, 0.06], { ...f, bone: s > 0 ? EL.earL : EL.earR }); }
  for (const [bone, x, z] of [[EL.fl, 0.6, 0.95], [EL.fr, -0.6, 0.95], [EL.bl, 0.62, -0.95], [EL.br, -0.62, -0.95]] as const) {
    b.add(rod(1.18, 14), c, [x, 0.98, z], [0, 0, 0], [0.34, 1.9, 0.36], { ...f, bone });
    b.add(ring(0.12), trim, [x, 0.55, z], [Math.PI / 2, 0, 0], [0.375, 0.39, 0.6], { ...GOLD, bone });
    for (let i = -1; i <= 1; i++) b.add(ball(6, 5), 0xd8cdbb, [x + i * 0.17, 0.09, z + 0.33], [0, 0, 0], [0.08, 0.09, 0.05], { bone });
  }
  b.add(rod(0.5), c, [0, 2.05, -1.68], [0.12, 0, 0], [0.05, 0.95, 0.05], { ...f, bone: EL.tail });
  g = b.build();
  elephants.set(key, g);
  return g;
}
