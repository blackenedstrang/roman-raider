import * as THREE from 'three';
import { atY, away, ball, between, type Builder, cut, fuse, hill, K, type Knot, once, placed, rod, soft, solidTube, tube, type Finish, type Skin, type Tube, type V3 } from './build';
import { beardShape, browShape, earShape, EYE, eyeShape, type Face, FINGERS, fingerShape, footShape, hairShape, headShape, lidShape, palmShape, soleShape } from './sculpt';
import type { Look } from './look';

/** Bones of a person. The body looks to +z, and the right hand is at -x. */
export const B = { hips: 0, torso: 1, head: 2, armL: 3, foreL: 4, armR: 5, foreR: 6, legL: 7, shinL: 8, legR: 9, shinR: 10, cape: 11, cape2: 12, weapon: 13, shield: 14, footL: 15, footR: 16 } as const;
export const MAN_BONES: { p: number; at: [number, number, number] }[] = [
  { p: -1, at: [0, 0.95, 0] }, { p: 0, at: [0, 1.0, 0] }, { p: 1, at: [0, 1.56, 0] },
  { p: 1, at: [0.272, 1.44, 0] }, { p: 3, at: [0.274, 1.16, 0] }, { p: 1, at: [-0.272, 1.44, 0] }, { p: 5, at: [-0.274, 1.16, 0] },
  { p: 0, at: [0.12, 0.92, 0] }, { p: 7, at: [0.12, 0.5, 0] }, { p: 0, at: [-0.12, 0.92, 0] }, { p: 9, at: [-0.12, 0.5, 0] },
  { p: 1, at: [0, 1.5, -0.17] }, { p: 11, at: [0, 1.0, -0.22] }, { p: 6, at: [-0.274, 0.88, 0.04] }, { p: 4, at: [0.3, 1.0, 0.06] },
  { p: 8, at: [0.12, 0.09, -0.01] }, { p: 10, at: [-0.12, 0.09, -0.01] },
];

export const STEEL: Finish = { metal: 0.88, rough: 0.36, kind: K.metal }, GOLD: Finish = { metal: 0.95, rough: 0.3, kind: K.metal }, CLOTH: Finish = { rough: 0.95, kind: K.cloth }, LEATHER: Finish = { rough: 0.62, kind: K.leather };
export const SKIN: Finish = { rough: 0.58, kind: K.skin }, HAIR: Finish = { rough: 0.72, kind: K.hair }, FUR: Finish = { rough: 0.95, kind: K.hair }, WOOD: Finish = { rough: 0.75, kind: K.wood }, MAIL: Finish = { metal: 0.75, rough: 0.42, kind: K.mail };
export const BROWN = 0x5b3620;
export const shade = (c: number, f: number): number => { const q = new THREE.Color(c).multiplyScalar(f); return q.setRGB(Math.min(1, q.r), Math.min(1, q.g), Math.min(1, q.b)).getHex(); };

