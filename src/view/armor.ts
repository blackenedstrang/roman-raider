import { ARM, armAt, armSkin, ARM_X, armTube, B, BROWN, CLOTH, FUR, GOLD, LEATHER, LEG, legAt, legSkin, legTube, LEG_X, limb, MAIL, muscles, over, shade, skirtSkin, STEEL, TRUNK, trunkAt, trunkSkin, trunkTube, type Dressed } from './body';
import { away, ball, band, between, type Builder, crisp, cube, cut, disc, type Finish, gem, gown, half, hill, K, loop, once, onTube, ring, sheet, type Skin, soft, strap, tube, type Tube, type V3 } from './build';
import { FOOT } from './sculpt';
import * as THREE from 'three';
import type { Look } from './look';

const NO: V3 = [0, 0, 0];
/** The small round head of a nail. */
export const stud = () => once('stud', () => new THREE.SphereGeometry(1, 6, 2, 0, Math.PI * 2, 0, Math.PI / 2));
/** A tuft of fur that hangs down. */
const tuft = () => tube('tuft', () => ({ knots: [{ p: [0, -1, 0.35], side: 0.02, front: 0.02 }, { p: [0, -0.6, 0.12], side: 0.3, front: 0.16 }, { p: [0, -0.2, 0], side: 0.42, front: 0.2 }, { p: [0, 0.15, -0.1], side: 0.25, front: 0.12 }], rings: 5, seg: 6, caps: [false, true] }));
/** A leaf of steel or bronze for scale armor. */
const leaf = () => once('leaf', () => { const rim: V3[] = [[-1, 1, 0], [-1, -0.25, 0.1], [-0.6, -0.8, 0.16], [0, -1.05, 0.2], [0.6, -0.8, 0.16], [1, -0.25, 0.1], [1, 1, 0]], pos = [0, -0.1, 0.62, ...rim.flat()], idx: number[] = []; for (let i = 1; i < rim.length; i++) idx.push(0, i, i + 1); idx.push(0, rim.length, 1); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g; });
/** One leather strip of the skirt. Its top is at y = 0. */
const strip = () => tube('strip', () => ({ knots: [{ p: [0, -1, 0.012], side: 0.03, front: 0.006 }, { p: [0, -0.94, 0.01], side: 0.039, front: 0.0075 }, { p: [0, -0.5, 0.004], side: 0.0385, front: 0.0075 }, { p: [0, 0, 0], side: 0.033, front: 0.0075 }], rings: 5, seg: 8, caps: [true, false], bump: (_t, a) => 0.004 * hill(Math.abs(Math.sin(a)) - 0.8, 0.25) * Math.abs(Math.cos(a)) }));
const flat = (y: number) => () => trunkAt(y);

/** What a man wears under the armor, and how much of the skin one can see. */
export function dressed(l: Look): Dressed {
  const long = l.armor === 'fur' || l.armor === 'scales' || l.armor === 'robe';
  return { legs: long ? 'pants' : 'bare', arms: long || l.armor === 'chain' ? 'sleeves' : 'bare', chest: l.armor === 'none' ? 'bare' : 'cloth', cloth: l.armor === 'bands' || l.armor === 'robe' || l.armor === 'chain' || l.armor === 'fur' ? l.tunic : shade(l.tunic, 0.9) };
}

