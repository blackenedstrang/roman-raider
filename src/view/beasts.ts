import * as THREE from 'three';
import { plume } from './arms';
import { stud } from './armor';
import { away, ball, band, between, Builder, cone, crisp, cube, disc, fuse, gem, half, hill, K, type Knot, laid, laidLine, type Level, loop, once, onTube, piece, placed, ring, rod, sheet, shelf, type Skin, soft, type Solid, solidTube, tube, wrap, type Finish, type Tube, type V3 } from './build';

export interface HorseLook { coat: number; mane: number; cloth: number; trim: number; armor: 'none' | 'saddle' | 'mail' | 'gold' | 'dark'; extra: 'none' | 'wings' | 'horn' | 'flame' | 'stripes' }
export const H = { body: 0, neck: 1, head: 2, tail: 3, fl: 4, fl2: 5, fr: 6, fr2: 7, bl: 8, bl2: 9, br: 10, br2: 11, wingL: 12, wingR: 13 } as const;
export const HORSE_BONES: { p: number; at: [number, number, number] }[] = [
  { p: -1, at: [0, 1.15, 0] }, { p: 0, at: [0, 1.32, 0.6] }, { p: 1, at: [0, 1.98, 1.02] }, { p: 0, at: [0, 1.4, -0.86] },
  { p: 0, at: [0.17, 1.05, 0.52] }, { p: 4, at: [0.17, 0.55, 0.52] }, { p: 0, at: [-0.17, 1.05, 0.52] }, { p: 6, at: [-0.17, 0.55, 0.52] },
  { p: 0, at: [0.18, 1.1, -0.58] }, { p: 8, at: [0.18, 0.57, -0.65] }, { p: 0, at: [-0.18, 1.1, -0.58] }, { p: 10, at: [-0.18, 0.57, -0.65] },
  { p: 0, at: [0.26, 1.5, 0.2] }, { p: 0, at: [-0.26, 1.5, 0.2] },
];
const GOLD: Finish = { metal: 0.95, rough: 0.3, kind: K.metal }, STEEL: Finish = { metal: 0.88, rough: 0.36, kind: K.metal }, HAIR: Finish = { rough: 0.62, kind: K.hair }, COAT: Finish = { rough: 0.62, kind: K.coat }, LEATHER: Finish = { rough: 0.6, kind: K.leather }, CLOTH: Finish = { rough: 0.95, kind: K.cloth }, MAIL: Finish = { metal: 0.75, rough: 0.42, kind: K.mail }, WOOD: Finish = { rough: 0.8, kind: K.wood }, HIDE: Finish = { rough: 0.9, kind: K.hide };
const shade = (c: number, f: number): number => { const q = new THREE.Color(c).multiplyScalar(f); return q.setRGB(Math.min(1, q.r), Math.min(1, q.g), Math.min(1, q.b)).getHex(); };
const NO: V3 = [0, 0, 0], UP: V3 = [0, 1, 0], TACK = 0x4a2814;
const k = (y: number, z: number, side: number, front: number, back = front, box = 0): Knot => ({ p: [0, y, z], side, front, back, box });

// ---------------------------------------------------------------- the horse
/** From the tail to the chest. The angle 0 is the back of the horse, where the saddle is. */
const BODY: Knot[] = [k(1.27, -0.965, 0.03, 0.04), k(1.26, -0.93, 0.12, 0.13, 0.17), k(1.235, -0.83, 0.215, 0.215, 0.25), k(1.215, -0.66, 0.282, 0.262, 0.28, 0.1), k(1.195, -0.42, 0.276, 0.25, 0.27, 0.05), k(1.17, -0.14, 0.287, 0.238, 0.29), k(1.16, 0.12, 0.284, 0.262, 0.3), k(1.17, 0.33, 0.262, 0.305, 0.3), k(1.19, 0.52, 0.24, 0.3, 0.29, 0.1), k(1.2, 0.68, 0.205, 0.2, 0.25, 0.1), k(1.18, 0.79, 0.15, 0.12, 0.17), k(1.17, 0.845, 0.07, 0.05, 0.08), k(1.17, 0.86, 0.01, 0.01, 0.01)];
/** From the chest to the ears. The angle 0 is the throat. */
const NECK: Knot[] = [k(1.2, 0.47, 0.19, 0.36, 0.22), k(1.38, 0.59, 0.172, 0.28, 0.23), k(1.57, 0.72, 0.138, 0.205, 0.205), k(1.76, 0.85, 0.11, 0.155, 0.17), k(1.92, 0.95, 0.092, 0.13, 0.136), k(2.05, 1.01, 0.08, 0.1, 0.1), k(2.13, 1.02, 0.045, 0.05, 0.05)];
/** From the ears to the nose. The angle 0 is the forehead. */
const HEAD: Knot[] = [k(2.09, 0.945, 0.045, 0.045, 0.05), k(2.075, 1.0, 0.082, 0.07, 0.105), k(2.03, 1.1, 0.1, 0.082, 0.145), k(1.965, 1.21, 0.088, 0.077, 0.115), k(1.9, 1.32, 0.066, 0.066, 0.078), k(1.845, 1.41, 0.056, 0.056, 0.062), k(1.805, 1.475, 0.0605, 0.05, 0.062), k(1.778, 1.52, 0.054, 0.04, 0.05), k(1.765, 1.543, 0.02, 0.015, 0.018)];
const FORE: Knot[] = [k(0.095, 0.555, 0.04, 0.042, 0.044), k(0.135, 0.54, 0.036, 0.038, 0.044), k(0.185, 0.522, 0.045, 0.046, 0.056), k(0.26, 0.522, 0.033, 0.034, 0.044), k(0.4, 0.522, 0.034, 0.034, 0.045), k(0.505, 0.525, 0.049, 0.05, 0.05), k(0.565, 0.525, 0.052, 0.054, 0.052), k(0.66, 0.52, 0.05, 0.056, 0.06), k(0.8, 0.515, 0.07, 0.082, 0.092), k(0.95, 0.51, 0.086, 0.12, 0.13), k(1.1, 0.49, 0.072, 0.13, 0.135), k(1.28, 0.44, 0.02, 0.08, 0.08)];
const HIND: Knot[] = [k(0.095, -0.575, 0.04, 0.042, 0.044), k(0.135, -0.595, 0.036, 0.038, 0.044), k(0.185, -0.618, 0.046, 0.046, 0.057), k(0.27, -0.63, 0.035, 0.036, 0.046), k(0.42, -0.65, 0.037, 0.039, 0.048), k(0.54, -0.675, 0.05, 0.053, 0.058), k(0.62, -0.672, 0.05, 0.053, 0.078), k(0.72, -0.63, 0.058, 0.066, 0.07), k(0.87, -0.575, 0.09, 0.115, 0.115), k(1.02, -0.56, 0.11, 0.165, 0.18), k(1.17, -0.57, 0.074, 0.15, 0.16), k(1.32, -0.6, 0.02, 0.08, 0.09)];
const TOPS = { fore: 0.17, hind: 0.18 };