// ---------------------------------------------------------------- the shapes of the body, for a person of normal width
const k = (y: number, side: number, front: number, back = front, z = 0, x = 0, box = 0): Knot => ({ p: [x, y, z], side, front, back, box });
export const TRUNK: Knot[] = [k(0.84, 0.15, 0.105, 0.128), k(0.92, 0.166, 0.112, 0.13), k(1.0, 0.16, 0.112, 0.11), k(1.08, 0.151, 0.108, 0.098), k(1.17, 0.166, 0.116, 0.106), k(1.26, 0.194, 0.126, 0.118, 0, 0, 0.12), k(1.35, 0.222, 0.126, 0.125, 0, 0, 0.5), k(1.415, 0.254, 0.108, 0.116, 0, 0, 0.72), k(1.46, 0.246, 0.082, 0.096, 0, 0, 0.72), k(1.5, 0.166, 0.07, 0.088, 0, 0, 0.25), k(1.56, 0.07, 0.06, 0.072)];
export const LEG: Knot[] = [k(0.07, 0.034, 0.038, 0.046, -0.012), k(0.12, 0.034, 0.037, 0.042, -0.01), k(0.2, 0.041, 0.041, 0.05, -0.006), k(0.29, 0.053, 0.045, 0.071), k(0.37, 0.056, 0.047, 0.074), k(0.44, 0.05, 0.05, 0.058), k(0.5, 0.053, 0.058, 0.052), k(0.56, 0.058, 0.063, 0.056), k(0.66, 0.072, 0.078, 0.072), k(0.78, 0.08, 0.087, 0.086), k(0.88, 0.075, 0.084, 0.092, 0, -0.012), k(0.96, 0.05, 0.07, 0.08, 0, -0.03)];
export const ARM: Knot[] = [k(0.925, 0.0255, 0.033), k(0.97, 0.028, 0.034), k(1.04, 0.037, 0.042, 0.04), k(1.1, 0.043, 0.047, 0.043), k(1.155, 0.041, 0.043, 0.044), k(1.21, 0.043, 0.047, 0.047), k(1.285, 0.049, 0.057, 0.055), k(1.36, 0.053, 0.06, 0.06), k(1.405, 0.061, 0.068, 0.068), k(1.442, 0.056, 0.063, 0.064, 0, -0.012), k(1.471, 0.04, 0.046, 0.047, 0, -0.034), k(1.486, 0.006, 0.006, 0.006, 0, -0.055)];
/** How thick the arms and legs of a wide person are. */
export const limb = (w: number): number => 0.25 + 0.75 * w;
/** The bones of a wide person: the shoulders are farther apart. */
export const manBones = (w: number): typeof MAN_BONES => MAN_BONES.map((b, i) => (i === B.armL || i === B.armR || i === B.foreL || i === B.foreR || i === B.weapon || i === B.shield ? { p: b.p, at: [b.at[0] * w, b.at[1], b.at[2]] } : b));
/** The distance from the middle to an arm and to a leg. */
export const ARM_X = 0.272, LEG_X = 0.12;