export function armor(b: Builder, l: Look): void {
  const w = l.wide, wide: V3 = [w, 1, w], bend = trunkSkin(w), stiff = trunkSkin(w, 0), c = l.armorColor, t = l.trim, chest = trunkTube(false), nude = trunkTube(true);
  const steel = l.armor === 'muscle' ? GOLD : STEEL, plain: Tube = { knots: TRUNK, rings: 1, seg: 1 };
  const onTrunk = (key: string, y0: number, y1: number, out: readonly [number, number], thick: number, color: number, f: Finish, arc?: readonly [number, number], seg = 36, skin: Skin = stiff) => b.add(band(`${key}${y0},${y1},${out},${thick}${arc ?? ''}`, () => ({ on: chest, lo: flat(y0), hi: flat(y1), out, thick, seg, arc })), color, NO, NO, wide, { ...f, skin });
  /** A thing on the chest or on the back at an angle. */
  const pin = (g: THREE.BufferGeometry, color: number, a: number, y: number, out: number, size: V3 | number, f: Finish) => { const n = between(TRUNK, trunkAt(y)), s = Math.sin(a), q = Math.cos(a), at = onTube(plain, trunkAt(y), a, out); return b.add(g, color, [at[0] * w, y, at[2] * w], [0, Math.atan2(s / n.side, q / n.front), 0], size, { ...f, skin: stiff }); };
  const nail = (color: number, a: number, y: number, out: number, r = 0.008) => { const s = Math.sin(a), q = Math.cos(a), at = onTube(plain, trunkAt(y), a, out); b.add(stud(), color, [at[0] * w, y, at[2] * w], [Math.PI / 2, 0, -Math.atan2(s, q)].map((v, i) => (i === 0 ? v * q : i === 2 ? -(Math.PI / 2) * s : 0)) as unknown as V3, r, { ...GOLD, skin: stiff, fine: true }); };

  feet(b, l);

  // ---- the skirt
  const seg = 56;
  if (l.armor === 'robe') {
    const fold = (a: number, y: number) => (0.018 * Math.cos(a * 9 + Math.sin(a * 2) * 1.5) + 0.006 * Math.sin(a * 17 + 1)) * (1 - soft(y, 0.45, 1.02));
    b.add(gown('robe', [[0.14, 0.62], [0.2, 0.4], [0.262, 0.262], [0.285, 0.25], [0.282, 0.28], [0.262, 0.42], [0.238, 0.58], [0.216, 0.74], [0.198, 0.88], [0.178, 0.99], [0.165, 1.05]], 0.82, seg, fold), l.tunic, NO, NO, wide, { ...CLOTH, skin: skirtSkin(0.62, 0.35) });
    b.add(gown('robehem', [[0.284, 0.252], [0.289, 0.256], [0.286, 0.3], [0.279, 0.304]], 0.82, seg, fold), t, NO, NO, [w * 1.004, 1, w * 1.004], { ...GOLD, rough: 0.5, skin: skirtSkin(0.62, 0.35) });
    // The gold panel in front.
    b.add(sheet('panel', 6, 12, (u, v) => { const y = 1.0 - v * 0.72, r = 0.178 + v * 0.106; return [u * (0.05 + v * 0.022), y, Math.sqrt(Math.max(0, r * r - (u * 0.06) ** 2)) * 0.82 + 0.009 + fold(0, y)]; }, undefined, true), t, NO, NO, wide, { ...GOLD, rough: 0.55, kind: K.cloth, skin: skirtSkin(0.62, 0.35) });
    for (let i = 0; i < 5; i++) b.add(crisp(gem()), i % 2 ? 0x2a5fd0 : 0xb0202c, [0, 0.93 - i * 0.14, (0.172 + i * 0.0218) * w], NO, [0.014, 0.022, 0.008], { rough: 0.12, glow: 0.12, skin: skirtSkin(0.62, 0.35), fine: true });
  } else {
    const fold = (a: number, y: number) => (0.0165 * Math.cos(a * 11 + Math.sin(a * 3)) + 0.006 * Math.sin(a * 19)) * (1 - soft(y, 0.7, 1.02)), low = l.armor === 'fur' ? 0.64 : 0.665, d = low - 0.665;
    b.add(gown(`skirt${low}`, [[0.15, 0.86], [0.2, 0.74 + d], [0.236, 0.672 + d], [0.247, low], [0.249, 0.69 + d], [0.236, 0.76], [0.215, 0.85], [0.189, 0.94], [0.172, 1.0], [0.162, 1.05]], 0.84, seg, fold), l.tunic, NO, NO, wide, { ...CLOTH, skin: skirtSkin() });
    b.add(gown(`hem${low}`, [[0.2475, low + 0.002], [0.2525, low + 0.004], [0.2505, low + 0.02], [0.246, low + 0.022]], 0.84, seg, fold), t, NO, NO, [w * 1.002, 1, w * 1.002], { ...CLOTH, skin: skirtSkin() });
  }
  if (l.armor === 'bands' || l.armor === 'muscle' || l.armor === 'plate' || l.armor === 'leather') {
    const metal = l.armor === 'plate', color = metal ? c : l.armor === 'leather' ? shade(BROWN, 1.1) : l.armor === 'muscle' ? shade(BROWN, 0.95) : shade(BROWN, 0.8), n = 13, rows = b.low ? 1 : 2;
    // Two rows of strips: the lower row is longer.
    for (let row = 0; row < rows; row++) for (let i = 0; i < n; i++) {
      const a = ((i + row / 2) / n) * Math.PI * 2, s = Math.sin(a), q = Math.cos(a), long = row ? 0.19 : 0.27, r = 0.176 + row * 0.011, m = new THREE.Matrix4().makeRotationY(a).setPosition(s * r * w, 0.978, q * r * 0.84 * w);
      const from = b.parts.length, tilt = -0.24 - row * 0.03;
      b.add(strip(), row ? shade(color, 1.18) : color, NO, [tilt, 0, 0], [w, long, metal ? 1.25 : 1], metal ? STEEL : LEATHER);
      if (!row) for (let j = 0; j < 3; j++) b.add(tuft(), t, [(j - 1) * 0.024 * w, -long * Math.cos(tilt) - 0.004, long * -Math.sin(tilt) + 0.012], NO, [0.022, 0.03, 0.02], { ...CLOTH, fine: true });
      for (const v of row ? [0.86] : [0.9, 0.74]) b.add(stud(), t, [0, -long * v * Math.cos(tilt), long * v * -Math.sin(tilt) + 0.0145], [Math.PI / 2 + tilt, 0, 0], v === 0.9 ? 0.0145 : 0.01, { ...GOLD, fine: v !== 0.9 });
      b.move(from, m);
      for (const p of b.parts.slice(from)) p.skin = skirtSkin();
    }
  }

  // ---- the chest
  const sleeve = (y0: number, flare: number, color: number, f: Finish, key: string) => { for (const s of [1, -1]) b.add(tube(`arm${key}`, () => over(ARM, y0, 1.482, (y) => (key === 'mail' ? 0.021 : 0.012) + flare * (1 - soft(y, y0, 1.46)), { bump: (u, a) => (f === CLOTH ? 0.005 * Math.cos(a * 7) * (1 - soft(u, 0.1, 0.7)) : 0) })), color, [ARM_X * s * w, 0, 0], NO, [limb(w) * s, 1, limb(w)], { ...f, skin: armSkin(s, w) }); };
  const cuff = (y0: number, y1: number, out: number, color: number, f: Finish, key: string) => { for (const s of [1, -1]) b.add(band(`cuff${key}`, () => ({ on: armTube(false), lo: () => armAt(y0), hi: () => armAt(y1), out: [out, out * 0.8], thick: 0.006, seg: 18 })), color, [ARM_X * s * w, 0, 0], NO, [limb(w) * s, 1, limb(w)], { ...f, skin: armSkin(s, w) }); };
  /** Plates that lie over the top of a shoulder, from the chest to the back. */
  const shoulders = (list: readonly (readonly [number, number, number, number, number])[], color: number, f: Finish, edge: number | null) => {
    for (const s of [1, -1]) list.forEach(([x, y, size, tilt, share], i) => {
      const f2: Finish = { ...f, skin: () => [[B.torso, 1 - share], [s > 0 ? B.armL : B.armR, share]] }, r = share > 0.5 ? 0.1 : 0.125, at: V3 = [x * s * w, y + 0.125 - r, -0.002], rot: V3 = [0, 0, -tilt * s];
      b.add(strap(3.9), i % 2 ? shade(color, 0.9) : color, at, rot, [size, r, (r + 0.003) * w], f2);
      if (edge !== null) b.add(strap(3.92, 0.1), edge, [at[0] + Math.cos(tilt) * size * 0.46 * s, at[1] - Math.sin(tilt) * size * 0.46, -0.002], rot, [0.011, r + 0.003, (r + 0.006) * w], { ...GOLD, skin: f2.skin });
      for (const z of [1, -1]) for (const v of [0.3, -0.3]) b.add(stud(), l.trim, [at[0] + v * size * Math.cos(tilt) * s, at[1] + 0.03, (r - 0.001) * w * z], [z * Math.PI * 0.42, 0, 0], 0.008, { ...GOLD, skin: f2.skin, fine: true });
    });
  };
  const LAMES = [[0.245, 1.368, 0.066, 0.42, 0.55], [0.282, 1.341, 0.066, 0.72, 0.8], [0.314, 1.3, 0.066, 0.98, 0.95]] as const;

  if (l.armor === 'none') {
    // A strap over the shoulder, and a ring or a wide collar around the neck.
    const line = (a: number) => 1.225 + 0.235 * Math.sin(a - 0.12) * (Math.cos(a) > 0 ? 1 : 1);
    b.add(band('baldric', () => ({ on: nude, lo: (a) => trunkAt(line(a) - 0.036), hi: (a) => trunkAt(line(a) + 0.036), out: [0.002, 0.002], thick: 0.009, seg: 44 })), l.tunic, NO, NO, wide, { ...CLOTH, skin: bend });
    for (const o of [-1, 1]) b.add(band(`baldricedge${o}`, () => ({ on: nude, lo: (a) => trunkAt(line(a) + o * 0.034 - 0.005), hi: (a) => trunkAt(line(a) + o * 0.034 + 0.005), out: [0.004, 0.004], thick: 0.01, seg: 44 })), t, NO, NO, wide, { ...GOLD, skin: bend, fine: true });
    if (l.helmet === 'nemes' || l.skin === 0x9a6238) for (let i = 0; i < 5; i++) onTrunk('collar', 1.395 + i * 0.024, 1.42 + i * 0.024, [0.009, 0.005], 0.007, [t, 0x1f4fa0, t, 0x2f9f94, t][i]!, i % 2 ? { rough: 0.35 } : GOLD);
    else { b.add(tube('torc', () => ({ knots: Array.from({ length: 13 }, (_, i) => { const a = 0.32 + (i / 12) * (Math.PI * 2 - 0.64); return { p: [Math.sin(a) * 0.098, 1.505 + Math.cos(a) * -0.018, Math.cos(a) * 0.096] as V3, side: 0.0095, front: 0.0095 }; }), rings: 30, seg: 7, front: [0, 1, 0], bump: (u, a) => 0.0022 * Math.sin(a * 2 + u * 90) })), t, NO, NO, wide, { ...GOLD, bone: B.torso }); for (const s of [1, -1]) b.add(ball(9, 7), t, [0.034 * s * w, 1.486, 0.094 * w], NO, 0.0185, { ...GOLD, bone: B.torso }); }
  } else if (l.armor === 'robe') {
    b.add(tube('coat', () => over(TRUNK, 1.0, 1.52, 0.012, { rings: 26, seg: 40, bump: (u, a) => 0.004 * Math.sin(a * 6 + u * 9) + 0.003 * Math.sin(a * 13 - u * 14) })), l.tunic, NO, NO, wide, { ...CLOTH, skin: bend });
    b.add(tube('coatfront', () => over(TRUNK, 1.02, 1.47, 0.021, { rings: 14, seg: 8, arc: [-0.34, 0.34] })), t, NO, NO, wide, { ...GOLD, rough: 0.5, kind: K.cloth, skin: bend });
    for (const y of [1.12, 1.24, 1.36]) pin(crisp(gem()), y === 1.24 ? 0x2a5fd0 : 0xb0202c, 0, y, 0.024, [0.017, 0.024, 0.01], { rough: 0.1, glow: 0.12 });
    onTrunk('mantle', 1.415, 1.505, [0.03, 0.02], 0.012, shade(t, 0.95), { ...GOLD, rough: 0.45 }, undefined, 36, bend);
    for (let i = 0; i < 10; i++) nail(i % 2 ? 0x2a5fd0 : 0xd2202c, (i / 10) * Math.PI * 2, 1.45, 0.038, 0.013);
    for (const s of [1, -1]) {
      b.add(tube('bell', () => ({ knots: cut(ARM, 0.985, 1.482, 8, (y) => 0.017 + 0.03 * (1 - soft(y, 0.98, 1.16))), rings: 18, seg: 20, bump: (u, a) => 0.006 * Math.cos(a * 6 + u * 5) * (1 - soft(u, 0.3, 0.9)) })), l.tunic, [ARM_X * s * w, 0, 0], NO, [limb(w) * s, 1, limb(w)], { ...CLOTH, skin: armSkin(s, w) });
    }
    cuff(0.982, 1.012, 0.047, t, { ...GOLD, rough: 0.45 }, 'robe');
  } else if (l.armor === 'fur') {
    const lump = (u: number, a: number) => 0.006 * Math.sin(a * 9 + u * 31) * Math.sin(u * 40 + a * 3) + 0.004 * Math.sin(a * 17 - u * 50);
    b.add(tube('pelt', () => over(TRUNK, 0.9, 1.5, 0.026, { rings: 34, seg: 40, bump: lump })), c, NO, NO, wide, { ...FUR, skin: bend });
    for (const s of [1, -1]) b.add(tube('peltarm', () => over(ARM, 1.36, 1.484, (y) => 0.034 - 0.012 * soft(y, 1.36, 1.5), { bump: lump })), shade(c, 1.1), [ARM_X * s * w, 0, 0], NO, [limb(w) * s, 1, limb(w)], { ...FUR, skin: armSkin(s, w) });
    // Tufts around the neck, the arms, and the lower edge. Under a cape there are none.
    const caped = l.capeKind !== 'none' && l.capeKind !== 'wings';
    const ringOf = (n: number, y: number, rx: number, rz: number, size: number, open: number) => { for (let i = 0; i < n; i++) { const a = ((i + (y * 7) % 1) / n) * Math.PI * 2, s = Math.sin(a), q = Math.cos(a); if (caped && y > 1.3 && q < 0.1) continue; b.add(tuft(), shade(c, 0.78 + ((i * 7) % 5) * 0.11), [s * rx * w, y + ((i * 5) % 3) * 0.008, q * rz * w], [-open * q, a * 0, open * s], [size, size * 1.15, size], { ...FUR, skin: bend }); } };
    ringOf(b.low ? 10 : 20, 1.5, 0.125, 0.105, 0.085, 0.95); ringOf(b.low ? 12 : 24, 1.45, 0.185, 0.128, 0.085, 0.6); ringOf(b.low ? 12 : 22, 0.93, 0.197, 0.155, 0.085, 0.25);
    for (const s of [1, -1]) for (let i = 0; i < (b.low ? 5 : 9); i++) { const a = (i / 9) * Math.PI * 2; b.add(tuft(), shade(c, 0.8 + (i % 3) * 0.14), [(ARM_X + Math.sin(a) * 0.083) * s * w, 1.375, Math.cos(a) * 0.088 * w], [-0.25 * Math.cos(a), 0, 0.25 * Math.sin(a) * s], 0.07, { ...FUR, skin: armSkin(s, w) }); }
    const line = (a: number) => 1.235 - 0.2 * Math.sin(a);
    b.add(band('furstrap', () => ({ on: chest, lo: (a) => trunkAt(line(a) - 0.026), hi: (a) => trunkAt(line(a) + 0.026), out: [0.034, 0.034], thick: 0.01, seg: 44 })), shade(BROWN, 0.8), NO, NO, wide, { ...LEATHER, skin: bend });
    pin(ring(0.2), t, 0, 1.235, 0.05, [0.036, 0.036, 0.03], GOLD); for (let i = 0; i < 9; i++) { const a = -1.2 + i * 0.3; if (Math.abs(a) > 0.2) nail(t, a, line(a), 0.045, 0.009); }
  } else if (l.armor === 'leather') {
    b.add(tube('jerkin', () => over(TRUNK, 0.96, 1.5, 0.014, { rings: 30, seg: 40, bump: (u, a) => muscles(0.96 + u * 0.54, a, 0.55) })), c, NO, NO, wide, { ...LEATHER, skin: bend });
    for (const y of [1.09, 1.2, 1.31]) onTrunk('girth', y - 0.017, y + 0.017, [0.018, 0.018], 0.007, shade(c, 0.62), LEATHER, undefined, 36, bend);
    for (const y of [1.09, 1.2, 1.31]) { pin(loop(0.22), t, 0, y, 0.028, [0.019, 0.021, 0.02], GOLD); for (let i = 1; i < 8; i++) for (const s of [1, -1]) nail(t, s * i * 0.38, y, 0.026, 0.0085); }
    b.add(tube('yoke', () => over(TRUNK, 1.4, 1.505, 0.024, { rings: 8, seg: 36 })), shade(c, 0.78), NO, NO, wide, { ...LEATHER, skin: bend });
    for (const s of [1, -1]) for (let i = 0; i < 4; i++) b.add(cube(), 0xc8ac80, [0.0, 1.35 + i * 0.022 * s, 0.153 * w], [0, 0, 0.7 * s], [0.045, 0.005, 0.004], { skin: bend, fine: true });
    sleeve(1.27, 0.018, l.tunic, CLOTH, 'tunic');
    shoulders([[0.268, 1.362, 0.09, 0.55, 0.7], [0.31, 1.32, 0.07, 0.95, 0.92]], shade(c, 0.9), LEATHER, null);
  } else if (l.armor === 'chain') {
    b.add(tube('mail', () => over(TRUNK, 0.98, 1.5, 0.016, { rings: 30, seg: 40, bump: (u, a) => 0.003 * Math.sin(a * 5 + u * 24) })), c, NO, NO, wide, { ...MAIL, skin: bend });
    b.add(gown('mailskirt', [[0.18, 0.86], [0.25, 0.775], [0.256, 0.772], [0.25, 0.81], [0.224, 0.9], [0.19, 1.0], [0.177, 1.04]], 0.85, 40, (a, y) => 0.006 * Math.cos(a * 9) * (1 - soft(y, 0.8, 1.0))), c, NO, NO, wide, { ...MAIL, skin: skirtSkin() });
    sleeve(1.225, 0.012, c, MAIL, 'mail'); cuff(1.218, 1.236, 0.024, t, GOLD, 'mail');
    // The second layer on the shoulders with a leather edge.
    b.add(tube('doubling', () => over(TRUNK, 1.345, 1.508, 0.027, { rings: 12, seg: 40 })), shade(c, 1.1), NO, NO, wide, { ...MAIL, skin: bend });
    onTrunk('doublingedge', 1.334, 1.354, [0.028, 0.027], 0.007, shade(BROWN, 1.1), LEATHER, undefined, 36, bend);
    pin(stud(), t, 0, 1.375, 0.03, [0.017, 0.012, 0.017], GOLD);
  } else if (l.armor === 'scales') {
    b.add(tube('backing', () => over(TRUNK, 0.98, 1.5, 0.008, { rings: 18, seg: 32 })), shade(c, 0.4), NO, NO, wide, { ...LEATHER, skin: bend });
    const rows = b.low ? 6 : 10, n = b.low ? 13 : 22, y0 = 1.03, dy = 0.45 / (rows - 1);
    for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) {
      const a = ((i + (r % 2) / 2) / n) * Math.PI * 2, y = y0 + r * dy, q = between(TRUNK, trunkAt(y)), s = Math.sin(a), z = Math.cos(a), lean = r > rows * 0.72 ? -(r / rows - 0.72) * 3.2 : 0.06;
      b.add(leaf(), shade(c, 0.86 + ((i * 7 + r * 5) % 4) * 0.07), NO, NO, 1, { ...STEEL, metal: 0.9, rough: 0.34, skin: bend });
      const g = b.parts.at(-1)!.g, m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(lean, Math.atan2(s / q.side, z / q.front), 0, 'YXZ')), p0 = onTube(plain, trunkAt(y), a, 0.014), at = [p0[0] * w, y, p0[2] * w] as const;
      g.scale((0.62 * Math.PI * (q.side + q.front) * w) / n / 1.0, dy * 0.86, 0.02); g.applyMatrix4(m); g.translate(...at);
    }
    sleeve(1.3, 0.012, shade(c, 0.45), LEATHER, 'back'); cuff(1.292, 1.312, 0.022, t, GOLD, 'scales');
    for (const s of [1, -1]) for (let r = 0; r < (b.low ? 2 : 4); r++) for (let i = 0; i < (b.low ? 7 : 12); i++) {
      const n2 = b.low ? 7 : 12, a = ((i + (r % 2) / 2) / n2) * Math.PI * 2, y = 1.33 + r * (b.low ? 0.09 : 0.046), q = between(ARM, armAt(y)), th = limb(w), X = Math.sin(a), Z = Math.cos(a);
      b.add(leaf(), shade(c, 0.88 + ((i + r) % 3) * 0.08), [(ARM_X * w + X * (q.side + 0.02) * th) * s, y, Z * (q.front + 0.02) * th], [0, Math.atan2(X * s, Z), 0], [(0.36 * th) / n2 * 0.75, b.low ? 0.055 : 0.032, 0.018], { ...STEEL, metal: 0.9, rough: 0.34, skin: armSkin(s, w) });
    }
    onTrunk('neckline', 1.488, 1.506, [0.016, 0.02], 0.01, t, GOLD); onTrunk('sash', 1.02, 1.075, [0.016, 0.016], 0.012, l.tunic, CLOTH);
  } else if (l.armor === 'muscle' || l.armor === 'plate') {
    b.add(tube('cuirass', () => ({ knots: cut(TRUNK, 0.985, 1.49, 14, (y) => 0.018 + 0.012 * (1 - soft(y, 0.985, 1.04))), rings: 46, seg: 52, bump: (u, a) => muscles(0.985 + u * 0.505, a, 1.12) })), c, NO, NO, wide, { ...steel, skin: stiff });
    onTrunk('cuirassrim', 0.982, 1.0, [0.027, 0.026], 0.01, t, GOLD); onTrunk('cuirassneck', 1.474, 1.494, [0.018, 0.02], 0.012, t, GOLD);
    for (const s of [1, -1]) onTrunk('side', 1.03, 1.4, [0.019, 0.019], 0.007, shade(c, 0.7), steel, [Math.PI / 2 * s - 0.035, Math.PI / 2 * s + 0.035], 4);
    if (l.armor === 'plate') {
      // A steel collar in three rings, and an eagle of gold on the chest.
      for (let i = 0; i < 3; i++) b.add(gown(`gorget${i}`, [[0.128 - i * 0.022, 1.478 + i * 0.027], [0.14 - i * 0.022, 1.474 + i * 0.027], [0.137 - i * 0.024, 1.49 + i * 0.027], [0.116 - i * 0.022, 1.512 + i * 0.027]], 0.86, 30), i % 2 ? shade(c, 0.86) : c, NO, NO, wide, { ...STEEL, bone: B.torso });
      for (const s of [1, -1]) for (let i = 0; i < 5; i++) pin(tuft(), t, s * (0.17 + i * 0.115), 1.385 + i * 0.012, 0.047, [0.026, 0.075 - i * 0.006, 0.02], GOLD);
      pin(crisp(gem()), t, 0, 1.36, 0.036, [0.024, 0.045, 0.016], GOLD); pin(ball(9, 7), t, 0, 1.418, 0.034, [0.016, 0.018, 0.016], GOLD);
      shoulders(LAMES, c, STEEL, t);
      for (const s of [1, -1]) b.add(half(), c, [0.252 * s * w, 1.412, 0], [0, 0, -0.42 * s], [0.082 * w, 0.115, 0.118 * w], { ...STEEL, skin: () => [[B.torso, 0.35], [s > 0 ? B.armL : B.armR, 0.65]] });
    } else {
      // Two straps from the back to the front, with a lion on each.
      for (const s of [1, -1]) {
        b.add(strap(3.7), shade(c, 1.06), [0.15 * s * w, 1.378, -0.004], [0, 0, -0.2 * s], [0.07 * w, 0.133, 0.142 * w], { ...steel, bone: B.torso });
        b.add(ball(10, 8), t, [0.146 * s * w, 1.375, 0.145 * w], NO, [0.024, 0.026, 0.014], { ...GOLD, bone: B.torso }); b.add(loop(0.24), t, [0.146 * s * w, 1.342, 0.15 * w], NO, 0.017, { ...GOLD, bone: B.torso, fine: true });
      }
      pin(crisp(gem()), t, 0, 1.4, 0.032, [0.02, 0.03, 0.012], { ...GOLD, glow: 0.2 });
      // Leather strips on the shoulders.
      for (const s of [1, -1]) for (let i = 0; i < 7; i++) { const a = -0.35 + (i / 6) * (Math.PI + 0.7), X = Math.sin(a), Z = Math.cos(a), from = b.parts.length; b.add(strip(), shade(BROWN, 1.0), NO, [-0.3, 0, 0], [0.85, 0.15, 1], LEATHER); b.add(stud(), t, [0, -0.125, 0.052], [Math.PI / 2 - 0.3, 0, 0], 0.011, { ...GOLD, fine: true }); b.move(from, new THREE.Matrix4().makeRotationY(Math.atan2(X * s, Z)).setPosition((ARM_X * w + X * 0.07 * w) * s, 1.43, Z * 0.082 * w)); for (const p of b.parts.slice(from)) p.skin = armSkin(s, w); }
    }
    sleeve(1.275, 0.02, l.tunic, CLOTH, 'tunic');
  } else {
    // Rings of steel around the body, like a real legionary.
    for (let i = 0; i < 6; i++) { const y = 1.055 + i * 0.05; onTrunk(i ? 'lorica' : 'lorica0', y - 0.034, y + 0.031, [i ? 0.03 : 0.036, i ? 0.016 : 0.026], 0.007, i % 2 ? shade(c, 0.9) : c, STEEL, undefined, 40); }
    for (const [p, a0, a1] of [['f', 0.05, 1.05], ['g', -1.05, -0.05], ['b', Math.PI - 1.05, Math.PI - 0.05], ['c', Math.PI + 0.05, Math.PI + 1.05]] as const) onTrunk(`plate${p}`, 1.345, 1.478, [0.024, 0.016], 0.008, shade(c, 1.04), STEEL, [a0, a1], 12);
    // Brass: hinges, hooks, and a leather lace in front.
    for (let i = 0; i < 6; i++) for (const s of [1, -1]) { const y = 1.055 + i * 0.05; pin(cube(), t, s * 0.13, y, 0.036, [0.021, 0.017, 0.006], { ...GOLD, fine: true }); pin(loop(0.3), t, s * 0.055, y, 0.04, [0.0075, 0.0075, 0.0075], { ...GOLD, fine: true }); nail(t, s * 0.62, y + 0.004, 0.032, 0.007); nail(t, Math.PI + s * 0.5, y + 0.004, 0.032, 0.007); }
    onTrunk('lace', 1.03, 1.33, [0.036, 0.034], 0.004, shade(BROWN, 0.7), LEATHER, [-0.02, 0.02], 4);
    for (const s of [1, -1]) { pin(cube(), t, s * 0.38, 1.395, 0.034, [0.045, 0.02, 0.006], GOLD); nail(t, s * 0.27, 1.395, 0.04, 0.0075); nail(t, s * 0.5, 1.395, 0.04, 0.0075); }
    sleeve(1.255, 0.022, l.tunic, CLOTH, 'tunic2'); onTrunk('scarf', 1.482, 1.53, [0.018, 0.012], 0.014, shade(l.tunic, 1.15), CLOTH);
    shoulders([[0.112, 1.395, 0.06, 0.12, 0], [0.163, 1.389, 0.058, 0.2, 0.08], [0.212, 1.376, 0.06, 0.34, 0.35], ...LAMES.slice(1)], c, STEEL, null);
  }

  // ---- the belt with a buckle, and the straps in front of a soldier
  const belt = l.armor === 'fur' ? 0.034 : l.armor === 'chain' ? 0.04 : l.armor === 'none' ? 0.032 : 0.034;
  onTrunk('belt', 0.965, 1.026, [belt, belt - 0.002], 0.011, l.armor === 'robe' ? t : shade(BROWN, 0.85), l.armor === 'robe' ? { ...GOLD, rough: 0.45 } : LEATHER, undefined, 36, trunkSkin(w));
  pin(disc(20), t, 0, 0.996, belt + 0.014, 1, GOLD); { const p = b.parts.at(-1)!; const at: V3 = [0, 0.996, (0.112 + belt + 0.014) * w]; p.g = disc(20).clone(); p.g.rotateX(Math.PI / 2); p.g.scale(0.034, 0.034, 0.014); p.g.translate(...at); }
  b.add(ring(0.16), shade(t, 1.1), [0, 0.996, (0.113 + belt + 0.02) * w], NO, [0.031, 0.031, 0.03], { ...GOLD, skin: trunkSkin(w) });
  if (l.armor !== 'robe') for (let i = 0; i < 16; i++) { const a = ((i + 0.5) / 16) * Math.PI * 2; if (Math.abs(away(a, 0)) > 0.3) nail(t, a, 0.996, belt + 0.011, i % 2 ? 0.0105 : 0.0075); }
  if (l.armor === 'bands') for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 0.034;
    b.add(strip(), shade(BROWN, 0.7), [x, 0.965, (0.165 + 0.008) * w], [-0.2, 0, 0], [0.4, 0.2, 0.9], { ...LEATHER, skin: skirtSkin() });
    for (let j = 0; j < 5; j++) b.add(stud(), t, [x, 0.93 - j * 0.033, (0.186 + j * 0.0068) * w], [Math.PI / 2 - 0.2, 0, 0], 0.0088, { ...GOLD, skin: skirtSkin(), fine: j > 0 });
    b.add(tuft(), t, [x, 0.768, 0.22 * w], NO, [0.024, 0.036, 0.02], { ...GOLD, skin: skirtSkin() });
  }

  // ---- the lower arms
  if (l.armor !== 'robe') {
    const metal = l.armor === 'muscle' || l.armor === 'plate', col = metal ? c : shade(BROWN, 0.95), loose = dressed(l).arms === 'sleeves' ? 0.009 : 0;
    for (const s of [1, -1]) {
      const at: V3 = [ARM_X * s * w, 0, 0], size: V3 = [limb(w) * s, 1, limb(w)], bone = s > 0 ? B.foreL : B.foreR;
      b.add(tube(`bracer${loose}`, () => over(ARM, 0.955, 1.095, (y) => 0.009 + loose + 0.005 * (soft(y, 1.06, 1.09) + 1 - soft(y, 0.955, 0.98)), { rings: 8, seg: 18, bump: (u, a) => 0.0035 * hill(Math.abs(away(a, Math.PI / 2)), 0.3) * hill(u - 0.5, 0.4) })), col, at, NO, size, { ...(metal ? steel : LEATHER), bone });
      for (const y of [0.958, 1.082]) b.add(band(`bracer${y}${loose}`, () => ({ on: armTube(false), lo: () => armAt(y), hi: () => armAt(y + 0.011), out: [0.0145 + loose, 0.0145 + loose], thick: 0.005, seg: 16 })), metal ? t : shade(BROWN, 0.6), at, NO, size, { ...(metal ? GOLD : LEATHER), bone });
      if (!metal) for (const y of [0.99, 1.02, 1.05]) b.add(band(`lace${y}${loose}`, () => ({ on: armTube(false), lo: (a) => armAt(y + 0.006 * Math.sin(a * 2)), hi: (a) => armAt(y + 0.006 * Math.sin(a * 2) + 0.006), out: [0.0095 + loose, 0.0095 + loose], thick: 0.006, seg: 16 })), 0xa8865a, at, NO, size, { ...LEATHER, bone, fine: true });
    }
  }
}