/** The stripes of a zebra. */
const striped = (a: number, b: number): number => soft(Math.sin(a * 6.283 + 0.55 * Math.sin(b * 3)), -0.1, 0.34);
const inked = (q: V3, d: number): V3 => [q[0] * (1 - 0.975 * d), q[1] * (1 - 0.98 * d), q[2] * (1 - 0.982 * d)];
const bodyTube = (stripes: boolean): Tube => ({
  knots: BODY, rings: stripes ? 100 : 54, seg: stripes ? 44 : 36, front: UP, caps: [true, true],
  bump: (t, a) => { const s = Math.abs(away(a, 0)), z = between(BODY, t).p[2]; return 0.022 * hill(z - 0.47, 0.1) * hill(s - 1.35, 0.5) - 0.012 * hill(z - 0.31, 0.045) * hill(s - 1.5, 0.6) + 0.026 * hill(z + 0.66, 0.17) * hill(s - 1.1, 0.5) - 0.012 * hill(z + 0.4, 0.07) * hill(s - 1.7, 0.6) + 0.012 * hill(z + 0.72, 0.16) * hill(s - 0.35, 0.22) - 0.012 * hill(s, 0.12) * hill(z + 0.7, 0.2) + 0.0028 * Math.sin(z * 62) * hill(z - 0.02, 0.24) * hill(s - 1.45, 0.45) + 0.018 * hill(z - 0.76, 0.09) * hill(Math.abs(away(a, Math.PI)) - 0.9, 0.45); },
  tint: (t, a) => { const s = Math.abs(away(a, 0)), z = between(BODY, t).p[2]; const ink = stripes ? striped(z * 6.4 + 0.45 * s * hill(z + 0.7, 0.4), s) * (1 - soft(s, 2.1, 2.5)) * (1 - soft(z, 0.62, 0.72)) : 0, q = 1 - 0.36 * hill(z - 0.31, 0.05) * hill(s - 1.6, 0.6) - 0.36 * hill(z + 0.4, 0.08) * hill(s - 1.9, 0.6) - 0.12 * soft(s, 2.2, 3); return inked([q, q, q], ink); },
});
const neckTube = (stripes: boolean): Tube => ({ knots: NECK, rings: stripes ? 72 : 26, seg: stripes ? 40 : 26, bump: (t, a) => { const s = Math.abs(away(a, 0)); return 0.009 * hill(s - 0.8 - t * 0.2, 0.2) * (1 - soft(t, 0.75, 0.95)) - 0.007 * hill(s - 0.42, 0.17) * (1 - soft(t, 0.7, 0.9)) + 0.01 * hill(s - 2.2, 0.4) * hill(t - 0.35, 0.3); }, tint: (t, a) => { const s = Math.abs(away(a, 0)); const q = 1 - 0.22 * hill(s - 0.42, 0.18) * (1 - soft(t, 0.7, 0.9)); return inked([q, q, q], stripes ? striped(t * 5.6 + 0.2, s) * soft(s, 0.15, 0.5) : 0); } });
const headTube = (stripes: boolean, blaze: V3 | null, nose: number): Tube => ({
  knots: HEAD, rings: stripes ? 60 : 40, seg: stripes ? 44 : 30, front: UP, caps: [true, true],
  bump: (t, a) => { const s = Math.abs(away(a, 0)); return 0.014 * hill(t - 0.27, 0.06) * hill(s - 0.92, 0.3) - 0.008 * hill(t - 0.36, 0.05) * hill(s - 1.25, 0.25) + 0.012 * hill(t - 0.3, 0.12) * hill(s - 2.0, 0.4) + 0.006 * hill(t - 0.52, 0.2) * hill(s - 1.35, 0.14) + 0.009 * hill(t - 0.84, 0.05) * hill(s - 0.95, 0.35) - 0.006 * hill(s - 2.15, 0.09) * soft(t, 0.72, 0.8) * (1 - soft(t, 0.95, 1)); },
  tint: (t, a) => { const s = Math.abs(away(a, 0)); const ink = stripes ? striped(t * 6 + s * 0.35, s) * (1 - soft(t, 0.62, 0.72)) : 0; if (blaze && s < 0.42 - 0.2 * Math.abs(t - 0.3) && t > 0.16 && t < 0.8) return blaze; const q = (1 - (1 - nose) * soft(t, 0.68, 0.84)) * (1 - 0.6 * hill(s - 2.15, 0.07) * soft(t, 0.72, 0.8)) * (1 - 0.25 * hill(t - 0.36, 0.06) * hill(s - 1.3, 0.3)); return inked([q, q, q], ink); },
});
const legTube = (line: Knot[], back: boolean, stripes: boolean, black: number): Tube => ({
  knots: line, rings: stripes ? 60 : 38, seg: 16,
  bump: (t, a) => { const y = between(line, t).p[1], s = Math.abs(away(a, 0)), b = Math.abs(away(a, Math.PI)); return (back ? 0.012 * hill(y - 0.62, 0.035) * hill(b, 0.5) - 0.008 * hill(y - 0.7, 0.05) * hill(b - 0.9, 0.4) + 0.012 * hill(y - 0.86, 0.08) * hill(b - 0.4, 0.5) : 0.007 * hill(y - 0.535, 0.035) * hill(s, 0.7) + 0.011 * hill(y - 0.8, 0.09) * hill(s - 0.4, 0.6)) - 0.005 * hill(b - 0.75, 0.25) * hill(y - 0.34, 0.12); },
  tint: (t) => { const y = between(line, t).p[1]; const q = black + (1 - black) * soft(y, 0.44, 0.72); return inked([q, q, q], stripes ? striped(y * 8, 0) * soft(y, 0.14, 0.18) : 0); },
});
/** The big shapes of the horse as solid things, so that they can melt into each other. */
let solids: { body: Solid; neck: Solid; head: Solid; legs: Solid[] } | null = null;
const horseSolids = () => (solids ??= { body: solidTube(bodyTube(false)), neck: solidTube(neckTube(false)), head: solidTube(headTube(false, null, 1)), legs: [true, false].flatMap((back) => [1, -1].map((s) => solidTube(legTube(back ? HIND : FORE, back, false, 1), [(back ? TOPS.hind : TOPS.fore) * s, 0, 0], [s, 1, 1]))) });
/** How much a leg moves a point near its top. The body and the leg use the same rule, so they stay together. */
const pull = (x: number, y: number, z: number, back: boolean): number => (1 - 0.88 * soft(y, 0.92, 1.3)) * hill(z - (back ? -0.57 : 0.5), 0.27) * soft(Math.abs(x), 0.05, 0.17);
const bodySkin: Skin = (x, y, z) => { const n = 0.75 * soft(z, 0.42, 0.85) * soft(y, 1.12, 1.45), f = pull(x, y, z, false) * (1 - n), r = pull(x, y, z, true); return [[H.body, 1 - n - f - r], [H.neck, n], [x > 0 ? H.fl : H.fr, f], [x > 0 ? H.bl : H.br, r]]; };
const neckSkin: Skin = (_x, y, z) => { const up = y + (z - 0.75) * 0.4, n = Math.max(0.75 * soft(z, 0.42, 0.85) * soft(y, 1.12, 1.45), soft(up, 1.25, 1.6)), h = soft(up, 1.93, 2.12); return [[H.body, 1 - n], [H.neck, n * (1 - h)], [H.head, n * h]]; };
const legSkin = (s: number, back: boolean): Skin => (x, y, z) => { const low = 1 - soft(y, 0.49, 0.64), k2 = soft(y, 0.84, 1.08), top = 1 - (1 - k2 + k2 * pull(x, y, z, back)), up = back ? (s > 0 ? H.bl : H.br) : s > 0 ? H.fl : H.fr; return [[up + 1, low], [up, (1 - low) * (1 - top)], [H.body, (1 - low) * top]]; };
/** A lock of hair. It hangs down and gets thin. */
const lock = () => tube('horselock', () => ({ knots: [{ p: [0, 0.02, 0], side: 0.1, front: 0.07 }, { p: [0.09, -0.12, 0.02], side: 0.17, front: 0.1 }, { p: [0.14, -0.45, 0.0], side: 0.17, front: 0.085 }, { p: [0.12, -0.8, -0.05], side: 0.1, front: 0.05 }, { p: [0.15, -1, -0.02], side: 0.01, front: 0.01 }], rings: 8, seg: 7 }));
const flame = () => tube('flamelock', () => ({ knots: [{ p: [0, 0, 0], side: 0.16, front: 0.16 }, { p: [0, 0.35, -0.08], side: 0.2, front: 0.2 }, { p: [0.04, 0.7, 0.04], side: 0.11, front: 0.11 }, { p: [-0.03, 1, -0.1], side: 0.01, front: 0.01 }], rings: 8, seg: 7, front: [0, 0, 1] }));