/** A muscle: a hill between two heights. */
const between2 = (y: number, lo: number, hi: number, e: number): number => soft(y, lo - e, lo + e) * (1 - soft(y, hi - e, hi + e));
export const muscles = (y: number, a: number, power = 1): number => {
  const s = Math.abs(away(a, 0)), b = Math.abs(away(a, Math.PI));
  const chest = 0.026 * hill(s - 0.56, 0.42) * soft(y, 1.265, 1.315) * (1 - soft(y, 1.37, 1.475)), mid = -0.0075 * hill(s, 0.12) * between2(y, 1.06, 1.42, 0.03);
  const rows = Math.abs(Math.sin(((y - 1.045) / 0.072) * Math.PI)) ** 0.6, abs = 0.0085 * rows * hill(s - 0.27, 0.2) * between2(y, 1.045, 1.262, 0.012), side = 0.006 * hill(s - 1.0, 0.3) * between2(y, 1.03, 1.12, 0.03) + 0.004 * hill(s - 1.15, 0.35) * Math.sin(y * 105) * between2(y, 1.16, 1.27, 0.03);
  const spine = -0.013 * hill(b, 0.17) * between2(y, 0.98, 1.42, 0.05), wings = 0.013 * hill(b - 0.62, 0.36) * between2(y, 1.27, 1.42, 0.04), small = 0.008 * hill(b - 0.3, 0.2) * between2(y, 1.0, 1.16, 0.05), lat = 0.012 * hill(b - 1.15, 0.4) * between2(y, 1.2, 1.36, 0.06);
  return power * (chest + mid + abs + side + spine + wings + small + lat);
};
/** Shadows between the muscles. They make the shape clear also in flat light. */
const carved = (y: number, a: number): V3 => {
  const s = Math.abs(away(a, 0)), b = Math.abs(away(a, Math.PI)), rows = Math.abs(Math.sin(((y - 1.045) / 0.072) * Math.PI)) ** 0.6;
  const d = 0.34 * hill(y - 1.284 - 0.02 * hill(s, 0.3), 0.014) * hill(s - 0.55, 0.42) + 0.24 * hill(s, 0.085) * between2(y, 1.05, 1.42, 0.03) + 0.2 * (1 - rows) * hill(s - 0.27, 0.22) * between2(y, 1.05, 1.27, 0.01) + 0.2 * hill(s - 0.62, 0.09) * between2(y, 1.05, 1.25, 0.03) + 0.26 * hill(b, 0.1) * between2(y, 1.0, 1.42, 0.04) + 0.16 * hill(b - 0.62, 0.3) * hill(y - 1.27, 0.018);
  return [1 - d, 1 - d * 1.35, 1 - d * 1.35];
};
const wrinkle = (y: number, a: number): number => 0.004 * Math.sin(a * 5 + y * 46) * (1 - soft(y, 1.12, 1.3)) + 0.0025 * Math.sin(a * 9 - y * 25 + 1);
export const trunkTube = (bare: boolean, power = 1): Tube => ({ knots: TRUNK, rings: 46, seg: 48, tint: bare ? (t, a) => carved(between(TRUNK, t).p[1], a) : undefined, bump: (t, a) => { const y = between(TRUNK, t).p[1]; return bare ? muscles(y, a, power) : wrinkle(y, a) + muscles(y, a, 0.25); } });
const legBump = (y: number, a: number): number => {
  const s = Math.abs(away(a, 0)), b = Math.abs(away(a, Math.PI));
  return 0.008 * hill(b - 0.5, 0.42) * hill(y - 0.345, 0.055) - 0.005 * hill(b, 0.2) * hill(y - 0.35, 0.07) + 0.005 * hill(s, 0.18) * between2(y, 0.13, 0.43, 0.03) + 0.0085 * hill(s, 0.5) * hill(y - 0.503, 0.024) - 0.004 * hill(s, 0.6) * hill(y - 0.462, 0.014) + 0.009 * hill(s - 0.75, 0.42) * hill(y - 0.6, 0.05) + 0.004 * hill(s, 0.35) * hill(y - 0.72, 0.09) + 0.006 * hill(b - 0.5, 0.3) * hill(y - 0.56, 0.05)
    + 0.006 * hill(Math.abs(away(a, Math.PI / 2)), 0.45) * hill(y - 0.1, 0.018) + 0.006 * hill(Math.abs(away(a, -Math.PI / 2)), 0.45) * hill(y - 0.106, 0.018);
};
export const legTube = (loose = false): Tube => ({ knots: loose ? LEG.map((q) => ({ ...q, side: q.side + 0.012, front: q.front + 0.012, back: q.back! + 0.012 })) : LEG, rings: 40, seg: 22, bump: (t, a) => { const y = between(LEG, t).p[1]; return loose ? soft(y, 0.3, 0.4) * (0.0055 * Math.sin(y * 62 + a * 2) * Math.sin(a * 3 + y * 20)) + 0.007 * hill(y - 0.36, 0.03) : legBump(y, a); } });
/** The left arm. The outside is at the angle 90 degrees. */
const armBump = (y: number, a: number): number => {
  const s = Math.abs(away(a, 0)), b = Math.abs(away(a, Math.PI)), o = Math.abs(away(a, Math.PI / 2));
  return 0.0095 * hill(s, 0.7) * hill(y - 1.275, 0.052) + 0.0075 * hill(b - 0.25, 0.6) * hill(y - 1.315, 0.05) - 0.005 * hill(o, 0.5) * hill(y - 1.29, 0.045) + 0.0085 * hill(o, 0.85) * hill(y - 1.41, 0.045) - 0.0045 * hill(o, 0.9) * hill(y - 1.345, 0.018) + 0.008 * hill(Math.abs(away(a, 1.0)), 0.6) * hill(y - 1.1, 0.045) + 0.004 * hill(b, 0.4) * hill(y - 1.155, 0.014) + 0.0045 * hill(Math.abs(away(a, -0.6)), 0.6) * hill(y - 1.075, 0.04);
};
export const armTube = (loose = false): Tube => ({ knots: loose ? ARM.map((q) => ({ ...q, side: q.side + 0.011, front: q.front + 0.011, back: q.back! + 0.011 })) : ARM, rings: 40, seg: 20, bump: (t, a) => { const y = between(ARM, t).p[1]; return loose ? 0.0045 * Math.sin(y * 70 + a * 2) * Math.sin(a * 2 + y * 24 + 1) : armBump(y, a); } });

