import * as THREE from 'three';
import { ARM_X, B, BROWN, CLOTH, FUR, GOLD, LEATHER, shade, STEEL, WOOD } from './body';
import { ball, type Builder, cone, crisp, cube, disc, gem, half, hill, K, loop, once, plate, ring, rod, sheet, signed, soft, solid, steps, tube, type Finish, type Skin, type V3 } from './build';
import { stud } from './armor';
import { SIGN } from './material';
import type { Look } from './look';

const NO: V3 = [0, 0, 0], EDGE: Finish = { metal: 0.92, rough: 0.2, kind: K.metal }, BOARD: Finish = { rough: 0.5, kind: K.sign }, HAFT = 0x7a5230;

// ---------------------------------------------------------------- capes
const mix = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
/** The cape lies around the neck, goes over the shoulders, and falls down behind the body in folds. */
const drape = (w: number, u: number, v: number, out = 0, r = 0.132): V3 => {
  // The upper corners go to the two clasps on the chest.
  const a = Math.PI - u * 2.0, corner = soft(Math.abs(u), 0.72, 1), top: V3 = [Math.sin(a) * (0.165 + 0.08 * v * 5 * Math.abs(u)) * w, 1.526 + 0.014 * Math.abs(u) - 0.024 * u * u - 0.026 * corner, (Math.cos(a) * 0.128 + 0.042 * corner) * w];
  const fold = (0.008 + 0.032 * v) * Math.cos(u * 11 + Math.sin(u * 3) + v * 0.8), hang: V3 = [u * (0.27 + 0.15 * v) * w, 1.54 - 0.05 * u * u * (1 - v) - 1.08 * v, -(0.155 + 0.02 * soft(v, 0, 0.3)) * w - 0.05 * v - fold + 0.085 * u * u * (1 - v) - out];
  return rest(mix(top, hang, soft(v, 0, 0.17)), w, r + out);
};
/** How far the armor stands out from the middle of a shoulder. */
const SHOULDER: Partial<Record<Look['armor'], number>> = { bands: 0.144, plate: 0.144, muscle: 0.158, leather: 0.142, chain: 0.162, fur: 0.15 };
/** The cloth lies on the round shoulder and does not cut through it. */
const rest = (p: V3, w: number, r: number): V3 => {
  const x = Math.abs(p[0]) / w, cy = 1.397 - 0.03 * soft(x, 0.12, 0.28), R = r * soft(x, 0, 0.05) * (1 - 0.2 * soft(x, 0.25, 0.31)), dy = p[1] - cy, dz = p[2] / w;
  if (dy < 0) return [p[0], p[1], Math.min(dz, -R * soft(p[1], 1.16, 1.32)) * w];
  const d = Math.hypot(dy, dz);
  return d >= R ? p : d < 1e-4 ? [p[0], cy + R, p[2]] : [p[0], cy + (dy * R) / d, ((dz * R) / d) * w];
};
const capeSkin: Skin = (_x, y) => { const t = soft(y, 1.4, 1.5), low = 1 - soft(y, 0.86, 1.14); return [[B.torso, t], [B.cape, (1 - t) * (1 - low)], [B.cape2, (1 - t) * low]]; };
/** A big feather for a wing. It goes up. */
export const plume = () => sheet('plume', 4, 7, (u, v) => { const t = 1 - v; return [u * (0.02 + 0.13 * Math.sin(Math.min(1, t * 0.95 + 0.1) * Math.PI) ** 0.6), t, 0.03 * Math.abs(u) - 0.09 * t * t]; }, (u) => { const k = 0.82 + 0.18 * Math.min(1, Math.abs(u) * 3); return [k, k, k]; });