const horses = shelf([5, 14, 14]), elephants = shelf([2, 3, 3]);
export const horseGeometry = (l: HorseLook, level: Level = 0): THREE.BufferGeometry => horses(Object.values(l).join('|'), level, () => makeHorse(l, level));
function makeHorse(l: HorseLook, level: Level): THREE.BufferGeometry {
  const b = new Builder(level), c = l.coat, light = new THREE.Color(c), pale = light.r + light.g + light.b > 1.1, stripes = l.extra === 'stripes', fire = l.extra === 'flame', nose = pale ? 0.55 : 0.35, black = stripes ? 1 : pale ? 0.72 : 0.22, few = b.low;
  const blaze: V3 | null = !pale && !fire && l.coat === 0x7a4a2a ? [0.8 / light.r, 0.76 / light.g, 0.7 / light.b] : null, id = `${stripes},${pale},${!!blaze}`;
  const q3 = horseSolids();
  b.add(once(`hbody${stripes}`, () => fuse(fuse(tube(`hbody${stripes}`, () => bodyTube(stripes)), [q3.neck], 0.17, 0, !stripes), q3.legs, 0.13, 0, !stripes)), c, NO, NO, 1, { ...COAT, skin: bodySkin });
  b.add(once(`hneck${stripes}`, () => fuse(fuse(tube(`hneck${stripes}`, () => neckTube(stripes)), [q3.body], 0.17, 0, !stripes), [q3.head], 0.05, 0, !stripes)), c, NO, NO, 1, { ...COAT, skin: neckSkin });
  b.add(once(`hhead${id}`, () => fuse(tube(`hhead${id}`, () => headTube(stripes, blaze, nose)), [q3.neck], 0.05, 0, !stripes)), c, NO, NO, 1, { ...COAT, bone: H.head });

  // ---- the face
  b.bone = H.head;
  for (const s of [1, -1]) {
    const eye: V3 = [0.0885 * s, 2.052, 1.128];
    b.add(ball(12, 9), fire ? 0xffa020 : 0x140b06, eye, NO, [0.021, 0.0255, 0.0275], fire ? { glow: 2.4 } : { rough: 0.08 });
    b.add(tube('hlid', () => ({ knots: [{ p: [0, -0.004, -0.036], side: 0.004, front: 0.005 }, { p: [0.008, 0.021, -0.018], side: 0.007, front: 0.0085 }, { p: [0.009, 0.026, 0.008], side: 0.0075, front: 0.0095 }, { p: [0.002, 0.004, 0.036], side: 0.004, front: 0.005 }], rings: 10, seg: 7, front: UP })), shade(c, stripes ? 0.5 : 0.72), eye, NO, [s, 1, 1], COAT);
    // An ear is like a leaf that is rolled up.
    b.add(tube('hear', () => ({ knots: [{ p: [0, 0, 0], side: 0.022, front: 0.022 }, { p: [0.004, 0.05, 0.002], side: 0.034, front: 0.027 }, { p: [0.006, 0.11, 0.006], side: 0.026, front: 0.02 }, { p: [-0.002, 0.168, 0.014], side: 0.003, front: 0.003 }], rings: 10, seg: 12, bump: (t, a) => -0.024 * hill(away(a, 0.35), 0.6) * soft(t, 0.05, 0.2) * (1 - t), tint: (t, a) => { const q = 1 - 0.7 * hill(away(a, 0.35), 0.5) * (1 - soft(t, 0.8, 1)); return [q, q, q]; } })), c, [0.052 * s, 2.115, 0.985], [-0.05, 0.3 * s, -0.17 * s], [s, 1, 1], COAT);
    b.add(ball(9, 7), 0x120a07, [0.0405 * s, 1.822, 1.513], [0.5, 0.45 * s, 0.35 * s], [0.0095, 0.0165, 0.0125], { rough: 0.7 });
  }
  if (l.extra === 'horn') b.add(tube('unicorn', () => ({ knots: [{ p: [0, 0, 0], side: 0.03, front: 0.03 }, { p: [0, 0.22, 0], side: 0.019, front: 0.019 }, { p: [0, 0.46, 0], side: 0.001, front: 0.001 }], rings: 40, seg: 12, bump: (t, a) => 0.0045 * Math.sin(a + t * 58) * (1 - t) })), 0xfff2c0, [0, 2.1, 1.09], [0.62, 0, 0], 1, { metal: 0.4, rough: 0.2, glow: 0.45 });

  // ---- mane and tail
  const hair = (i: number): number => (fire ? [0xffb52a, 0xff5a12, 0xff8a1c][i % 3]! : stripes ? (i % 4 < 2 ? 0x1b1512 : 0xe8e0d4) : shade(l.mane, [1, 0.72, 1.25, 0.86][i % 4]!)), HF: Finish = fire ? { glow: 1.7 } : HAIR, n = few ? 11 : 24, crest = neckTube(false);
  for (let i = 0; i < n; i++) {
    const t = 0.16 + (i / (n - 1)) * 0.76, p = laid(onTube(crest, t, Math.PI, 0.02), [q3.neck, q3.body], -0.012, 0.17);
    if (fire) b.add(flame(), hair(i), p, [-0.55 + 0.1 * Math.sin(i * 2), 0, 0.12 * Math.sin(i * 1.7)], [0.2, 0.24 + 0.06 * Math.sin(i * 2.2), 0.24], { ...HF, skin: neckSkin });
    // A lock lies on the neck: long on the left side, and short on the right side.
    else for (const s of [1, -1]) b.add(once(`mane${few},${i},${s}`, () => {
      const m = 0.62 + 0.38 * Math.sin(i * 2.3) ** 2, far = (s > 0 ? 1.25 : 0.62) * m, w = (few ? 0.05 : 0.03) * (s > 0 ? 1 : 0.9);
      return tube(`manelock${few},${i},${s}`, () => ({ knots: [0, 0.2, 0.45, 0.72, 1].map((v, j) => ({ p: laid(onTube(crest, Math.max(0.01, t - v * v * 0.1 - 0.02 * Math.sin(i * 1.7) * v), Math.PI - s * v * far, 0.02), [q3.neck, q3.body], [0.012, 0.017, 0.014, 0.011, 0.004][j]!, 0.17), side: [0.014, 0.016, 0.013, 0.01, 0.002][j]!, front: w * [0.8, 1.05, 1, 0.7, 0.08][j]! })), rings: 9, seg: 7 }));
    }), hair(i + (s > 0 ? 0 : 1)), NO, NO, 1, { ...HF, skin: neckSkin });
  }
  for (let i = 0; i < 4; i++) b.add(fire ? flame() : lock(), hair(i), [(i - 1.5) * 0.017, 2.128, 1.02], [fire ? 0.5 : -0.98, 0, (i - 1.5) * 0.16], fire ? [0.14, 0.2, 0.14] : [0.2, 0.17 + (i % 2) * 0.03, 0.22], HF);
  b.bone = H.tail;
  b.add(tube('dock', () => ({ knots: [{ p: [0, 1.385, -0.87], side: 0.05, front: 0.045 }, { p: [0, 1.38, -0.96], side: 0.048, front: 0.045 }, { p: [0, 1.29, -1.03], side: 0.04, front: 0.036 }, { p: [0, 1.16, -1.05], side: 0.02, front: 0.02 }], rings: 8, seg: 9, front: UP })), fire ? c : stripes ? c : l.mane, NO, NO, 1, HAIR);
  for (let i = 0; i < (few ? 7 : 16); i++) { const a = i * 2.4, r = 0.026 + (i % 4) * 0.007; b.add(fire ? flame() : lock(), hair(i), [Math.sin(a) * r, 1.345 - (i % 5) * 0.035, -0.99 + Math.cos(a) * r - (i % 5) * 0.008], fire ? [Math.PI + 0.25 - 0.2 * Math.cos(a), 0, 0.12 * Math.sin(a)] : [0.09 - 0.05 * Math.cos(a), a, 0.05 * Math.sin(a)], fire ? [0.3, 0.62 + (i % 3) * 0.12, 0.3] : [0.34 * (few ? 1.5 : 1), 0.72 + (i % 4) * 0.08, 0.46 * (few ? 1.5 : 1)], HF); }

  // ---- legs with hooves
  for (const s of [1, -1]) for (const back of [false, true]) {
    const line = back ? HIND : FORE, x = (back ? TOPS.hind : TOPS.fore) * s, low = back ? (s > 0 ? H.bl2 : H.br2) : s > 0 ? H.fl2 : H.fr2, z0 = back ? -0.557 : 0.573;
    b.add(once(`hleg${back},${stripes},${black},${s}`, () => fuse(placed(tube(`hleg${back},${stripes},${black}`, () => legTube(line, back, stripes, black)), [x, 0, 0], [s, 1, 1]), [q3.body], 0.13, 0, !stripes)), c, NO, NO, 1, { ...COAT, skin: legSkin(s, back) });
    b.add(tube('hoof', () => ({ knots: [{ p: [0, 0.0, 0.026], side: 0.066, front: 0.075, back: 0.062 }, { p: [0, 0.03, 0.02], side: 0.061, front: 0.068, back: 0.058 }, { p: [0, 0.075, 0.006], side: 0.05, front: 0.053, back: 0.05 }, { p: [0, 0.1, 0], side: 0.043, front: 0.046, back: 0.045 }], rings: 6, seg: 16, caps: [true, true] })), pale && !stripes ? 0x6a5a4a : 0x241a15, [x, 0, z0 - 0.012], NO, 1, { rough: 0.38, kind: K.wood, bone: low });
    // Long hair above the hoof.
    for (let i = 0; i < (few ? 0 : 5); i++) b.add(fire ? flame() : lock(), fire ? hair(i) : shade(c, black * 0.9), [x + (i - 2) * 0.013, 0.2, line[2]!.p[2] - 0.036], [fire ? -0.9 : 0.35, 0, (i - 2) * 0.12], fire ? [0.12, 0.16, 0.12] : [0.13, 0.12, 0.16], { ...HF, bone: low });
  }

  tack(b, l);
  // Less light under the belly and between the legs.
  b.dim([[0, 1.16, -0.55, 0.26], [0, 1.15, 0, 0.27], [0, 1.18, 0.5, 0.25], [0, 1.6, 0.76, 0.12], [0, 1.98, 1.15, 0.09], [0.17, 0.85, 0.52, 0.08], [-0.17, 0.85, 0.52, 0.08], [0.18, 0.92, -0.58, 0.12], [-0.18, 0.92, -0.58, 0.12]]);
  if (l.extra === 'wings') for (const s of [1, -1]) {
    const bone = s > 0 ? H.wingL : H.wingR;
    b.add(tube('hwing', () => ({ knots: [{ p: [0.2, 1.46, 0.2], side: 0.05, front: 0.05 }, { p: [0.42, 1.6, 0.24], side: 0.045, front: 0.05 }, { p: [0.85, 1.66, 0.22], side: 0.034, front: 0.04 }, { p: [1.3, 1.62, 0.14], side: 0.012, front: 0.014 }], rings: 16, seg: 10, front: [0, 0, 1], caps: [true, true] })), 0xf4f6fc, NO, NO, [s, 1, 1], { rough: 0.85, kind: K.hair, bone });
    for (const [row, [m, long]] of ([[15, 0.78], [13, 0.44], [11, 0.24]] as const).entries()) for (let i = 0; i < m; i++) { const t = i / (m - 1), p = between([{ p: [0.24, 1.5, 0.17], side: 0, front: 0 }, { p: [0.55, 1.63, 0.19], side: 0, front: 0 }, { p: [0.95, 1.655, 0.17], side: 0, front: 0 }, { p: [1.32, 1.615, 0.1], side: 0, front: 0 }], t).p; b.add(plume(), row === 0 && i % 2 ? 0xdfe6f4 : row === 1 ? 0xeef2fa : 0xffffff, [p[0] * s, p[1] + row * 0.018 - 0.01, p[2]], [-Math.PI / 2 - 0.05, 0, -(0.1 + t * 1.15) * s], [0.72 - row * 0.12, long * (0.82 + 0.25 * t), 0.4], { rough: 0.85, kind: K.hair, bone }); }
  }
  return b.build();
}