// ---------------------------------------------------------------- how the bones move the skin
/** `follow` is how much the skin of the chest goes with the arms. Steel does not bend, so it has 0. */
export const trunkSkin = (w: number, follow = 0.5): Skin => (x, y) => { const h = 1 - soft(y, 0.93, 1.13), s = follow * soft(Math.abs(x) / w, 0.13, 0.25) * soft(y, 1.27, 1.4) * (1 - soft(y, 1.49, 1.54)); return [[B.torso, (1 - h) * (1 - s)], [B.hips, h], [x > 0 ? B.armL : B.armR, (1 - h) * s]]; };
export const armSkin = (s: number, w: number): Skin => (x, y) => { const f = 1 - soft(y, 1.1, 1.22), t = 0.45 * soft(y, 1.4, 1.5) * (1 - soft(Math.abs(x) / w, 0.24, 0.31)); return [[s > 0 ? B.foreL : B.foreR, f], [s > 0 ? B.armL : B.armR, (1 - f) * (1 - t)], [B.torso, (1 - f) * t]]; };
export const legSkin = (s: number): Skin => (_x, y) => { const f = 1 - soft(y, 0.055, 0.125), n = 1 - soft(y, 0.43, 0.57), h = 0.6 * soft(y, 0.86, 0.99); return [[s > 0 ? B.footL : B.footR, f], [s > 0 ? B.shinL : B.shinR, n * (1 - f)], [s > 0 ? B.legL : B.legR, (1 - n) * (1 - h)], [B.hips, (1 - n) * h]]; };
/** The cloth under the belt goes with the legs, and in the middle with both of them. Above, it bends like the body. */
export const skirtSkin = (most = 0.78, long = 0): Skin => (x, y) => {
  const d = most * (1 - soft(y, 0.7, 0.945)), up = soft(y, 0.93, 1.13);
  if (d < 0.01) return [[B.hips, 1 - up], [B.torso, up]];
  // In the middle a long robe hangs between the legs, and at the sides it also goes with the shins.
  const l = soft(x, -0.1, 0.1), n = long * (1 - soft(y, 0.3, 0.56)) * Math.abs(l * 2 - 1), left = x > 0 ? d * l * n : 0, right = x > 0 ? 0 : d * (1 - l) * n;
  return [[B.hips, 1 - d], [B.legL, d * l - left], [B.legR, d * (1 - l) - right], [x > 0 ? B.shinL : B.shinR, left + right]];
};