export function cape(b: Builder, l: Look): void {
  if (l.capeKind === 'none') return;
  const c = l.cape, w = l.wide, f: Finish = { ...CLOTH, skin: capeSkin }, rags = l.capeKind === 'rags';
  if (l.capeKind === 'wings') {
    for (const s of [1, -1]) {
      b.add(tube('wingarm', () => ({ knots: [{ p: [0.07, 1.34, -0.17], side: 0.03, front: 0.03 }, { p: [0.17, 1.5, -0.225], side: 0.034, front: 0.03 }, { p: [0.33, 1.6, -0.24], side: 0.028, front: 0.026 }, { p: [0.5, 1.58, -0.24], side: 0.012, front: 0.012 }], rings: 14, seg: 9, front: [0, 0, 1], caps: [true, true] })), shade(c, 0.95), NO, NO, [s, 1, 1], { bone: B.cape, rough: 0.85, kind: K.hair });
      // Three rows of feathers: long ones below, and short ones above.
      for (const [row, [n, long, y0]] of ([[10, 0.74, 0], [9, 0.42, 0.01], [8, 0.24, 0.02]] as const).entries()) for (let i = 0; i < n; i++) { const t = i / (n - 1), x = 0.09 + t * 0.41, y = 1.4 + Math.sin(t * 2.0 + 0.15) * 0.19 + y0; b.add(plume(), row === 0 && i % 2 ? shade(c, 0.86) : row === 1 ? shade(c, 0.95) : c, [x * s, y, -0.235 - row * 0.012], [-0.06, 0, (Math.PI - 0.22 - t * 1.05) * -s], [0.62 - row * 0.1, long * (0.74 + 0.3 * t), 0.4], { bone: B.cape, rough: 0.85, kind: K.hair }); }
    }
    return;
  }
  const end = (u: number, v: number): number => (rags ? v * (1 - 0.1 * Math.abs(Math.sin(u * 8.5)) - 0.07 * Math.abs(Math.sin(u * 21 + 1))) : v), r = SHOULDER[l.armor], key = `${w},${rags},${r}`;
  b.add(sheet(`cape${key}`, rags ? 34 : 24, 20, (u, v) => drape(w, u, end(u, v ** 1.5), 0, r)), c, NO, NO, 1, f);
  if (!rags) { b.add(sheet(`capehem${key}`, 24, 2, (u, v) => drape(w, u, 0.94 + v * 0.045, 0.004 - 0.0)), l.trim, NO, NO, 1, { ...GOLD, rough: 0.5, skin: capeSkin }); b.add(sheet(`capehemin${key}`, 24, 2, (u, v) => drape(w, u, 0.94 + v * 0.045, -0.004)), l.trim, NO, NO, 1, { ...GOLD, rough: 0.5, skin: capeSkin, fine: true }); }
  if (l.capeKind === 'eagle') b.add(signed(sheet(`capesign${w}`, 18, 18, (u, v) => drape(w, -u * 0.72, 0.2 + v * 0.44, 0.005), undefined, true), SIGN.eagle), c, NO, NO, 1, { ...BOARD, rough: 0.8, skin: capeSkin });
  if (l.capeKind === 'fur') for (let row = 0; row < 3; row++) for (let i = 0; i < (b.low ? 11 : 21); i++) {
    // A white collar with small black tails, like the kings had.
    const n = b.low ? 11 : 21, u = -1.02 + ((i + row / 2) / n) * 2.04, a = Math.PI - u * 2.35, r = 0.135 + row * 0.045, s = Math.sin(a), q = Math.cos(a);
    b.add(tube('furlock', () => ({ knots: [{ p: [0, -1, 0.3], side: 0.05, front: 0.04 }, { p: [0, -0.55, 0.1], side: 0.36, front: 0.22 }, { p: [0, -0.1, 0], side: 0.5, front: 0.28 }, { p: [0, 0.2, -0.1], side: 0.2, front: 0.12 }], rings: 5, seg: 6, caps: [false, true] })), i % 5 === row ? 0x1c1614 : i % 2 ? 0xf2ece0 : 0xd8d0c2, [s * r * w * 1.25, 1.535 - row * 0.034, q * r * w * 0.92 - 0.01], [-(0.95 - row * 0.12) * q, 0, (0.95 - row * 0.12) * s], [0.075, 0.088, 0.075], { ...FUR, skin: () => [[B.torso, 0.75], [B.cape, 0.25]] });
  }
  for (const s of [1, -1]) { const at: V3 = [0.152 * s * w, 1.488, 0.092 * w]; b.add(half(), l.trim, at, [1.0, 0, -0.35 * s], [0.031, 0.016, 0.031], { ...GOLD, bone: B.torso }); b.add(crisp(gem()), 0x8a1420, [at[0] + 0.004 * s, at[1] + 0.008, at[2] + 0.014], [-0.5, 0.3 * s, 0], [0.012, 0.014, 0.008], { rough: 0.1, glow: 0.2, bone: B.torso, fine: true }); }
}

// ---------------------------------------------------------------- weapons
type Cut = readonly (readonly [number, number])[];
/** A blade along z with a sharp edge on both sides: pairs of a place along it and its half width. */
const edge = (key: string, line: Cut, thick: number) => once(`edge${key}`, () => crisp(tube(`edge${key}`, () => ({ knots: line.map(([z, wide]) => ({ p: [0, 0, z], side: thick * Math.min(1, wide * 40 + 0.1), front: wide })), rings: (line.length - 1) * 3, seg: 4, front: [0, 1, 0], caps: [true, false] }))));
/** The head of an axe, sharp in front. */
const axe = () => once('axehead', () => {
  const pos: number[] = [], idx: number[] = [], n = steps(14, 7), rows = 5;
  for (const side of [1, -1]) for (let i = 0; i <= rows; i++) for (let j = 0; j <= n; j++) { const t = i / rows, u = (j / n) * 2 - 1, half2 = 0.036 + 0.082 * t ** 1.7; pos.push(side * (0.016 * (1 - soft(t, 0.35, 1))), 0.012 + 0.2 * t + 0.035 * t * (1 - u * u) + 0.0 * u, u * half2 - 0.012 * t * (u < 0 ? 1.6 : 0)); }
  const w = n + 1, off = w * (rows + 1);
  for (let i = 0; i < rows; i++) for (let j = 0; j < n; j++) { const p = i * w + j; idx.push(p, p + w, p + 1, p + 1, p + w, p + w + 1); const q = p + off; idx.push(q, q + 1, q + w, q + 1, q + w + 1, q + w); }
  for (let i = 0; i < rows; i++) for (const j of [0, n]) { const p = i * w + j, q = p + off; if (j) idx.push(p, p + w, q, q, p + w, q + w); else idx.push(p, q, p + w, q, q + w, p + w); }
  return crisp(solid(pos, idx));
});
const shaft = (key: string, len: number, r: number) => tube(`shaft${key}`, () => ({ knots: [{ p: [0, 0, 0], side: r * 0.92, front: r * 0.92 }, { p: [0, 0, len / 2], side: r, front: r }, { p: [0, 0, len], side: r * 0.9, front: r * 0.9 }], rings: 6, seg: 8, front: [0, 1, 0], caps: [true, true], bump: (t, a) => 0.0009 * Math.sin(a * 3 + t * 40) }));