/** Saddle, bridle, and armor. */
function tack(b: Builder, l: HorseLook): void {
  // The straps lie on top of the armor.
  const up = l.armor === 'mail' ? 0.014 : l.armor === 'gold' || l.armor === 'dark' ? 0.024 : 0;
  const q3 = horseSolids(), skin3 = [q3.body, q3.neck, ...q3.legs], body = bodyTube(false), head = headTube(false, null, 1), neck = neckTube(false), t = l.trim, bare: Tube = { ...body, bump: undefined, tint: undefined };
  const at = (z: number): number => { let lo = 0, hi = 1; for (let i = 0; i < 20; i++) { const m = (lo + hi) / 2; if (between(BODY, m).p[2] < z) lo = m; else hi = m; } return lo; };
  /** A cloth over the back of the horse, from `z0` to `z1`, and down to the angle `a` on both sides. */
  const cover = (key: string, z0: number, z1: number, a: number, grow: number, color: number, f: Finish, fold = 0.006, skin: Skin = bodySkin) => b.add(once(`coverf${key}`, () => (key.includes('front') ? (g: THREE.BufferGeometry) => wrap(g, skin3, grow, 0.15) : (g: THREE.BufferGeometry) => fuse(g, q3.legs, 0.13, grow))(tube(`cover${key}`, () => ({ knots: piece(BODY, at(z0), at(z1), 10, grow), rings: 24, seg: 34, front: UP, arc: [-a, a], bump: (u, q) => fold * Math.sin(u * 19) * soft(Math.abs(q), 1.0, a) + 0.004 * Math.sin(u * 7 + q * 3) })))), color, NO, NO, 1, { ...f, skin });
  // The cloth has a gold edge and hangs down on both sides.
  cover('trim', -0.4, 0.33, 1.98, 0.018, t, { ...GOLD, rough: 0.45 }); cover('cloth', -0.37, 0.3, 1.9, 0.024, l.cloth, CLOTH); cover('line', -0.32, 0.25, 1.82, 0.031, t, { ...GOLD, rough: 0.45 }); cover('inner', -0.305, 0.235, 1.79, 0.037, l.cloth, CLOTH);
  // A Roman saddle with four horns, a belt under the belly, and straps around the chest and the tail.
  b.bone = H.body;
  b.add(tube('saddle', () => ({ knots: [{ p: [0, 1.4, -0.3], side: 0.13, front: 0.06, back: 0.02 }, { p: [0, 1.405, -0.24], side: 0.2, front: 0.115, back: 0.05 }, { p: [0, 1.395, -0.1], side: 0.205, front: 0.07, back: 0.05 }, { p: [0, 1.4, 0.08], side: 0.2, front: 0.07, back: 0.05 }, { p: [0, 1.42, 0.19], side: 0.17, front: 0.11, back: 0.05 }, { p: [0, 1.42, 0.24], side: 0.1, front: 0.05, back: 0.02 }], rings: 20, seg: 22, front: UP, caps: [true, true] })), 0x5b3620, [0, 0.01, 0], NO, 1, LEATHER);
  for (const s of [1, -1]) for (const z of [-0.23, 0.17]) { b.add(tube('horn4', () => ({ knots: [{ p: [0, 0, 0], side: 0.036, front: 0.03 }, { p: [0.012, 0.06, 0], side: 0.029, front: 0.025 }, { p: [0.035, 0.108, 0], side: 0.02, front: 0.019 }, { p: [0.046, 0.125, 0], side: 0.004, front: 0.004 }], rings: 8, seg: 9 })), 0x6b4226, [0.125 * s, 1.455, z], [z < 0 ? -0.3 : 0.25, 0, -0.12 * s], [s, 1, 1], LEATHER); b.add(stud(), t, [0.176 * s, 1.44, z], [0, 0, -1.2 * s], 0.017, GOLD); }
  const belt = (key: string, z: number, wide: number, color: number, f: Finish, a0 = 0, a1 = Math.PI * 2, out = 0.006) => b.add(band(`girth${key}`, () => ({ on: bare, lo: () => at(z - wide), hi: () => at(z + wide), out: [out, out], thick: 0.009, seg: 34, arc: a1 - a0 > 6.2 ? undefined : [a0, a1] })), color, NO, NO, 1, { ...f, skin: bodySkin });
  belt('belly', 0.13, 0.03, TACK, LEATHER, 1.6, Math.PI * 2 - 1.6, 0.012);
  const strap = (key: string, line: V3[], r: number, color: number, f: Finish, s = 1, skin: Skin = bodySkin, rings = 22) => b.add(tube(key, () => ({ knots: laidLine(line, skin3, 0.01 + up, 14).map((p) => ({ p, side: r * 0.4, front: r })), rings, seg: 7, front: UP })), color, NO, NO, [s, 1, 1], { ...f, skin });
  for (const s of [1, -1]) {
    strap(`breast${up}`, [[0.262, 1.33, 0.27], [0.276, 1.27, 0.42], [0.254, 1.2, 0.6], [0.195, 1.13, 0.765], [0.09, 1.1, 0.862], [0, 1.09, 0.886]], 0.022, TACK, LEATHER, s); strap(`crupper${up}`, [[0.245, 1.38, -0.38], [0.275, 1.345, -0.55], [0.257, 1.34, -0.74], [0.165, 1.355, -0.89], [0.06, 1.375, -0.965], [0, 1.38, -0.975]], 0.018, TACK, LEATHER, s);
    // Round plates of brass with leaves on the straps.
    for (const [x0, y0, z0, turn, side] of [[0.281, 1.262, 0.44, 1.35, 1], [0.225, 1.155, 0.715, 0.75, 1], [0.28, 1.342, -0.6, 1.62, 1]] as const) { const [x, y, z] = laid([x0, y0, z0], skin3, 0.02 + up); b.add(disc(18), t, [x * s * side, y, z], [Math.PI / 2, 0, -turn * s], [0.036, 0.012, 0.036], GOLD); b.add(half(), shade(t, 1.1), [x * s * side, y, z], [Math.PI / 2, 0, -turn * s], [0.018, 0.018, 0.018], { ...GOLD, fine: true }); for (let i = -1; i <= 1; i++) b.add(crisp(gem()), t, [x * s, y - 0.055, z + i * 0.018 * (turn > 1 ? 1 : 0.6)], NO, [0.007, 0.024, 0.01], { ...GOLD, fine: true }); }
    // Reins from the mouth to the saddle.
    b.add(tube(`rein${up}`, () => ({ knots: ([[0.062, 1.84, 1.43], [0.1, 1.72, 1.22], [0.135, 1.6, 0.94], [0.165, 1.55, 0.66], [0.12, 1.53, 0.44], [0.0, 1.495, 0.36]] as V3[]).map((p, i) => ({ p: i > 1 ? laid(p, [q3.neck, q3.body], 0.012 + up, 0.17) : p, side: 0.0035, front: 0.0095 })), rings: 24, seg: 6, front: UP })), TACK, NO, NO, [s, 1, 1], { ...LEATHER, skin: (_x, _y, z) => { const h = soft(z, 0.95, 1.4), o = 1 - soft(z, 0.35, 0.85); return [[H.head, h], [H.body, o], [H.neck, Math.max(0, 1 - h - o)]]; } });
    b.add(loop(0.2), t, [0.066 * s, 1.842, 1.432], [0, Math.PI / 2, 0], 0.021, { ...GOLD, bone: H.head });
  }
  b.add(crisp(gem()), t, [0, 1.055, 0.892 + up], NO, [0.022, 0.045, 0.014], { ...GOLD, skin: bodySkin }); b.add(disc(18), t, [0, 1.095, 0.89 + up], [Math.PI / 2, 0, 0], [0.042, 0.014, 0.042], GOLD);
  // The bridle: straps around the nose and the forehead and along the cheeks.
  const plain: Tube = { ...head, tint: undefined };
  const around = (t0: number, t1: number, arc?: readonly [number, number]) => b.add(band(`bridle${t0},${arc ?? ''}`, () => ({ on: plain, lo: () => t0, hi: () => t1, out: [0.0025, 0.0025], thick: 0.006, seg: arc ? 5 : 26, arc })), TACK, NO, NO, 1, { ...LEATHER, bone: H.head });
  around(0.6, 0.635); around(0.2, 0.232); for (const s of [1, -1]) { around(0.22, 0.75, s > 0 ? [1.52, 1.72] : [-1.72, -1.52]); for (const q of [0.215, 0.617]) { const p = onTube(plain, q, 1.62 * s, 0.009); b.add(disc(12), t, p, [Math.PI / 2, 0, -1.5 * s], [0.0165, 0.008, 0.0165], { ...GOLD, bone: H.head }); } }

  if (l.armor === 'none') return;
  const m = l.armor === 'gold' ? 0xe8b53c : l.armor === 'dark' ? 0x35303c : l.armor === 'mail' ? 0xaab2bb : t, f = l.armor === 'gold' ? GOLD : l.armor === 'saddle' ? GOLD : STEEL, edge = l.armor === 'dark' ? 0xc9402a : l.armor === 'mail' ? 0xd0a040 : 0xfff0b0;
  // A plate for the forehead and the nose.
  const mask = (a: number, t0: number, t1: number, out: number, color: number, fin: Finish, key: string) => b.add(tube(`mask${key}`, () => ({ knots: piece(HEAD, t0, t1, 8, out), rings: 16, seg: 14, front: UP, arc: [-a, a], bump: (u, q) => head.bump!(t0 + (t1 - t0) * u, q) + 0.007 * hill(q, 0.13) - 0.03 * soft(Math.abs(q), a * (1 - 0.55 * soft(u, 0.5, 1)) - 0.12, a) })), color, NO, NO, 1, { ...fin, bone: H.head });
  mask(l.armor === 'saddle' ? 0.42 : 0.86, 0.19, 0.6, 0.012, m, f, `${l.armor === 'saddle'}`);
  b.add(half(), edge, onTube(plain, 0.3, 0, 0.016), [0.55, 0, 0], [0.024, 0.014, 0.024], { ...GOLD, bone: H.head });
  if (l.armor === 'saddle') return;
  const cloth: Finish = l.armor === 'mail' ? MAIL : f;
  // Armor in rows of plates, or a coat of mail rings, over the neck, the chest, and the back.
  if (l.armor === 'mail') {
    b.add(once('crinetmailf', () => wrap(tube('crinetmail', () => ({ knots: piece(NECK, 0.06, 0.8, 9, 0.022), rings: 22, seg: 28, bump: (u, a) => 0.004 * Math.sin(a * 6 + u * 12) })), [q3.neck, q3.body], 0.024, 0.17)), m, NO, NO, 1, { ...cloth, skin: neckSkin });
    cover('mailfront', 0.31, 0.859, 2.55, 0.016, m, cloth, 0.008); cover('mailback', -0.93, -0.39, 2.2, 0.016, m, cloth, 0.008);
  } else {
    // The edges of the plates.
    const hoop = (key: string, p: (a: number) => V3, most: number, on: readonly Solid[], out: number, skin: Skin) => b.add(tube(`hoop${key}`, () => ({ knots: Array.from({ length: 25 }, (_, i) => ({ p: laid(p(-most + (i / 24) * most * 2), on, out), side: 0.011, front: 0.007 })), rings: 40, seg: 6, front: [0, 0.3, 1] })), edge, NO, NO, 1, { ...GOLD, skin });
    const wrapNeck = (g: THREE.BufferGeometry, i: number) => (i < 3 ? wrap(g, [q3.neck, q3.body], 0.031, 0.17) : g);
    for (let i = 0; i < 7; i++) { const t0 = 0.12 + i * 0.1; b.add(once(`crinetf${i}`, () => wrapNeck(tube(`crinet${i}`, () => ({ knots: piece(NECK, t0, t0 + 0.125, 4, (q) => 0.03 - ((q - t0) / 0.125) * 0.012), rings: 5, seg: 30 })), i)), i % 2 ? m : shade(m, 0.82), NO, NO, 1, { ...f, skin: neckSkin }); hoop(`crinetedge${i}`, (a) => onTube(neck, t0 + 0.012, a, 0.03), Math.PI, [q3.neck, q3.body], 0.034, neckSkin); }
    for (let i = 0; i < 4; i++) { cover(`front${i}`, 0.31 + i * 0.125, i === 3 ? 0.859 : 0.455 + i * 0.13, 2.35, 0.024 - i * 0.002, i % 2 ? m : shade(m, 0.84), f, 0); cover(`back${i}`, -0.53 - i * 0.13, -0.385 - i * 0.125, 1.95, 0.024 - i * 0.002, i % 2 ? m : shade(m, 0.84), f, 0); }
    for (const z of [0.33, 0.57, -0.4, -0.66, -0.9]) hoop(`barb${z}`, (a) => onTube(bare, at(z), a, 0.03), z > 0 ? 2.35 : 1.95, skin3, 0.026, bodySkin);
    for (const s of [1, -1]) for (const z of [0.44, 0.7, -0.53, -0.78]) for (const a of [0.8, 1.35, 1.85]) b.add(stud(), edge, laid(onTube(bare, at(z), a * s, 0.026), skin3, 0.026), [0, 0, -a * s], 0.013, { ...GOLD, skin: bodySkin, fine: true });
    if (l.armor === 'dark') { for (let i = 0; i < 8; i++) { const p = onTube(neck, 0.2 + i * 0.09, Math.PI, 0.0); b.add(crisp(cone(5)), 0xc9ced4, [p[0], p[1] + 0.05, p[2] - 0.04], [-0.75, 0, 0], [0.018, 0.15, 0.024], { ...STEEL, skin: neckSkin }); } b.add(crisp(cone(5)), 0xc9ced4, onTube(plain, 0.33, 0, 0.09), [0.95, 0, 0], [0.018, 0.2, 0.018], { ...STEEL, bone: H.head }); }
  }
  b.add(ring(0.08), edge, [0, 2.1, 0.985], [0.9, 0, 0], [0.095, 0.095, 0.1], { ...GOLD, bone: H.head, fine: true });
}