// ---------------------------------------------------------------- skin
const NO: V3 = [0, 0, 0], SOFT = 0.075, NECK: Tube = { knots: [k(1.45, 0.13, 0.075, 0.09), k(1.5, 0.092, 0.066, 0.082, -0.004), k(1.54, 0.062, 0.058, 0.068, -0.002), k(1.58, 0.0545, 0.056, 0.062, 0.004), k(1.63, 0.054, 0.058, 0.062, 0.008), k(1.68, 0.058, 0.062, 0.066, 0.008)], rings: 14, seg: 20, bump: (t, a) => 0.0055 * hill(Math.abs(away(a, 0)) - 0.5 + t * 0.3, 0.2) * (1 - soft(t, 0.6, 0.95)) + 0.005 * hill(away(a, 0), 0.22) * hill(t - 0.62, 0.09) };
export interface Dressed { legs: 'bare' | 'pants'; arms: 'bare' | 'sleeves'; chest: 'bare' | 'cloth'; cloth: number }
export function body(b: Builder, l: Look, d: Dressed): void {
  const w = l.wide, thick = limb(w);
  const bare = d.chest === 'bare', sleeves = d.arms === 'sleeves', id = `${bare},${sleeves},${w}`, big = trunkTube(bare), arm = armTube(sleeves), chest = solidTube(big, NO, [w, 1, w]), arms = [1, -1].map((s) => solidTube(arm, [ARM_X * s * w, 0, 0], [thick * s, 1, thick]));
  // A bare chest, the arms, and the neck melt into each other. Under the arms there is no soft place, because the arms move there.
  const top = (y: number): number => soft(y, 1.335, 1.4), part = (g: THREE.BufferGeometry, on: ReturnType<typeof solidTube>[]) => (bare ? fuse(g, on, SOFT * w, 0, true, top) : g);
  b.add(once(`trunk${id}`, () => fuse(part(placed(tube(bare ? 'trunk' : 'tunic', () => big), NO, [w, 1, w]), arms), bare ? [solidTube(NECK, NO, [w, 1, w])] : [], 0.05)), bare ? l.skin : d.cloth, NO, NO, 1, { ...(d.chest === 'bare' ? SKIN : CLOTH), skin: trunkSkin(w) });
  // The neck goes into the shoulders.
  b.add(once(`neck${bare},${w}`, () => fuse(placed(tube('neck', () => NECK), NO, [w, 1, w]), bare ? [chest] : [], 0.05)), l.skin, NO, NO, 1, { ...SKIN, skin: (_x, y) => { const h = soft(y, 1.54, 1.64); return [[B.torso, 1 - h], [B.head, h]]; } });
  for (const s of [1, -1]) {
    const x = LEG_X * s, pants = d.legs === 'pants', sleeve = sleeves, foot = s > 0 ? B.footL : B.footR, fore = s > 0 ? B.foreL : B.foreR;
    b.add(tube(pants ? 'pants' : 'leg', () => legTube(pants)), pants ? shade(l.tunic, 0.6) : l.skin, [x, 0, 0], [0, 0, 0], [thick * s, 1, thick], { ...(pants ? CLOTH : SKIN), skin: legSkin(s) });
    b.add(footShape(), pants ? BROWN : l.skin, [x, 0, 0], [0, 0.09 * s, 0], pants ? [1.13 * s, 1.1, 1.06] : [s, 1, 1], { ...(pants ? LEATHER : SKIN), bone: foot });
    b.add(soleShape(pants ? 0.02 : 0.024), shade(BROWN, 0.55), [x, 0, 0], [0, 0.09 * s, 0], [1.02 * s, 1, 1], { ...LEATHER, bone: foot });
    if (!pants) for (let i = 0; i < 5; i++) b.add(ball(7, 5), l.skin, [x + s * (-0.031 + i * 0.0165) + 0.013 * s, 0.037 - (i ? 0.003 : 0), 0.166 - i * i * 0.0022], [0.15, 0.09 * s, 0], [i ? 0.0095 : 0.014, i ? 0.0105 : 0.0135, i ? 0.018 : 0.022], { ...SKIN, bone: foot, fine: true });
    b.add(once(`arm${id},${s}`, () => part(placed(tube(sleeve ? 'sleeve' : 'arm', () => arm), [ARM_X * s * w, 0, 0], [thick * s, 1, thick]), [chest])), sleeve ? l.tunic : l.skin, NO, NO, 1, { ...(sleeve ? CLOTH : SKIN), skin: armSkin(s, w) });
    // Under clothes, a round piece is enough between the chest and the arm.
    if (!bare) b.add(ball(14, 10), sleeve ? l.tunic : l.skin, [0.212 * s * w, 1.424, -0.004], [0, 0, -0.36 * s], [0.1 * w, 0.05, 0.068 * w], { ...(sleeve ? CLOTH : SKIN), skin: () => [[B.torso, 0.55], [s > 0 ? B.armL : B.armR, 0.45]] });
    hand(b, l, s, ARM_X * s * w + 0.01 * s, fore);
  }
}
/** A hand that holds something. The thing goes along z at the height 0.88. */
function hand(b: Builder, l: Look, s: number, x: number, bone: number): void {
  const f = { ...SKIN, bone }, y = 0.878, z = 0.012;
  b.add(palmShape(), l.skin, [x + 0.012 * s, y, z], [0, 0, 0], [0.92 * s, 1, 0.98], f);
  // Each finger goes from the outside, under the thing, and up on the inside.
  for (const [i, at] of FINGERS.entries()) b.add(fingerShape(), l.skin, [x - 0.012 * s, y - 0.004, z + at], [0, 0, 0], [0.0245 * s * (i === 0 ? 0.92 : 1), 0.027 * (i === 0 ? 0.92 : 1), 0.0225], f);
  b.add(rod(0.72, 8), l.skin, [x - 0.018 * s, y + 0.026, z + 0.04], [1.15, 0, 0.5 * s], [0.0125, 0.052, 0.0135], f);
  b.add(ball(8, 6), l.skin, [x - 0.03 * s, y + 0.014, z + 0.058], [0.6, 0, 0.5 * s], [0.0105, 0.017, 0.012], f);
}