export function weapon(b: Builder, l: Look): void {
  b.bone = B.weapon;
  const x = (-ARM_X - 0.003) * l.wide + 0.002, y = 0.876, c = l.weaponColor, t = l.trim, S = EDGE;
  const at = (z: number, up = 0, side = 0): V3 => [x + side, y + up, z];
  const hilt = (guard: 'plate' | 'bar' = 'plate') => {
    // A grip with four rings for the fingers, a round end, and a guard.
    b.add(tube('grip', () => ({ knots: [{ p: [0, 0, -0.065], side: 0.0155, front: 0.0165 }, { p: [0, 0, 0.01], side: 0.0165, front: 0.019 }, { p: [0, 0, 0.085], side: 0.0155, front: 0.0165 }], rings: 24, seg: 10, front: [0, 1, 0], bump: (u) => 0.0032 * Math.abs(Math.sin(u * Math.PI * 4)) })), 0xd8c49a, at(0), NO, 1, { rough: 0.45, kind: K.leather });
    b.add(ball(12, 9), t, at(-0.088), NO, [0.029, 0.032, 0.027], GOLD); b.add(ball(7, 5), t, at(-0.118), NO, 0.0085, { ...GOLD, fine: true });
    if (guard === 'plate') { b.add(ball(14, 9), t, at(0.098), NO, [0.034, 0.052, 0.021], GOLD); b.add(disc(16), shade(t, 0.8), at(0.112), [Math.PI / 2, 0, 0], [0.027, 0.012, 0.046], GOLD); }
    else { b.add(tube('bar', () => ({ knots: [{ p: [0, -0.092, 0.012], side: 0.0095, front: 0.0085 }, { p: [0, -0.05, 0.002], side: 0.0115, front: 0.0105 }, { p: [0, 0, 0], side: 0.017, front: 0.016 }, { p: [0, 0.05, 0.002], side: 0.0115, front: 0.0105 }, { p: [0, 0.092, 0.012], side: 0.0095, front: 0.0085 }], rings: 14, seg: 9, caps: [true, true] })), t, at(0.1), NO, 1, GOLD); for (const s of [1, -1]) b.add(ball(8, 6), t, at(0.112, 0.096 * s), NO, 0.014, GOLD); }
  };
  const fuller = (len: number, color: number) => { b.add(cube(), color, at(0.13 + len / 2), NO, [0.0145, 0.011, len], { ...S, rough: 0.45, fine: true }); };
  switch (l.weapon) {
    case 'gladius': hilt(); b.add(edge('gladius', [[0, 0.03], [0.08, 0.034], [0.26, 0.026], [0.42, 0.034], [0.49, 0.03], [0.6, 0.001]], 0.0085), c, at(0.115), NO, 1, S); break;
    case 'spatha': hilt('bar'); b.add(edge('spatha', [[0, 0.031], [0.2, 0.03], [0.5, 0.0275], [0.76, 0.025], [0.84, 0.017], [0.9, 0.001]], 0.0085), c, at(0.105), NO, 1, S); fuller(0.56, shade(c, 0.7)); break;
    case 'flame':
      hilt('bar'); b.add(edge('flame', [[0, 0.03], [0.1, 0.042], [0.2, 0.03], [0.3, 0.044], [0.4, 0.03], [0.5, 0.042], [0.6, 0.028], [0.7, 0.034], [0.86, 0.001]], 0.009), 0xff7a1c, at(0.105), NO, 1, { metal: 0.2, rough: 0.35, glow: 1.3 });
      for (let i = 0; i < 9; i++) b.add(tube('blaze', () => ({ knots: [{ p: [0, 0, 0], side: 0.008, front: 0.02 }, { p: [0, 0.035, 0.03], side: 0.0085, front: 0.022 }, { p: [0, 0.055, 0.08], side: 0.005, front: 0.013 }, { p: [0, 0.092, 0.13], side: 0.001, front: 0.001 }], rings: 6, seg: 6, front: [0, 0, 1] })), i % 3 === 1 ? 0xffd84a : i % 3 ? 0xff4a10 : 0xff9a20, at(0.14 + i * 0.075, i % 2 ? 0.014 : -0.014), [0, 0, i % 2 ? 0 : Math.PI], [1, 0.85 - (i % 3) * 0.12, 1], { glow: 1.9 }); break;
    case 'ice':
      hilt('bar'); b.add(edge('ice', [[0, 0.03], [0.12, 0.05], [0.2, 0.034], [0.4, 0.046], [0.48, 0.034], [0.66, 0.038], [0.9, 0.001]], 0.012), 0x8fdcff, at(0.105), NO, 1, { metal: 0.05, rough: 0.06, glow: 0.45 });
      for (let i = 0; i < 9; i++) b.add(crisp(gem()), i % 2 ? 0xe4faff : 0xa8e6ff, at(0.18 + i * 0.066, (i % 2 ? 0.026 : -0.028), ((i % 3) - 1) * 0.008), [(i % 2 ? 0.85 : -0.85), 0, 0], [0.0095, 0.05 - (i % 3) * 0.009, 0.0135], { rough: 0.04, glow: 0.5 }); break;
    case 'lightning': hilt('bar'); b.add(plate('bolt', [[0, -0.03], [0.3, -0.05], [0.28, -0.005], [0.58, -0.035], [0.55, 0.005], [0.92, 0], [0.5, 0.05], [0.53, 0.012], [0.22, 0.05], [0.25, 0.008], [0, 0.035]], 0.012, 0.006), 0xffe45c, at(0.11), [0, -Math.PI / 2, 0], 1, { metal: 0.3, rough: 0.2, glow: 1.5 }); b.add(plate('boltcore', [[0.03, -0.012], [0.29, -0.028], [0.29, 0.004], [0.57, -0.014], [0.84, 0.0], [0.5, 0.03], [0.52, 0.0], [0.24, 0.028], [0.25, -0.004], [0.03, 0.016]], 0.026, 0.002), 0xffffff, at(0.11), [0, -Math.PI / 2, 0], 1, { glow: 2.4, fine: true }); break;
    case 'axe': case 'bigaxe': {
      const big = l.weapon === 'bigaxe', k = big ? 1.5 : 1, z = 0.6 * k;
      b.add(shaft(`axe${big}`, 0.88 * k, 0.0175 * (big ? 1.25 : 1)), 0x6b4426, at(-0.2 * k), NO, 1, WOOD);
      b.add(axe(), c, at(z), NO, k * 1.05, S); if (big) b.add(axe(), c, at(z), [0, 0, Math.PI], k * 1.05, S); else b.add(cube(), c, at(z, -0.03), NO, [0.03, 0.05, 0.05], S);
      b.add(rod(1, 10), shade(c, 0.7), at(z), [Math.PI / 2, 0, 0], [0.026 * k, 0.09 * k, 0.029 * k], STEEL); for (const s of [1, -1]) b.add(loop(0.25), t, at(z + 0.045 * s * k), NO, 0.024 * k, GOLD); b.add(ball(9, 7), t, at(0.7 * k), NO, 0.022 * k, GOLD);
      for (let i = 0; i < 5; i++) b.add(loop(0.16), shade(BROWN, 0.8), at(-0.07 + i * 0.035), [0.15, 0, 0], 0.0215 * (big ? 1.2 : 1), { ...LEATHER, fine: true }); break;
    }
    case 'spear':
      b.add(shaft('spear', 2.12, 0.0165), HAFT, at(-0.75), NO, 1, WOOD); b.add(edge('spear', [[0, 0.011], [0.04, 0.014], [0.1, 0.042], [0.17, 0.034], [0.36, 0.001]], 0.0095), c, at(1.42), NO, 1, S);
      b.add(rod(0.7, 10), shade(c, 0.85), at(1.38), [Math.PI / 2, 0, 0], [0.021, 0.13, 0.021], STEEL); for (const z of [1.32, 1.35]) b.add(loop(0.3), t, at(z), NO, 0.0205, GOLD); b.add(cone(8), shade(c, 0.8), at(-0.8), [-Math.PI / 2, 0, 0], [0.017, 0.12, 0.017], STEEL);
      for (let i = 0; i < 4; i++) b.add(sheet('ribbon', 3, 5, (u, v) => [u * 0.012, -v * 0.13, 0.02 * Math.sin(v * 4)]), l.tunic, at(1.3, -0.012), [0, (i / 4) * Math.PI * 2, 0.25], 1, { ...CLOTH, fine: true }); break;
    case 'trident':
      b.add(shaft('trident', 1.85, 0.0175), HAFT, at(-0.6), NO, 1, WOOD); b.add(rod(0.8, 10), t, at(1.2), [Math.PI / 2, 0, 0], [0.026, 0.12, 0.026], GOLD);
      for (const s of [1, -1]) b.add(tube('prong', () => ({ knots: [{ p: [0, 0, 0], side: 0.012, front: 0.014 }, { p: [0, 0.075, 0.015], side: 0.011, front: 0.013 }, { p: [0, 0.115, 0.075], side: 0.0095, front: 0.011 }, { p: [0, 0.112, 0.2], side: 0.009, front: 0.0105 }, { p: [0, 0.108, 0.3], side: 0.008, front: 0.0095 }], rings: 14, seg: 7, front: [0, 0, 1] })), c, at(1.25), [0, 0, s > 0 ? 0 : Math.PI], 1, S);
      for (const s of [-1, 0, 1]) { if (!s) b.add(rod(0.8, 8), c, at(1.4), [Math.PI / 2, 0, 0], [0.011, 0.34, 0.011], S); b.add(crisp(cone(4)), c, at(s ? 1.6 : 1.64, s * 0.11), [Math.PI / 2, 0, 0], [0.007, 0.13, 0.026], S); } break;
    case 'club':
      b.add(tube('club', () => ({ knots: [{ p: [0, 0, -0.1], side: 0.021, front: 0.021 }, { p: [0, 0, 0.1], side: 0.022, front: 0.022 }, { p: [0, 0, 0.35], side: 0.045, front: 0.045 }, { p: [0, 0, 0.58], side: 0.074, front: 0.074 }, { p: [0, 0, 0.7], side: 0.06, front: 0.06 }], rings: 18, seg: 12, front: [0, 1, 0], caps: [true, true], bump: (u, a) => 0.006 * Math.sin(a * 3 + u * 9) * u + 0.004 * Math.sin(a * 7 - u * 20) * u })), c, at(0), NO, 1, WOOD);
      for (let i = 0; i < 14; i++) { const a = i * 2.4, z = 0.42 + (i % 5) * 0.058; b.add(cone(6), 0xb8bec6, [x + Math.sin(a) * 0.078, y + Math.cos(a) * 0.078, z], [Math.cos(a) > 0 ? 0 : Math.PI, 0, -Math.sin(a) * 1.4], [0.0125, 0.05, 0.0125], STEEL); }
      for (const z of [0.36, 0.7]) b.add(ring(0.12), 0x7a8088, at(z), NO, z > 0.5 ? 0.06 : 0.05, STEEL); break;
    case 'hammer':
      b.add(shaft('hammer', 1.08, 0.021), 0x6b4426, at(-0.18), NO, 1, WOOD);
      b.add(tube('hammerhead', () => ({ knots: [{ p: [0, -0.2, 0], side: 0.088, front: 0.092 }, { p: [0, -0.15, 0], side: 0.088, front: 0.092 }, { p: [0, -0.1, 0], side: 0.07, front: 0.074 }, { p: [0, 0, 0], side: 0.066, front: 0.07 }, { p: [0, 0.1, 0], side: 0.07, front: 0.074 }, { p: [0, 0.15, 0], side: 0.088, front: 0.092 }, { p: [0, 0.2, 0], side: 0.088, front: 0.092 }], rings: 18, seg: 8, caps: [true, true] })), c, at(0.85), NO, 1, S);
      for (const s of [1, -1]) { b.add(ring(0.1), t, at(0.85, 0.108 * s), [Math.PI / 2, 0, 0], [0.074, 0.078, 0.12], { ...GOLD, glow: 0.1 }); b.add(crisp(gem()), t, [x + 0.07 * s, y, 0.85], NO, [0.012, 0.045, 0.045], { ...GOLD, glow: 0.4 }); } b.add(ball(10, 8), t, at(0.92), NO, 0.026, GOLD); for (let i = 0; i < 6; i++) b.add(loop(0.16), shade(BROWN, 0.8), at(-0.09 + i * 0.036), [0.15, 0, 0], 0.024, { ...LEATHER, fine: true }); break;
    case 'khopesh': {
      hilt('bar'); // The blade of Egypt: first straight, and then round like the moon.
      const line: V3[] = [[0, 0, 0], [0, 0.004, 0.1], [0, 0.0, 0.2], [0, -0.05, 0.27], [0, -0.1, 0.36], [0, -0.1, 0.47], [0, -0.055, 0.57], [0, 0.02, 0.63]];
      b.add(once('khopesh', () => crisp(tube('khopesh', () => ({ knots: line.map((p, i) => ({ p: [0, -p[1], p[2]] as V3, side: i > 6 ? 0.002 : 0.0085, front: [0.016, 0.015, 0.016, 0.024, 0.031, 0.031, 0.024, 0.003][i]! })), rings: 24, seg: 4, front: [0, 1, 0], caps: [true, false] })))), c, at(0.105), NO, [1.1, 1.1, 1.1], S); break;
    }
    case 'scimitar': {
      hilt('bar'); const line: [number, number, number][] = [[0, 0, 0.024], [0, 0.15, 0.024], [-0.012, 0.32, 0.027], [-0.012, 0.5, 0.034], [0.012, 0.66, 0.036], [0.065, 0.8, 0.024], [0.13, 0.92, 0.001]];
      b.add(once('scimitar', () => crisp(tube('scimitar', () => ({ knots: line.map(([u, z, q]) => ({ p: [0, u, z] as V3, side: q < 0.01 ? 0.001 : 0.0075, front: q, back: q })), rings: 20, seg: 4, front: [0, 1, 0], caps: [true, false] })))), c, at(0.105), NO, 1, S); break;
    }
    case 'staff':
      b.add(shaft('staff', 1.95, 0.019), 0x3d2a50, at(-0.66), NO, 1, WOOD); b.add(ball(18, 14), c, at(1.36), NO, 0.082, { glow: 1.7, rough: 0.1 }); for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2; b.add(tube('claw', () => ({ knots: [{ p: [0, 0.012, 0], side: 0.012, front: 0.012 }, { p: [0, 0.08, 0.035], side: 0.011, front: 0.012 }, { p: [0, 0.105, 0.11], side: 0.0085, front: 0.009 }, { p: [0, 0.06, 0.19], side: 0.002, front: 0.002 }], rings: 12, seg: 7, front: [0, 0, 1] })), t, at(1.25), [0, 0, a], 1, GOLD); }
      for (const z of [1.18, 1.22, 1.26]) b.add(loop(0.22), t, at(z), NO, 0.024, GOLD); for (let i = 0; i < 3; i++) b.add(loop(0.14), t, at(0.25 + i * 0.32), NO, 0.022, { ...GOLD, fine: true }); break;
    default: break;
  }
  if (l.weapon === 'bow') bow(b, l);
}
/** The left hand holds the bow, and the arrows are on the back. */
function bow(b: Builder, l: Look): void {
  const x = ARM_X * l.wide, y = 0.9, f = { bone: B.shield };
  b.add(tube('bow', () => ({ knots: [{ p: [0, -0.56, -0.035], side: 0.005, front: 0.006 }, { p: [0, -0.53, 0.0], side: 0.009, front: 0.008 }, { p: [0, -0.36, 0.055], side: 0.014, front: 0.0105 }, { p: [0, -0.16, 0.05], side: 0.015, front: 0.0125 }, { p: [0, 0, 0.015], side: 0.0145, front: 0.016 }, { p: [0, 0.16, 0.05], side: 0.015, front: 0.0125 }, { p: [0, 0.36, 0.055], side: 0.014, front: 0.0105 }, { p: [0, 0.53, 0.0], side: 0.009, front: 0.008 }, { p: [0, 0.56, -0.035], side: 0.005, front: 0.006 }], rings: 34, seg: 8, caps: [true, true] })), 0x7a4a26, [x, y, 0.02], NO, 1, { ...WOOD, ...f });
  for (const s of [1, -1]) { b.add(ball(8, 6), 0xe9dcc0, [x, y + 0.548 * s, -0.01], NO, [0.01, 0.022, 0.012], { rough: 0.4, ...f }); b.add(loop(0.25), l.trim, [x, y + 0.2 * s, 0.077], [Math.PI / 2, 0, 0], 0.0155, { ...GOLD, ...f, fine: true }); }
  b.add(rod(1, 5), 0xefe6d0, [x, y, -0.017], NO, [0.0028, 1.1, 0.0028], f);
  const from = b.parts.length;
  b.add(tube('quiver', () => ({ knots: [{ p: [0, -0.25, 0], side: 0.036, front: 0.034 }, { p: [0, -0.18, 0], side: 0.046, front: 0.044 }, { p: [0, 0.1, 0], side: 0.056, front: 0.052 }, { p: [0, 0.22, 0], side: 0.062, front: 0.058 }], rings: 8, seg: 14, caps: [true, true] })), 0x7a4a26, NO, NO, 1, LEATHER);
  for (const q of [-0.19, 0.0, 0.205]) b.add(ring(0.12), l.trim, [0, q, 0], [Math.PI / 2, 0, 0], q > 0.1 ? 0.062 : q < -0.1 ? 0.046 : 0.054, GOLD);
  for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.012 + (i % 3) * 0.014, X = Math.sin(a) * r, Z = Math.cos(a) * r, top = 0.36 + (i % 4) * 0.018; b.add(rod(1, 5), 0xc8a878, [X, 0.26, Z], NO, [0.0042, 0.25, 0.0042]); for (let j = 0; j < 3; j++) b.add(sheet('fletch', 2, 3, (u, v) => [0.004 + (u * 0.5 + 0.5) * 0.017 * Math.sin((v * 0.85 + 0.15) * Math.PI) ** 0.5, 0.055 - v * 0.09, 0]), [0xf4f0e8, l.trim, 0xf4f0e8][j]!, [X, top - 0.03, Z], [0, a + j * 2.09, 0], 1, { rough: 0.9, kind: K.hair }); }
  b.move(from, new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0.12, 0, 0.42)).setPosition(-0.075 * l.wide, 1.32, -0.215 * l.wide));
  for (const p of b.parts.slice(from)) p.bone = B.torso;
}