// ---------------------------------------------------------------- the elephant
export const EL = { body: 0, head: 1, t1: 2, t2: 3, t3: 4, earL: 5, earR: 6, fl: 7, fr: 8, bl: 9, br: 10, tail: 11 } as const;
export const ELEPHANT_BONES: { p: number; at: [number, number, number] }[] = [
  { p: -1, at: [0, 2.3, 0] }, { p: 0, at: [0, 2.9, 1.45] }, { p: 1, at: [0, 2.55, 2.3] }, { p: 2, at: [0, 1.85, 2.5] }, { p: 3, at: [0, 1.25, 2.55] },
  { p: 1, at: [0.55, 3.0, 1.55] }, { p: 1, at: [-0.55, 3.0, 1.55] },
  { p: 0, at: [0.6, 1.7, 0.95] }, { p: 0, at: [-0.6, 1.7, 0.95] }, { p: 0, at: [0.62, 1.7, -0.95] }, { p: 0, at: [-0.62, 1.7, -0.95] }, { p: 0, at: [0, 2.5, -1.6] },
];
const TORSO: Knot[] = [k(2.35, -1.72, 0.05, 0.06), k(2.33, -1.62, 0.42, 0.45, 0.5), k(2.3, -1.35, 0.8, 0.78, 0.82), k(2.28, -0.9, 1.02, 0.98, 0.95), k(2.28, -0.3, 1.12, 1.08, 1.02), k(2.3, 0.3, 1.1, 1.05, 1.0), k(2.35, 0.85, 0.95, 0.98, 0.92), k(2.45, 1.3, 0.72, 0.85, 0.78), k(2.6, 1.65, 0.5, 0.6, 0.55), k(2.7, 1.8, 0.3, 0.3, 0.3)];
const TRUNK: Knot[] = [k(3.12, 2.12, 0.4, 0.16, 0.4), k(2.86, 2.33, 0.31, 0.17, 0.34), k(2.55, 2.45, 0.235, 0.165, 0.24), k(2.2, 2.51, 0.192, 0.155, 0.18), k(1.85, 2.53, 0.165, 0.14, 0.15), k(1.5, 2.55, 0.143, 0.125, 0.13), k(1.18, 2.56, 0.122, 0.11, 0.11), k(0.9, 2.58, 0.104, 0.095, 0.095), k(0.68, 2.62, 0.09, 0.082, 0.082), k(0.58, 2.68, 0.078, 0.07, 0.07)];
const PILLAR: Knot[] = [k(0.0, 0.05, 0.36, 0.39, 0.33), k(0.09, 0.04, 0.35, 0.38, 0.33), k(0.24, 0.0, 0.295, 0.31, 0.3), k(0.55, -0.01, 0.27, 0.28, 0.28), k(0.85, 0.01, 0.3, 0.32, 0.29), k(1.15, 0.0, 0.33, 0.36, 0.35), k(1.5, -0.02, 0.38, 0.45, 0.44), k(1.9, -0.05, 0.42, 0.52, 0.52), k(2.3, -0.06, 0.3, 0.42, 0.42)];