/** The head without a helmet. All pieces are for a head with its middle at the height 0. */
export function face(b: Builder, l: Look, o: { hair: boolean }): void {
  const dark = new THREE.Color(l.hair), grey = dark.r + dark.g + dark.b > 1.3 && Math.max(dark.r, dark.g, dark.b) - Math.min(dark.r, dark.g, dark.b) < 0.2, kind: Face = l.wide > 1.1 ? 'strong' : grey ? 'old' : 'fair';
  b.add(headShape(kind, l.wide > 1.02 && l.beard < 0), l.skin, [0, 0, 0], [0, 0, 0], 1, SKIN);
  const iris = l.skin === 0x9ac4e0 || l.hair === 0xd8b060 || l.hair === 0xb8662a ? [0.16, 0.36, 0.55] as const : l.skin === 0xe0a878 && l.beard < 0 ? [0.2, 0.13, 0.05] as const : [0.13, 0.06, 0.025] as const, brow = l.beard >= 0 ? l.beard : l.hair;
  for (const s of [1, -1]) {
    b.add(eyeShape(iris), 0xffffff, [EYE.x * s, EYE.y, EYE.z], [0.0, -0.02 * s, 0], EYE.r, { rough: 0.12 });
    // The lids: the upper one is over a part of the iris.
    b.add(lidShape(1.27), shade(l.skin, 0.86), [EYE.x * s, EYE.y, EYE.z], [0.06, 0, -0.03 * s], [EYE.r * 1.13, EYE.r * 1.1, EYE.r * 1.13], SKIN);
    b.add(lidShape(1.0), shade(l.skin, 0.92), [EYE.x * s, EYE.y, EYE.z], [Math.PI - 0.12, 0, 0.06 * s], [EYE.r * 1.09, EYE.r * 1.08, EYE.r * 1.09], SKIN);
    b.add(browShape(), shade(brow, 0.85), [0, 0.0015, 0.003], [0, 0, 0], [s, 1, 1], HAIR);
    b.add(earShape(), l.skin, [0.1235 * s, 0.004, -0.008], [0, 0.25 * s, 0], [1.05 * s, 1.0, 1.05], SKIN);
  }
  if (o.hair || !b.level) b.add(hairShape(kind, !o.hair), l.hair, [0, 0, 0], [0, 0, 0], 1, HAIR);
  if (l.beard >= 0) b.add(beardShape(kind, l.wide > 1.05 || grey), l.beard, [0, 0, 0], [0, 0, 0], 1, HAIR);
}
/** Clothes and plates over a part of an arm or a leg. */
export const over = (line: readonly Knot[], y0: number, y1: number, grow: number | ((y: number) => number), o: Partial<Tube> = {}): Tube => ({ knots: cut(line, y0, y1, 8, grow), rings: 14, seg: 22, ...o });
export const trunkAt = (y: number): number => atY(TRUNK, y);
export const legAt = (y: number): number => atY(LEG, y);
export const armAt = (y: number): number => atY(ARM, y);