// ---------------------------------------------------------------- shields
/** A round board. The line goes from the edge to the middle: how far from the middle, and how high. */
const dish = (key: string, line: readonly (readonly [number, number])[]) => once(`dish${key}`, () => {
  const seg = steps(40, 18), pos: number[] = [], uv: number[] = [], idx: number[] = [], w = seg + 1, r0 = line[0]![0];
  for (const [r, z] of line) for (let j = 0; j <= seg; j++) { const a = (j / seg) * Math.PI * 2, X = Math.cos(a) * r, Y = Math.sin(a) * r; pos.push(X, Y, z); uv.push(0.5 + (X / r0) * 0.49, 0.5 + (Y / r0) * 0.49); }
  for (let i = 0; i < line.length - 1; i++) for (let j = 0; j < seg; j++) { const p = i * w + j; idx.push(p, p + 1, p + w, p + 1, p + w + 1, p + w); }
  return solid(pos, idx, seg, line.length - 1, undefined, uv);
});
const BEND = (u: number, r = 0.46): V3 => [Math.sin(u * 0.76) * r, 0, (Math.cos(u * 0.76) - 1) * 0.46 + (r - 0.46)];
const board = (h: number, back: boolean) => sheet(`board${h}${back}`, 14, 14, (u, v) => { const q = 0.985 * Math.sin((0.5 - v) * Math.PI), p = BEND((back ? -u : u) * 0.985 * (1 - Math.abs(q) ** 12.5) ** 0.08, back ? 0.445 : 0.46); return [p[0], (q * h) / 2, p[2]]; }, undefined, true);
/** The edge of a tall shield. */
const frame = (h: number) => tube(`frame${h}`, () => { const n = 40, pts: V3[] = []; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), e = 0.16, u = Math.sign(c) * Math.abs(c) ** e, v = Math.sign(s) * Math.abs(s) ** e, p = BEND(u, 0.455); pts.push([p[0], (v * h) / 2, p[2]]); } return { knots: pts.map((p) => ({ p, side: 0.0115, front: 0.0125 })), rings: 80, seg: 6, front: [0, 0, 1] }; });