/** Sandals with straps, boots, and plates for the shins. */
function feet(b: Builder, l: Look): void {
  const thick = limb(l.wide), pants = dressed(l).legs === 'pants', dark = shade(BROWN, 0.8);
  for (const s of [1, -1]) {
    const at: V3 = [LEG_X * s, 0, 0], size: V3 = [thick * s, 1, thick], foot = s > 0 ? B.footL : B.footR, skin = legSkin(s);
    if (pants) {
      const fur = l.armor === 'fur', col = l.armor === 'robe' ? shade(BROWN, 0.7) : fur ? shade(BROWN, 0.9) : shade(l.tunic, 0.45);
      b.add(tube('boot', () => over(LEG, 0.085, 0.33, (y) => 0.02 + 0.006 * soft(y, 0.28, 0.33), { rings: 14, seg: 20, bump: (u, a) => 0.0035 * Math.sin(u * 26 + a) * (1 - soft(u, 0.3, 0.7)) })), col, at, NO, size, { ...LEATHER, skin });
      b.add(band('boottop', () => ({ on: legTube(false), lo: () => legAt(0.312), hi: () => legAt(fur ? 0.352 : 0.336), out: [0.022, 0.022], thick: fur ? 0.018 : 0.009, seg: 20 })), fur ? shade(l.armorColor, 1.15) : l.trim, at, NO, size, { ...(fur ? FUR : l.armor === 'robe' || l.armor === 'scales' ? GOLD : LEATHER), skin });
      if (fur) for (const [i, y] of [0.13, 0.18, 0.23, 0.28].entries()) b.add(band(`cross${i}`, () => ({ on: legTube(false), lo: (a) => legAt(y + 0.018 * Math.sin(a + i * Math.PI)), hi: (a) => legAt(y + 0.018 * Math.sin(a + i * Math.PI) + 0.013), out: [0.0215, 0.0215], thick: 0.006, seg: 18 })), 0x9a7a50, at, NO, size, { ...LEATHER, skin, fine: i % 2 === 1 });
      else b.add(band('bootstrap', () => ({ on: legTube(false), lo: () => legAt(0.12), hi: () => legAt(0.142), out: [0.0215, 0.0215], thick: 0.006, seg: 18 })), l.trim, at, NO, size, { ...LEATHER, skin });
      continue;
    }
    // Straps over the foot. The foot is a tube from the heel to the toes, so a strap is a ring around it.
    const f = FOOT;
    for (const [i, [t0, t1]] of ([[0.79, 0.86], [0.62, 0.69], [0.45, 0.52], [0.27, 0.36]] as const).entries()) b.add(band(`strap${i}`, () => ({ on: f, lo: () => t0, hi: () => t1, out: [0.001, 0.001], thick: 0.0065, seg: 18, arc: [-1.95, 1.95] })), dark, at, [0, 0.09 * s, 0], [s, 1, 1], { ...LEATHER, bone: foot });
    b.add(band('ridge', () => ({ on: f, lo: () => 0.27, hi: () => 0.86, out: [0.004, 0.004], thick: 0.006, seg: 4, arc: [-0.2, 0.2] })), dark, at, [0, 0.09 * s, 0], [s, 1, 1], { ...LEATHER, bone: foot, fine: true });
    b.add(tube('heel', () => ({ knots: [{ p: [0, 0.02, -0.024], side: 0.046, front: 0.02, back: 0.072 }, { p: [0, 0.06, -0.02], side: 0.0455, front: 0.02, back: 0.069 }, { p: [0, 0.1, -0.012], side: 0.044, front: 0.03, back: 0.0565 }], rings: 5, seg: 14, arc: [Math.PI / 2 - 0.15, Math.PI * 1.5 + 0.15] })), dark, at, NO, [s, 1, 1], { ...LEATHER, bone: foot });
    const high = l.armor === 'muscle' || l.armor === 'plate';
    for (const [i, y] of (high ? [0.105] : [0.105, 0.155, 0.205, 0.255]).entries()) b.add(band(`ankle${i}`, () => ({ on: legTube(false), lo: (a) => legAt(y + 0.011 * Math.cos(a) * (i % 2 ? 1 : -1)), hi: (a) => legAt(y + 0.011 * Math.cos(a) * (i % 2 ? 1 : -1) + 0.0135), out: [0.0015, 0.0015], thick: 0.006, seg: 20 })), dark, at, NO, size, { ...LEATHER, skin });
    if (high) {
      const m = l.armor === 'muscle' ? GOLD : STEEL, shin = s > 0 ? B.shinL : B.shinR;
      b.add(tube('greave', () => over(LEG, 0.12, 0.548, (y) => 0.011 + 0.006 * hill(y - 0.545, 0.03) + 0.006 * hill(y - 0.12, 0.02), { rings: 26, seg: 22, arc: [-2.35, 2.35], bump: (u, a) => { const y = 0.12 + u * 0.428, q = Math.abs(away(a, 0)); return 0.007 * hill(q, 0.12) * (1 - soft(y, 0.4, 0.46)) * soft(y, 0.14, 0.18) + 0.013 * hill(q, 0.45) * hill(y - 0.503, 0.026) + 0.006 * hill(q - 1.4, 0.5) * hill(y - 0.34, 0.06); } })), l.armorColor, at, NO, size, { ...m, bone: shin });
      for (const y of [0.118, 0.44]) b.add(band(`greave${y}`, () => ({ on: legTube(false), lo: () => legAt(y), hi: () => legAt(y + 0.014), out: [0.014, 0.013], thick: 0.006, seg: 18, arc: [-2.35, 2.35] })), l.trim, at, NO, size, { ...GOLD, bone: shin });
    }
  }
}