export const elephantGeometry = (cloth: number, trim: number, gloomy: boolean, level: Level = 0): THREE.BufferGeometry => elephants(`${cloth},${trim},${gloomy}`, level, () => makeElephant(cloth, trim, gloomy, level));
function makeElephant(cloth: number, trim: number, gloomy: boolean, level: Level): THREE.BufferGeometry {
  const b = new Builder(level), c = gloomy ? 0x4b4650 : 0x8f8882, f = HIDE;
  const legShare: Skin = (x, y, z) => { const q = 0.5 * soft(Math.abs(x), 0.3, 0.8) * (1 - soft(y, 1.5, 2.3)), front = soft(z, -0.3, 0.3), h = soft(z, 1.2, 1.75); return [[EL.body, (1 - q) * (1 - h)], [EL.head, h], [x > 0 ? EL.fl : EL.fr, q * front * (1 - h)], [x > 0 ? EL.bl : EL.br, q * (1 - front) * (1 - h)]]; };
  const barrel: Tube = { knots: TORSO, rings: 46, seg: 44, front: UP, bump: (t, a) => { const s = Math.abs(away(a, 0)), z = between(TORSO, t).p[2]; return 0.05 * hill(s, 0.28) * hill(z + 0.4, 0.9) + 0.045 * hill(z - 0.85, 0.28) * hill(s - 1.5, 0.6) - 0.035 * hill(z - 0.45, 0.12) * hill(s - 1.9, 0.6) + 0.05 * hill(z + 0.95, 0.35) * hill(s - 1.5, 0.6) - 0.04 * hill(z + 0.45, 0.13) * hill(s - 2.1, 0.5) + 0.012 * Math.sin(z * 17 + s * 3) * hill(s - 1.9, 0.8) + 0.008 * Math.sin(s * 14 + z * 6); }, tint: (t, a) => { const s = Math.abs(away(a, 0)), z = between(TORSO, t).p[2], q = 1 - 0.3 * hill(z - 0.45, 0.13) * hill(s - 2, 0.6) - 0.3 * hill(z + 0.45, 0.14) * hill(s - 2.1, 0.5) - 0.15 * soft(s, 2.2, 3.1); return [q, q * 0.99, q * 0.97]; } };
  const skull: Tube = { knots: [k(2.86, 1.32, 0.3, 0.3, 0.3), k(2.92, 1.5, 0.56, 0.58, 0.55), k(2.96, 1.78, 0.655, 0.66, 0.64), k(2.96, 2.02, 0.61, 0.6, 0.62), k(2.92, 2.22, 0.49, 0.47, 0.5), k(2.88, 2.38, 0.33, 0.34, 0.36), k(2.86, 2.46, 0.12, 0.14, 0.16)], rings: 34, seg: 38, front: UP, caps: [true, true], bump: (t, a) => { const s = Math.abs(away(a, 0)); return 0.07 * hill(s - 0.42, 0.3) * hill(t - 0.38, 0.2) - 0.035 * hill(s, 0.16) * hill(t - 0.4, 0.25) - 0.05 * hill(s - 1.15, 0.28) * hill(t - 0.62, 0.13) + 0.06 * hill(s - 1.5, 0.2) * hill(t - 0.68, 0.1) + 0.06 * hill(s - 2.1, 0.4) * hill(t - 0.55, 0.2); } };
  const legs4 = [[0.6, 0.95], [-0.6, 0.95], [0.62, -0.95], [-0.62, -0.95]] as const, pillar: Tube = { knots: PILLAR, rings: 40, seg: 24, bump: (t, a) => { const y = between(PILLAR, t).p[1]; return 0.012 * Math.sin(y * 34 + 0.8 * Math.sin(a * 2)) * hill(y - 0.72, 0.4) + 0.025 * hill(y - 0.86, 0.1) * hill(away(a, 0), 0.7); }, tint: (t) => { const y = between(PILLAR, t).p[1], q = 1 - 0.1 * (0.5 - 0.5 * Math.sin(y * 34)) * hill(y - 0.72, 0.4) - 0.25 * (1 - soft(y, 0, 0.3)); return [q, q * 0.98, q * 0.94]; } };
  const big = solidTube(barrel), limbs = legs4.map(([x, z]) => solidTube(pillar, [x, 0, z]));
  b.add(once('ebodyf', () => fuse(fuse(tube('ebody', () => barrel), limbs, 0.42), [solidTube(skull)], 0.35)), c, NO, NO, 1, { ...f, skin: legShare });

  // ---- the head: two high bumps on top, thin temples, and the long trunk
  b.bone = EL.head;
  const nose: Tube = { knots: TRUNK, rings: 1, seg: 1 };
  b.add(once('eheadf', () => fuse(fuse(tube('ehead', () => skull), [solidTube(nose)], 0.26), [big], 0.35)), c, NO, NO, 1, f);
  b.add(tube('jaw', () => ({ knots: [k(2.56, 1.72, 0.3, 0.25, 0.2), k(2.42, 1.95, 0.3, 0.24, 0.16), k(2.27, 2.16, 0.2, 0.17, 0.1), k(2.13, 2.31, 0.075, 0.08, 0.05), k(2.08, 2.35, 0.01, 0.01, 0.01)], rings: 14, seg: 18, front: UP })), shade(c, 0.9), NO, NO, 1, f);
  const trunkSkin: Skin = (_x, y) => { const a = soft(y, 2.45, 2.85), t1 = soft(y, 1.68, 2.02), t2 = soft(y, 1.1, 1.4); return [[EL.head, a], [EL.t1, (1 - a) * t1], [EL.t2, (1 - t1) * t2], [EL.t3, (1 - t1) * (1 - t2)]]; };
  b.add(once('trunkf', () => fuse(tube('trunk', () => ({ knots: TRUNK, rings: 76, seg: 24, caps: [true, true], bump: (t, a) => 0.011 * Math.sin(t * 165) * soft(t, 0.1, 0.3) * (0.5 + 0.5 * Math.cos(a)) + 0.004 * Math.sin(t * 90 + a * 2), tint: (t, a) => { const q = 1 - 0.13 * (0.5 - 0.5 * Math.sin(t * 165)) * soft(t, 0.1, 0.3) * (0.5 + 0.5 * Math.cos(a)); return [q, q * (1 - 0.08 * soft(t, 0.7, 1)), q * (1 - 0.1 * soft(t, 0.7, 1))]; } })), [solidTube(skull)], 0.26)), c, NO, NO, 1, { ...f, skin: trunkSkin });
  for (const s of [1, -1]) b.add(ball(9, 7), 0x3a2c2a, [0.028 * s, 0.575, 2.715], [0.7, 0, 0], [0.018, 0.024, 0.012], { rough: 0.8, bone: EL.t3 });
  for (const s of [1, -1]) {
    const eye: V3 = [0.548 * s, 2.93, 2.2];
    b.add(ball(12, 9), gloomy ? 0xff4010 : 0x2a1608, eye, [0, 0.9 * s, 0], [0.05, 0.05, 0.036], gloomy ? { glow: 2.6 } : { rough: 0.06 }); if (!gloomy) b.add(ball(8, 6), 0x080504, [0.566 * s, 2.93, 2.216], [0, 0.9 * s, 0], [0.026, 0.028, 0.026], { rough: 0.05, fine: true });
    for (const [v, r] of [[1, 0.017], [-1, 0.013]] as const) b.add(ring(0.28, Math.PI), shade(c, 0.8), eye, [0, 0.9 * s, v > 0 ? 0 : Math.PI], [0.058, v > 0 ? 0.045 : 0.05, r * 7], f);
    // Ears like big leaves with waves on the edge.
    const ear = sheet('elear', 20, 18, (u, v) => { const x = (u + 1) / 2, top = 0.62 - 0.32 * x * x, low = -0.62 + 0.75 * (1 - x) ** 1.6 * 0.35 - 0.28 * hill(x - 0.42, 0.3), out = 1.02 * (0.72 + 0.5 * Math.sin(Math.min(1, (1 - v) * 0.86 + 0.2) * Math.PI)) * 0.86; return [x * out, top + (low - top) * v, -0.16 * x * x + 0.05 * Math.sin(v * 11 + x * 4) * x * x + 0.05 * hill(v, 0.12) * x + 0.05 * Math.sin(x * 3)]; }, (u, v) => { const x = (u + 1) / 2, q = 1 - 0.12 * Math.abs(Math.sin(v * 9 + x * 6)) * x, pink = soft(x, 0.45, 1) * 0.28 + 0.1 * hill(v - 0.75, 0.25); return [q * (1 + pink * 0.5), q * (1 - pink * 0.3), q * (1 - pink * 0.34)]; });
    b.add(ear, c, [0.53 * s, 2.88, 1.62], [0, -0.42 * s * -1, 0], [1.02 * s, 1.12, 1], { ...f, skin: (x) => { const q = soft(Math.abs(x), 0.52, 0.78); return [[EL.head, 1 - q], [s > 0 ? EL.earL : EL.earR, q]]; } });
    // The tusks bend up, with rings of gold.
    b.add(tube('tusk', () => ({ knots: [{ p: [0.3, 2.62, 2.16], side: 0.115, front: 0.115 }, { p: [0.35, 2.36, 2.36], side: 0.11, front: 0.11 }, { p: [0.4, 2.12, 2.6], side: 0.098, front: 0.098 }, { p: [0.42, 1.98, 2.9], side: 0.082, front: 0.082 }, { p: [0.4, 1.98, 3.2], side: 0.062, front: 0.062 }, { p: [0.34, 2.12, 3.46], side: 0.035, front: 0.035 }, { p: [0.3, 2.24, 3.58], side: 0.003, front: 0.003 }], rings: 32, seg: 14, front: UP, tint: (t) => { const q = 0.82 + 0.18 * soft(t, 0.15, 0.6); return [1, q + 0.02, q * 0.95]; } })), 0xf6edd6, NO, NO, [s, 1, 1], { rough: 0.3 });
    for (const t of [0.38, 0.62]) { const on: Tube = { knots: [{ p: [0.3, 2.62, 2.16], side: 0.115, front: 0.115 }, { p: [0.35, 2.36, 2.36], side: 0.11, front: 0.11 }, { p: [0.4, 2.12, 2.6], side: 0.098, front: 0.098 }, { p: [0.42, 1.98, 2.9], side: 0.082, front: 0.082 }, { p: [0.4, 1.98, 3.2], side: 0.062, front: 0.062 }, { p: [0.34, 2.12, 3.46], side: 0.035, front: 0.035 }, { p: [0.3, 2.24, 3.58], side: 0.003, front: 0.003 }], rings: 1, seg: 1, front: UP }; b.add(band(`tuskring${t}`, () => ({ on, lo: () => t - 0.02, hi: () => t + 0.025, out: [0.0, 0.0], thick: 0.018, seg: 18 })), trim, NO, NO, [s, 1, 1], GOLD); }
  }
  // The cloth and the gold plate on the forehead.
  const front = (u: number, v: number, wide: number, out: number): V3 => onTube(skull, 0.4 + v * 0.42, -u * wide * (1 - 0.74 * Math.max(0, v) ** 1.5), out);
  b.add(sheet('forehead', 16, 18, (u, v) => front(u, v, 0.8, 0.045)), cloth, NO, NO, 1, CLOTH); b.add(sheet('foreheadedge', 16, 18, (u, v) => front(u, v * 1.03 - 0.015, 0.92, 0.03)), trim, NO, NO, 1, { ...GOLD, rough: 0.45 });
  { const p = front(0, 0.52, 0, 0.05); b.add(disc(22), trim, p, [0.75, 0, 0], [0.14, 0.03, 0.14], GOLD); b.add(crisp(gem()), gloomy ? 0xff5020 : 0xc01838, [p[0], p[1] + 0.012, p[2] + 0.014], [-0.85, 0, 0], [0.062, 0.08, 0.035], { rough: 0.08, glow: 0.35 }); }
  for (let i = -3; i <= 3; i++) b.add(stud(), trim, front(i / 3.3, 0.1, 0.8, 0.045), [0.2, 0, -i * 0.2], 0.026, { ...GOLD, fine: true }); for (const s of [1, -1]) for (let i = 0; i < 5; i++) b.add(stud(), trim, front(s * 0.82, 0.24 + i * 0.14, 0.8, 0.045), [0.7, 0, -s * 0.4], 0.02, { ...GOLD, fine: true });

  // ---- legs like pillars
  for (const [bone, i4] of [[EL.fl, 0], [EL.fr, 1], [EL.bl, 2], [EL.br, 3]] as const) {
    const [x, z] = legs4[i4]!;
    b.add(once(`pillarf${x},${z}`, () => fuse(placed(tube('pillar', () => pillar), [x, 0, z], [1, 1, 1]), [big], 0.42)), c, NO, NO, 1, { ...f, skin: (px, y, pz) => { const q = 1 - legShare(px, y, pz)[bone === EL.fl || bone === EL.fr ? 2 : 3]![1], m = soft(y, 1.35, 1.9) * q; return [[bone, 1 - m], [EL.body, m]]; } });
    for (let i = -2; i <= 2; i++) { const a = i * 0.42; b.add(ball(10, 7), 0xd6cbb8, [x + Math.sin(a) * 0.345, 0.075, z + 0.05 + Math.cos(a) * 0.365], [0, a, 0], [0.068, 0.075, 0.032], { rough: 0.45, bone }); }
    b.add(band('anklet', () => ({ on: { knots: PILLAR, rings: 1, seg: 1 }, lo: () => 0.335, hi: () => 0.385, out: [0.012, 0.012], thick: 0.03, seg: 26 })), trim, [x, 0, z], NO, 1, { ...GOLD, bone }); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; b.add(ball(7, 5), trim, [x + Math.sin(a) * 0.315, 0.485, z + Math.cos(a) * 0.325], NO, 0.03, { ...GOLD, bone, fine: true }); }
  }
  b.add(tube('etail', () => ({ knots: [k(2.55, -1.6, 0.08, 0.08), k(2.2, -1.78, 0.055, 0.055), k(1.8, -1.84, 0.04, 0.04), k(1.4, -1.85, 0.03, 0.03), k(1.3, -1.85, 0.03, 0.03)], rings: 16, seg: 9, bump: (t) => 0.004 * Math.sin(t * 80) })), c, NO, NO, 1, { ...f, bone: EL.tail }); for (let i = 0; i < 6; i++) b.add(lock(), 0x1c1614, [Math.sin(i) * 0.02, 1.36, -1.85 + Math.cos(i) * 0.02], [0, i, 0], [0.22, 0.32, 0.22], { ...HAIR, bone: EL.tail });

  // ---- the big cloth, the ropes, and the wooden tower
  b.bone = EL.body;
  const at = (z: number): number => { let lo = 0, hi = 1; for (let i = 0; i < 20; i++) { const m = (lo + hi) / 2; if (between(TORSO, m).p[2] < z) lo = m; else hi = m; } return lo; };
  const cover = (key2: string, z0: number, z1: number, a: number, grow: number, color: number, fin: Finish) => b.add(once(`ecoverf${key2}`, () => fuse(tube(`ecover${key2}`, () => ({ knots: piece(TORSO, at(z0), at(z1), 10, grow), rings: 26, seg: 38, front: UP, arc: [-a, a], bump: (u, q) => barrel.bump!(at(z0) + (at(z1) - at(z0)) * u, q) + 0.018 * Math.sin(u * 24) * soft(Math.abs(q), 1.1, a) })), limbs, 0.42, grow)), color, NO, NO, 1, { ...fin, skin: legShare });
  cover('trim', -1.12, 0.86, 1.92, 0.035, trim, { ...GOLD, rough: 0.45 }); cover('cloth', -1.05, 0.79, 1.84, 0.052, cloth, CLOTH); cover('line', -0.92, 0.66, 1.7, 0.062, trim, { ...GOLD, rough: 0.45 }); cover('inner', -0.88, 0.62, 1.66, 0.072, cloth, CLOTH);
  // Tassels on the edge.
  const skirt: Tube = { knots: TORSO, rings: 1, seg: 1, front: UP }; for (const s of [1, -1]) for (let i = 0; i < 11; i++) { const p = onTube(skirt, at(-1.05 + i * 0.185), 1.93 * s, 0.06); b.add(ball(8, 6), trim, p, NO, 0.034, { ...GOLD, skin: legShare }); b.add(lock(), i % 2 ? trim : cloth, [p[0], p[1] - 0.02, p[2]], NO, [0.32, 0.2, 0.45], { ...HAIR, skin: legShare, fine: true }); }
  for (const z of [-0.62, 0.42]) b.add(band(`rope${z}`, () => ({ on: skirt, lo: () => at(z - 0.05), hi: () => at(z + 0.05), out: [0.085, 0.085], thick: 0.02, seg: 40 })), 0x5b3620, NO, NO, 1, { ...LEATHER, skin: legShare });
  tower(b, cloth, trim);
  b.dim([[0, 2.3, -0.9, 0.85], [0, 2.3, 0, 0.95], [0, 2.35, 0.9, 0.8], [0, 2.95, 1.85, 0.5], ...[[0.6, 0.95], [-0.6, 0.95], [0.62, -0.95], [-0.62, -0.95]].map(([x, z]) => [x!, 0.9, z!, 0.3] as [number, number, number, number])]);
  return b.build();
}
/** A tower of planks for the soldiers on the back. */
function tower(b: Builder, cloth: number, trim: number): void {
  const z0 = -0.1, plank = (x: number, y: number, z: number, sx: number, sy: number, sz: number, i: number) => b.add(cube(), [0x7a5230, 0x6b4426, 0x86603a][i % 3]!, [x, y, z], NO, [sx, sy, sz], WOOD);
  for (let i = 0; i < 6; i++) plank(-0.57 + i * 0.228, 3.6 + (i % 2) * 0.008, z0, 0.222, 0.1, 1.68, i);
  for (const z of [-0.6, 0.6]) plank(0, 3.52, z0 + z, 1.5, 0.12, 0.14, 1);
  for (const s of [1, -1]) {
    for (let i = 0; i < 4; i++) { plank(0.68 * s, 3.74 + i * 0.152, z0, 0.05, 0.145, 1.56, i + (s > 0 ? 1 : 0)); plank(0, 3.74 + i * 0.152, z0 + 0.79 * s, 1.36, 0.145, 0.05, i); }
    b.add(cube(), trim, [0.69 * s, 4.345, z0], NO, [0.09, 0.05, 1.68], GOLD); b.add(cube(), trim, [0, 4.345, z0 + 0.8 * s], NO, [1.47, 0.05, 0.09], GOLD);
    for (const q of [1, -1]) { b.add(rod(0.92, 12), 0x5a3820, [0.69 * s, 4.0, z0 + 0.8 * q], NO, [0.06, 0.98, 0.06], WOOD); b.add(ball(12, 9), trim, [0.69 * s, 4.53, z0 + 0.8 * q], NO, [0.07, 0.085, 0.07], GOLD); for (const y of [3.7, 4.25]) b.add(ring(0.16), trim, [0.69 * s, y, z0 + 0.8 * q], [Math.PI / 2, 0, 0], 0.064, { ...GOLD, fine: true }); }
    // Round shields hang on the walls.
    for (let i = -1; i <= 1; i++) { const at: V3 = [0.72 * s, 4.02, z0 + i * 0.49], r: V3 = [0, 0, -Math.PI / 2 * s]; b.add(half(), i ? cloth : shade(cloth, 1.35), at, r, [0.205, 0.065, 0.205], { rough: 0.45, kind: K.leather }); b.add(ring(0.09), trim, at, [0, Math.PI / 2, 0], [0.205, 0.205, 0.2], GOLD); b.add(half(), trim, [at[0] + 0.05 * s, at[1], at[2]], r, [0.06, 0.05, 0.06], GOLD); }
    b.add(sheet('banner', 8, 6, (u, v) => [u * 0.5, 0.2 - v * (0.36 - 0.1 * Math.abs(Math.sin(u * 7))), 0.012 * Math.cos(u * 9)]), cloth, [0, 4.1, z0 + 0.835 * s], [0, s > 0 ? 0 : Math.PI, 0], 1, CLOTH);
  }
}