export function shield(b: Builder, l: Look): void {
  if (l.shield === 'none' || l.weapon === 'bow') return;
  b.bone = B.shield;
  const x = 0.3 * l.wide + 0.03, y = 1.0, z = 0.2, c = l.shieldColor, g = l.trim, at = (X = 0, Y = 0, Z = 0): V3 => [x + X, y + Y, z + Z], turned: V3 = [Math.PI / 2, 0, 0];
  /** The back of a shield: a band for the arm and a grip for the hand. The player sees it from behind. */
  const holds = (r: number, deep = 0) => { b.add(ring(0.12, Math.PI), BROWN, at(0.03, 0.03, -0.012 + deep), [-Math.PI / 2, 0, 0.3], [0.075, 0.075, 0.24], LEATHER); b.add(ring(0.1, Math.PI), shade(BROWN, 0.7), at(-r * 0.55, -0.05, -0.012 + deep), [-Math.PI / 2, 0, 0.3], [0.06, 0.06, 0.12], LEATHER); };
  const round = (r: number, sign: readonly number[], flat = 0.0) => {
    b.add(signed(dish(`f${r}`, [[r * 0.985, 0.0], [r * 0.93, 0.006], [r * 0.88, 0.014 + flat], [r * 0.78, 0.036], [r * 0.6, 0.062], [r * 0.4, 0.078], [r * 0.2, 0.086], [0.0001, 0.088]]), sign), c, at(), NO, 1, BOARD);
    b.add(dish(`b${r}`, [[r * 0.985, 0.0], [r * 0.8, -0.022], [r * 0.5, -0.046], [r * 0.25, -0.054], [0.0001, -0.056]]), 0x6b4426, at(), NO, [1, 1, -1], WOOD);
    b.add(ring(0.045), g, at(), NO, [r, r, 1.0 * r], GOLD); for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; b.add(stud(), g, at(Math.cos(a) * r * 0.945, Math.sin(a) * r * 0.945, 0.004), turned, [0.0095, 0.008, 0.0095], { ...GOLD, fine: true }); }
    holds(r, 0.04);
  };
  const boss = (r: number, h: number, color = g, f = GOLD) => { b.add(dish('boss', [[1, 0], [0.98, 0.08], [0.72, 0.12], [0.68, 0.22], [0.6, 0.55], [0.4, 0.86], [0.2, 0.98], [0.0001, 1]]), color, at(0, 0, h), NO, [r, r, r * 0.72], f); for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; b.add(stud(), shade(color, 0.85), at(Math.cos(a) * r * 0.84, Math.sin(a) * r * 0.84, h + r * 0.08), turned, 0.0075, { ...f, fine: true }); } };
  const own = l.sign ? SIGN[l.sign] : null;
  switch (l.shield) {
    case 'scutum': case 'tower': {
      const h = l.shield === 'tower' ? 1.25 : 1.04;
      if (own && l.sign !== 'legion') { b.add(board(h, false), c, at(0, 0, 0.11), NO, 1, { rough: 0.55, kind: K.leather }); b.add(signed(sheet('towersign', 12, 12, (u, v) => { const p = BEND(u * 0.66, 0.4625); return [p[0], (0.5 - v) * 0.46, p[2]]; }, undefined, true), own), c, at(0, h * 0.0, 0.11), NO, 1, BOARD); for (const s of [1, -1]) b.add(sheet('towerband', 14, 1, (u, v) => { const p = BEND(u, 0.4628); return [p[0], (0.5 - v) * 0.03, p[2]]; }, undefined, true), g, at(0, s * h * 0.34, 0.11), NO, 1, GOLD); }
      else { const front = board(h, false).clone(), p = front.attributes.position!, uv = front.attributes.uv!; for (let i = 0; i < uv.count; i++) uv.setXY(i, 0.5 + Math.asin(p.getX(i) / 0.46) / 1.52, 0.5 + p.getY(i) / h); b.add(signed(front, SIGN.legion), c, at(0, 0, 0.11), NO, 1, BOARD); }
      b.add(board(h, true), 0x6b4426, at(0, 0, 0.11), NO, 1, WOOD); for (const v of [-0.3, 0, 0.3]) b.add(sheet('brace', 14, 1, (u, q) => { const p = BEND(-u, 0.438); return [p[0], (0.5 - q) * 0.05, p[2]]; }, undefined, true), 0x4a2c18, at(0, v * h, 0.11), NO, 1, WOOD);
      b.add(frame(h), g, at(0, 0, 0.11), NO, 1, GOLD); boss(0.098, 0.108); holds(0.2, 0.09); break;
    }
    case 'round': round(0.36, own ?? SIGN.eagle); boss(0.085, 0.076); break;
    case 'wood': {
      const r = 0.38, n = 7;
      for (let i = 0; i < n; i++) { const x0 = -r + (i / n) * 2 * r, x1 = x0 + (2 * r) / n, side = (back: boolean) => sheet(`plank${i}${back}`, 4, 3, (u, v) => { const X = back ? x1 - ((u + 1) / 2) * (x1 - x0) : x0 + ((u + 1) / 2) * (x1 - x0 - 0.0035), e = Math.sqrt(Math.max(0, r * r - X * X)); return [X, e * (1 - 2 * v), back ? -0.012 : 0.006 + 0.004 * (1 - u * u) + ((i * 5) % 3) * 0.0015]; }, undefined, true);
        const front = side(false).clone(), p = front.attributes.position!, uv = front.attributes.uv!; for (let j = 0; j < uv.count; j++) uv.setXY(j, 0.5 + (p.getX(j) / r) * 0.49, 0.5 + (p.getY(j) / r) * 0.49);
        b.add(own ? signed(front, own) : front, shade(c, i % 2 ? 0.82 : 1.08), at(), NO, 1, own ? BOARD : WOOD); b.add(side(true), 0x7a5230, at(), NO, 1, WOOD); }
      b.add(disc(28), 0x24160c, at(0, 0, -0.005), turned, [r * 0.97, 0.008, r * 0.97], WOOD);
      b.add(ring(0.04), 0x5a3a20, at(), NO, [r, r, r * 1.1], LEATHER); for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; b.add(stud(), 0x9aa0a8, at(Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95, 0.012), turned, 0.0105, { ...STEEL, fine: true }); }
      b.add(cube(), 0x4a2c18, at(0, 0, -0.022), NO, [r * 1.8, 0.04, 0.02], WOOD); boss(0.1, 0.01, 0x8d949c, STEEL); holds(r * 0.4); break;
    }
    case 'hoplon': round(0.43, own ?? SIGN.lambda, 0.0); break;
    case 'spiked':
      round(0.38, own ?? SIGN.claws); boss(0.1, 0.074, 0x8d949c, STEEL); b.add(crisp(cone(6)), 0xdfe6ec, at(0, 0, 0.245), turned, [0.036, 0.24, 0.036], STEEL);
      for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; b.add(crisp(cone(5)), 0xcfd6dc, at(Math.sin(a) * 0.42, Math.cos(a) * 0.42, 0.004), [0, 0, -a], [0.021, 0.1, 0.021], STEEL); b.add(ball(7, 5), 0x8d949c, at(Math.sin(a) * 0.378, Math.cos(a) * 0.378, 0.008), NO, 0.025, STEEL); } break;
    case 'lion': {
      round(0.43, SIGN.legion.map((v, i) => (i < 2 ? 0.49 : v * 0) + 0) as never); const dark = shade(g, 0.72);
      // The face of a lion in bronze.
      for (let row = 0; row < 2; row++) for (let i = 0; i < 18; i++) { const a = ((i + row / 2) / 18) * Math.PI * 2; b.add(tube('manelock', () => ({ knots: [{ p: [0, 0, 0], side: 0.022, front: 0.02 }, { p: [0.004, 0.05, 0.006], side: 0.023, front: 0.018 }, { p: [-0.004, 0.1, 0], side: 0.014, front: 0.011 }, { p: [0.008, 0.14, -0.008], side: 0.001, front: 0.001 }], rings: 7, seg: 6 })), (i + row) % 2 ? dark : g, at(Math.sin(a) * (0.095 + row * 0.05), Math.cos(a) * (0.095 + row * 0.05), 0.105 - row * 0.022), [0.12, 0, -a], [1.1, 0.8, 1], GOLD); }
      b.add(ball(16, 12), g, at(0, 0.012, 0.105), NO, [0.108, 0.115, 0.07], GOLD); b.add(ball(12, 9), g, at(0, -0.04, 0.165), NO, [0.05, 0.036, 0.034], GOLD); b.add(tube('lionnose', () => ({ knots: [{ p: [0, -0.025, 0.2], side: 0.021, front: 0.01 }, { p: [0, 0.012, 0.182], side: 0.0165, front: 0.014 }, { p: [0, 0.055, 0.166], side: 0.024, front: 0.012 }, { p: [0, 0.09, 0.145], side: 0.03, front: 0.01 }], rings: 10, seg: 9 })), shade(g, 1.05), at(), NO, 1, GOLD); b.add(ball(8, 6), 0x4a2a12, at(0, -0.02, 0.204), NO, [0.018, 0.012, 0.012], { rough: 0.3 });
      for (const s of [1, -1]) { b.add(ball(9, 7), g, at(0.03 * s, -0.05, 0.178), NO, [0.03, 0.024, 0.024], GOLD); b.add(ball(8, 6), 0xff6a1c, at(0.043 * s, 0.032, 0.166), NO, [0.0145, 0.0115, 0.009], { glow: 1.3 }); b.add(ball(8, 6), g, at(0.045 * s, 0.05, 0.163), [0, 0, 0.35 * s], [0.026, 0.0095, 0.014], GOLD); b.add(ball(9, 7), g, at(0.085 * s, 0.1, 0.105), NO, [0.03, 0.032, 0.02], GOLD); }
      b.add(ring(0.12), shade(g, 1.15), at(0, -0.095, 0.17), [0.15, 0, 0], 0.05, GOLD); break;
    }
    case 'sun':
      round(0.43, own ?? SIGN.rose); for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, long = i % 2 ? 0.2 : 0.13; b.add(crisp(cone(4)), 0xffd45a, at(Math.sin(a) * (0.1 + long / 2), Math.cos(a) * (0.1 + long / 2), 0.085 - long * 0.08), [0.16 * Math.cos(a), 0.16 * Math.sin(a) * -1, -a], [0.026, long, 0.012], { ...GOLD, glow: 0.4 }); }
      b.add(half(), 0xffe89a, at(0, 0, 0.082), turned, [0.105, 0.055, 0.105], { ...GOLD, glow: 0.55 }); b.add(ring(0.09), 0xffd45a, at(0, 0, 0.086), NO, 0.106, GOLD); break;
    default: break;
  }
  void hill;
}
