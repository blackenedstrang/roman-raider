import * as THREE from 'three';
import { CLOTH, FUR, GOLD, HAIR, LEATHER, MAIL, shade, STEEL } from './body';
import { ball, type Builder, cone, crisp, cube, disc, gem, gown, half, hill, K, loop, once, ring, rod, sheet, soft, solid, steps, tube, type Finish, type V3 } from './build';
import { stud } from './armor';
import type { Look } from './look';

const NO: V3 = [0, 0, 0], BONE: Finish = { rough: 0.5, kind: K.leather }, BLACK = 0x120c0a;
const lin = (c: number): V3 => { const q = new THREE.Color(c); return [q.r, q.g, q.b]; };
/** A horn, a tusk, or a claw along a line, thinner and thinner. */
const horn = (key: string, line: readonly V3[], r: number, rings = 14) => tube(key, () => ({ knots: line.map((p, i) => { const q = r * (1 - i / (line.length - 1)) ** 0.75 + 0.002; return { p, side: q, front: q }; }), rings, seg: 10, front: [0, 0, 1], bump: (t) => 0.06 * r * Math.sin(t * 60) * (1 - t) }));
/** The bowl of a helmet: a line from the edge to the top. */
const bowl = (key: string, line: readonly (readonly [number, number])[], bump: (a: number, y: number) => number = () => 0) => gown(`bowl${key}`, line, 1.13, 32, bump);
const BOWL: [number, number][] = [[0.148, 0.03], [0.153, 0.03], [0.156, 0.06], [0.153, 0.1], [0.142, 0.14], [0.121, 0.175], [0.09, 0.201], [0.05, 0.216], [0.001, 0.222]];
/** A plate next to the cheek. It leaves the eye and the mouth free. */
const cheek = () => sheet('cheek', 10, 12, (u, v) => { const y = 0.045 - v * 0.185, wide = 0.47 - 0.1 * v - 0.13 * hill(v - 0.36, 0.13) + 0.05 * hill(v - 0.72, 0.16) - 0.3 * soft(v, 0.86, 1), a = 1.18 + 0.02 * v - u * wide * (u < 0 ? 0.92 : 1), r = 1 - 0.2 * v * v; return [Math.sin(a) * 0.1525 * r, y, Math.cos(a) * 0.163 * (1 - 0.06 * v) + 0.006 + 0.01 * v]; });
const cheekRim = () => tube('cheekrim', () => ({ knots: Array.from({ length: 14 }, (_, i) => { const v = i / 13, y = 0.045 - v * 0.185, wide = 0.47 - 0.1 * v - 0.13 * hill(v - 0.36, 0.13) + 0.05 * hill(v - 0.72, 0.16) - 0.3 * soft(v, 0.86, 1), a = 1.18 + 0.02 * v - wide, r = 1 - 0.2 * v * v; return { p: [Math.sin(a) * 0.1535 * r, y, Math.cos(a) * 0.164 * (1 - 0.06 * v) + 0.0065 + 0.01 * v] as V3, side: 0.0045, front: 0.0045 }; }), rings: 18, seg: 6, front: [1, 0, 0] }));
/** The plate behind the neck. */
const guard = () => sheet('guard', 18, 6, (u, v) => { const a = Math.PI - u * 1.42, r = 0.15 + 0.012 * v + 0.082 * soft(v, 0.35, 1) * (1 - 0.35 * u * u); return [Math.sin(a) * r, 0.04 - 0.085 * v - 0.055 * soft(v, 0.3, 1) - 0.005 * Math.sin(v * 22), Math.cos(a) * r * 1.13]; });
/** Horse hair in a line, from the front to the back. */
const brush = (tall: number) => once(`brush${tall}`, () => {
  const n = steps(34, 14), pos: number[] = [], tint: number[] = [], idx: number[] = [], line = [[-0.015, 0], [-0.028, 0.55], [-0.022, 0.9], [0, 1], [0.022, 0.9], [0.028, 0.55], [0.015, 0]] as const, w = line.length;
  for (let i = 0; i <= n; i++) { const t = i / n, a = 1.12 - t * 3.15, inner = 0.222 + 0.012 * Math.sin(t * Math.PI), high = 0.088 * tall * (0.55 + 0.45 * Math.sin(Math.min(1, t * 1.6 + 0.2) * Math.PI * 0.5)) * (1 - 0.35 * soft(t, 0.7, 1)) + 0.006 * Math.sin(i * 2.4) + 0.004 * Math.sin(i * 5.1); for (const [x, h] of line) { const r = inner + h * high; pos.push(x + 0.002 * Math.sin(i * 1.7 + h * 9), Math.cos(a) * r, Math.sin(a) * r * 1.1); const k = (0.5 + 0.5 * h) * (0.86 + 0.14 * Math.sin(i * 2.1)); tint.push(k, k, k); } }
  for (let i = 0; i < n; i++) for (let j = 0; j < w - 1; j++) { const p = i * w + j; idx.push(p, p + 1, p + w, p + 1, p + w + 1, p + w); }
  for (const e of [0, n]) for (let j = 1; j < w - 1; j++) { const p = e * w; if (e) idx.push(p, p + j, p + j + 1); else idx.push(p, p + j + 1, p + j); }
  return solid(pos, idx, 0, 0, tint);
});
const rail = () => tube('rail', () => ({ knots: Array.from({ length: 9 }, (_, i) => { const a = 1.05 - (i / 8) * 2.75; return { p: [0, Math.cos(a) * 0.224, Math.sin(a) * 0.246] as V3, side: 0.012, front: 0.011 }; }), rings: 18, seg: 6, front: [1, 0, 0] }));
/** One feather. It goes up and is seen from both sides. */
const feather = () => sheet('feather', 4, 8, (u, v) => { const t = 1 - v; return [u * (0.018 + 0.2 * Math.sin(Math.min(1, t * 1.12 + 0.06) * Math.PI) ** 0.7) * (1 - 0.2 * t), t, 0.05 * Math.abs(u) - 0.18 * t * t]; });
const jewel = () => crisp(gem());

/** Puts the helmet on a head with its middle at the height 0. */
export function helmet(b: Builder, l: Look): void {
  const c = l.helmetColor, t = l.trim, mirror = (f: (s: number) => void) => { f(1); f(-1); };
  const dome = (f: Finish = STEEL, color = c, grow = 1) => b.add(bowl('plain', BOWL), color, [0, 0, -0.008], [-0.04, 0, 0], [grow, grow, grow], f);
  const cheeks = (f: Finish = STEEL) => mirror((s) => { b.add(cheek(), c, NO, NO, [s, 1, 1], f); b.add(cheekRim(), t, NO, NO, [s, 1, 1], { ...GOLD, fine: true }); for (const [x, y, z] of [[0.133, 0.015, 0.092], [0.122, -0.06, 0.1]] as const) b.add(stud(), t, [x * s, y, z], [0.6, 0, -1.1 * s], 0.011, { ...GOLD, fine: true }); });
  const neck = (f: Finish = STEEL) => { b.add(guard(), c, [0, 0, -0.008], NO, 1, f); };
  const brow = (f: Finish = GOLD, color = t) => b.add(gown('browband', [[0.152, 0.03], [0.1605, 0.031], [0.163, 0.041], [0.1615, 0.052], [0.155, 0.054]], 1.13, 32), color, [0, 0, -0.008], [-0.04, 0, 0], 1, f);
  const crest = (across: boolean, tall = 1) => { b.add(rail(), t, [0, 0, -0.008], [0, across ? Math.PI / 2 : 0, 0], across ? [1, 1, 0.92] : 1, GOLD); b.add(brush(tall), l.crest, [0, 0, across ? -0.008 : -0.008], [0, across ? Math.PI / 2 : 0, 0], across ? [1.25, 1, 0.92] : 1, HAIR); };
  switch (l.helmet) {
    case 'legion': case 'centurion':
      // The steel eyebrows, the bar in front, and the ribs at the back are like on real helmets from Gaul.
      b.add(bowl('gallic', BOWL, (a, y) => 0.0045 * hill(Math.abs(a > Math.PI ? a - Math.PI * 2 : a) - 0.5, 0.42) * hill(y - 0.1 - 0.02 * Math.cos(a * 6), 0.012) + 0.003 * Math.sin(y * 190) * hill(a - Math.PI, 0.9) * (1 - soft(y, 0.08, 0.1))), c, [0, 0, -0.008], [-0.04, 0, 0], 1, STEEL);
      neck(); cheeks(); brow(); b.add(tube('peak', () => ({ knots: Array.from({ length: 9 }, (_, i) => { const a = -1.35 + (i / 8) * 2.7; return { p: [Math.sin(a) * 0.164, 0.062, Math.cos(a) * 0.2 - 0.012] as V3, side: 0.006, front: 0.013 }; }), rings: 18, seg: 8, front: [0, 0, 1], caps: [true, true] })), c, NO, NO, 1, STEEL);
      mirror((s) => b.add(sheet('earplate', 6, 3, (u, v) => { const a = 1.62 + u * 0.36; return [Math.sin(a) * (0.155 + v * 0.022), 0.034 - v * 0.006 + 0.014 * (1 - u * u), Math.cos(a) * (0.17 + v * 0.02)]; }), t, NO, NO, [s, 1, 1], { ...GOLD, fine: true }));
      for (const a of [-0.95, -0.45, 0.45, 0.95, 2.4, 3.14, 3.88]) b.add(stud(), t, [Math.sin(a) * 0.1615, 0.043 + Math.cos(a) * 0.007, Math.cos(a) * 0.182 - 0.008], [Math.PI / 2 * Math.cos(a), 0, -Math.PI / 2 * Math.sin(a)], 0.0085, { ...GOLD, fine: true });
      if (l.helmet === 'centurion') crest(true, 1.15); else if (l.crest >= 0) crest(false, 1.25); else { b.add(rod(0.6, 10), t, [0, 0.226, -0.012], NO, [0.019, 0.026, 0.019], GOLD); b.add(ball(10, 8), t, [0, 0.247, -0.012], NO, 0.0165, GOLD); }
      break;
    case 'corinth': {
      b.add(bowl('corinth', [[0.146, 0.03], [0.156, 0.03], [0.163, 0.05], [0.161, 0.1], [0.15, 0.145], [0.129, 0.183], [0.096, 0.211], [0.05, 0.228], [0.001, 0.234]], (a, y) => 0.004 * hill(y - 0.062 - 0.014 * Math.cos(a * 2), 0.01) * hill(Math.min(a, Math.PI * 2 - a), 1.2)), c, [0, 0, -0.006], NO, [1, 1, 1.02], GOLD);
      // Each half goes from the slit in front to the back of the neck. The slit is wide at the eyes.
      const slit = (y: number) => 0.13 + 0.5 * soft(y, -0.012, 0.008) * (1 - soft(y, 0.036, 0.052)) - 0.03 * soft(-y, 0.12, 0.2);
      mirror((s) => { b.add(sheet('corinthface', 22, 26, (u, v) => { const y = 0.062 - v * 0.262 + 0.035 * soft(u, 0.1, 1) * soft(v, 0.7, 1), a0 = slit(y), a = a0 + (Math.PI + 0.02 - a0) * (0.5 - u * -0.5) ** 1.35, front = 1 - soft(a, 0.4, 1.5), low = soft(v, 0.72, 1) * soft(a, 1.0, 2.2) * 0.05 - 0.028 * hill(v - 0.62, 0.22) * soft(a, 0.9, 2); return [Math.sin(a) * (0.163 + low - 0.022 * front * soft(v, 0.4, 1)), y, Math.cos(a) * (0.168 + low + 0.03 * front) - 0.004]; }), c, NO, NO, [s, 1, 1], GOLD); });
      b.add(tube('nasal', () => ({ knots: [{ p: [0, -0.066, 0.2], side: 0.012, front: 0.006 }, { p: [0, -0.03, 0.2], side: 0.017, front: 0.008 }, { p: [0, 0.02, 0.19], side: 0.012, front: 0.007 }, { p: [0, 0.066, 0.176], side: 0.024, front: 0.006 }], rings: 8, seg: 8, caps: [true, true] })), c, NO, NO, 1, GOLD);
      mirror((s) => b.add(tube('eyerim', () => ({ knots: [{ p: [0.026, 0.05, 0.184], side: 0.005, front: 0.006 }, { p: [0.06, 0.058, 0.176], side: 0.006, front: 0.008 }, { p: [0.098, 0.05, 0.152], side: 0.005, front: 0.006 }, { p: [0.116, 0.03, 0.134], side: 0.003, front: 0.004 }], rings: 10, seg: 7, front: [0, 1, 0] })), t, NO, NO, [s, 1, 1], GOLD));
      crest(false, 1.5); break;
    }
    case 'gladiator':
      dome(GOLD, c, 1.05); b.add(gown('brim', [[0.15, 0.028], [0.215, 0.012], [0.252, 0.006], [0.255, 0.013], [0.215, 0.022], [0.152, 0.046]], 1.12, 40, (a) => 0.02 * Math.cos(a) ** 2), c, NO, [0.03, 0, 0], 1, GOLD);
      b.add(gown('visor', [[0.128, -0.15], [0.14, -0.15], [0.158, -0.1], [0.164, -0.04], [0.162, 0.03]], 1.14, 34), shade(c, 0.94), [0, 0, 0.008], NO, 1, GOLD);
      // Many little holes in front of the eyes.
      for (let r = 0; r < 5; r++) for (let i = -4; i <= 4; i++) if (i) { const a = i * 0.19 + (i > 0 ? 0.03 : -0.03) + (r % 2) * 0.0, y = 0.012 - r * 0.0215; b.add(disc(8), BLACK, [Math.sin(a) * 0.1655, y, Math.cos(a) * 0.19 + 0.008], [Math.PI / 2, 0, -a], [0.0078, 0.003, 0.0078], { rough: 1 }); }
      b.add(tube('visorbar', () => ({ knots: [{ p: [0, -0.15, 0.162], side: 0.008, front: 0.006 }, { p: [0, -0.05, 0.199], side: 0.009, front: 0.009 }, { p: [0, 0.03, 0.2], side: 0.012, front: 0.008 }], rings: 8, seg: 7 })), t, NO, NO, 1, GOLD);
      b.add(brush(1.7), l.crest, [0, 0.005, -0.006], NO, [1.2, 1, 1], HAIR); b.add(rail(), t, [0, 0.008, -0.006], NO, 1.02, GOLD);
      mirror((s) => { b.add(ring(0.2), t, [0.166 * s, 0.05, 0], [0, Math.PI / 2, 0], 0.022, GOLD); b.add(feather(), l.crest, [0.17 * s, 0.05, -0.01], [-0.25, Math.PI / 2 * s, 0], [0.15, 0.24, 0.15], HAIR); }); break;
    case 'horned':
      b.add(bowl('ribs', BOWL, (a) => 0.007 * (hill(a, 0.12) + hill(a - Math.PI, 0.12) + hill(a - Math.PI * 2, 0.12) + hill(a - Math.PI / 2, 0.12) + hill(a - Math.PI * 1.5, 0.12))), c, [0, 0, -0.008], [-0.04, 0, 0], 1, STEEL); brow();
      b.add(gown('aventail', [[0.15, -0.13], [0.176, -0.135], [0.168, -0.09], [0.158, -0.03], [0.153, 0.036]], 1.13, 30, (a, y) => (y < 0.0 ? 0.004 * Math.cos(a * 10) : 0) - 0.2 * soft(Math.cos(a), 0.12, 0.3) * 0), shade(c, 0.8), [0, 0, -0.024], NO, [1, 1, 0.82], MAIL);
      // Guards over the eyes and the nose.
      mirror((s) => b.add(tube('eyeguard', () => ({ knots: [{ p: [0.006, 0.046, 0.186], side: 0.006, front: 0.008 }, { p: [0.05, 0.062, 0.18], side: 0.007, front: 0.0105 }, { p: [0.092, 0.05, 0.154], side: 0.006, front: 0.009 }, { p: [0.116, 0.016, 0.128], side: 0.005, front: 0.006 }], rings: 12, seg: 7, front: [0, 1, 0] })), t, NO, NO, [s, 1, 1], GOLD)); b.add(tube('noseguard', () => ({ knots: [{ p: [0, -0.05, 0.196], side: 0.01, front: 0.005 }, { p: [0, -0.02, 0.194], side: 0.013, front: 0.007 }, { p: [0, 0.05, 0.176], side: 0.014, front: 0.007 }], rings: 7, seg: 8, caps: [true, true] })), t, NO, NO, 1, GOLD);
      mirror((s) => { b.add(horn('bullhorn', [[0.135, 0.105, 0], [0.2, 0.125, 0.002], [0.262, 0.165, 0.01], [0.29, 0.235, 0.022], [0.278, 0.315, 0.035]], 0.041, 18), 0xe6d8bc, NO, NO, [s, 1, 1], BONE); b.add(ring(0.24), t, [0.158 * s, 0.113, 0], [0, Math.PI / 2, 0.3 * s], [0.043, 0.043, 0.05], GOLD); b.add(ring(0.2), t, [0.215 * s, 0.132, 0.004], [0, Math.PI / 2, 0.45 * s], 0.036, { ...GOLD, fine: true }); }); break;
    case 'winged':
      dome(GOLD); cheeks(GOLD); neck(GOLD); brow(); b.add(jewel(), 0x2a5fd0, [0, 0.075, 0.186], [-0.3, 0, 0], [0.018, 0.024, 0.01], { rough: 0.1, glow: 0.3 });
      mirror((s) => { b.add(ball(10, 8), t, [0.16 * s, 0.07, 0.02], NO, [0.016, 0.034, 0.034], GOLD); for (let row = 0; row < 2; row++) for (let i = 0; i < 6 - row; i++) b.add(feather(), i % 2 ? 0xffffff : 0xe2e8f2, [(0.166 + row * 0.008) * s, 0.06 + i * 0.012, 0.012 - i * 0.012], [-0.35 - i * 0.2 - row * 0.1, Math.PI / 2 * s, 0], [0.17, (row ? 0.17 : 0.28) - i * 0.016, 0.12], { rough: 0.85, kind: K.hair }); }); break;
    case 'crown': {
      const g: Finish = { ...GOLD, glow: 0.05 }, gold = 0xf2c14a;
      b.add(gown('crownband', [[0.146, 0.084], [0.156, 0.083], [0.159, 0.09], [0.1555, 0.098], [0.1575, 0.122], [0.1605, 0.13], [0.157, 0.137], [0.148, 0.136]], 1.12, 40), gold, [0, 0.004, -0.008], [-0.07, 0, 0], 1.035, g);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2, x = Math.sin(a) * 0.162, z = Math.cos(a) * 0.182 - 0.01, y = 0.137 + Math.cos(a) * 0.01, tilt: V3 = [0.12 * Math.cos(a), a, -0.12 * Math.sin(a)];
        // A big point like a lily and a small one with a pearl.
        b.add(sheet('lily', 8, 8, (u, v) => { const q = 1 - v; return [u * (0.012 + 0.03 * hill(q - 0.42, 0.2) + 0.012 * (1 - q)) * (1 - soft(q, 0.75, 1)), q * 0.085, 0.006 * (1 - u * u)]; }), gold, [x, y, z], tilt, 1, g);
        b.add(ball(8, 6), 0xf6f0e4, [Math.sin(a) * 0.17, y + 0.09, Math.cos(a) * 0.19 - 0.01], NO, 0.0085, { rough: 0.2 });
        const e = a + Math.PI / 8; b.add(cone(5), gold, [Math.sin(e) * 0.162, 0.157 + Math.cos(e) * 0.01, Math.cos(e) * 0.182 - 0.01], NO, [0.011, 0.045, 0.011], g); b.add(ball(7, 5), 0xf6f0e4, [Math.sin(e) * 0.162, 0.182 + Math.cos(e) * 0.01, Math.cos(e) * 0.182 - 0.01], NO, 0.0075, { rough: 0.2, fine: true });
        b.add(jewel(), i % 2 ? 0xc01826 : 0x2050c8, [Math.sin(a) * 0.1655, 0.114 + Math.cos(a) * 0.01, Math.cos(a) * 0.1855 - 0.009], [0, a, 0], [0.0145, 0.0165, 0.008], { rough: 0.08, glow: 0.35 }); b.add(loop(0.24), gold, [Math.sin(a) * 0.1645, 0.114 + Math.cos(a) * 0.01, Math.cos(a) * 0.1845 - 0.009], [0, a, 0], [0.016, 0.018, 0.012], { ...g, fine: true });
      } break;
    }
    case 'laurel':
      b.add(gown('twig', [[0.158, 0.085], [0.164, 0.088], [0.158, 0.092]], 1.12, 30), shade(c, 0.7), [0, 0, -0.008], [-0.06, 0, 0], 1, GOLD);
      mirror((s) => { for (let i = 0; i < (b.low ? 7 : 13); i++) for (const v of [-1, 1]) { const a = 0.16 + (i / (b.low ? 7 : 13)) * 2.8; b.add(sheet('laurel', 4, 6, (u, w) => [u * 0.016 * Math.sin(Math.min(1, w * 0.92 + 0.08) * Math.PI) ** 0.8, w * 0.06, 0.008 * (1 - u * u) + 0.012 * w]), i % 2 ? c : shade(c, 0.82), [Math.sin(a) * 0.162 * s, 0.09 + v * 0.007 + Math.cos(a) * 0.01, Math.cos(a) * 0.181 - 0.008], [0, a * s, (1.05 - v * 0.42) * s], 1, GOLD); } }); break;
    case 'wolf': case 'lion': {
      const lion = l.helmet === 'lion', dark = shade(c, 0.6), pale = shade(c, 1.35);
      // The skin of the animal: its head is on top, and its upper teeth are over the forehead.
      b.add(tube('beast', () => ({ knots: [{ p: [0, 0.105, 0.305], side: 0.026, front: 0.018, back: 0.014 }, { p: [0, 0.114, 0.29], side: 0.042, front: 0.03, back: 0.024 }, { p: [0, 0.125, 0.235], side: 0.052, front: 0.042, back: 0.035 }, { p: [0, 0.138, 0.175], side: 0.068, front: 0.06, back: 0.045 }, { p: [0, 0.128, 0.105], side: 0.128, front: 0.1, back: 0.07 }, { p: [0, 0.085, 0.02], side: 0.166, front: 0.15, back: 0.1 }, { p: [0, 0.03, -0.09], side: 0.17, front: 0.182, back: 0.13 }, { p: [0, -0.05, -0.155], side: 0.14, front: 0.15, back: 0.09 }, { p: [0, -0.15, -0.175], side: 0.12, front: 0.07, back: 0.06 }], rings: 34, seg: 26, front: [0, 1, 0], caps: [true, true], bump: (u, a) => 0.01 * hill(u - 0.42, 0.05) * hill(Math.abs(a > Math.PI ? a - Math.PI * 2 : a) - 0.75, 0.35) - 0.008 * hill(u - 0.34, 0.05) * hill(Math.abs(a > Math.PI ? a - Math.PI * 2 : a) - 0.9, 0.3) + 0.004 * Math.sin(a * 7 + u * 30) * soft(u, 0.45, 0.6), tint: (u, a) => { const k = 1 - 0.35 * hill(u - 0.3, 0.12) * hill(Math.cos(a) - 1, 0.4) + 0.25 * soft(-Math.cos(a), 0, 0.6) * (1 - soft(u, 0.3, 0.5)); return [k, k, k]; } })), c, NO, NO, 1, FUR);
      b.add(ball(9, 7), 0x17100e, [0, 0.128, 0.304], NO, [0.022, 0.016, 0.014], { rough: 0.25 });
      mirror((s) => {
        b.add(ball(9, 7), lion ? 0xe8a020 : 0xf0b428, [0.066 * s, 0.178, 0.158], NO, [0.0145, 0.014, 0.0125], { rough: 0.1, glow: 0.35 }); b.add(ball(6, 5), BLACK, [0.069 * s, 0.179, 0.1675], NO, [0.006, 0.009, 0.005], { rough: 0.1 });
        b.add(tube('beastbrow', () => ({ knots: [{ p: [0.03, 0.184, 0.172], side: 0.006, front: 0.008 }, { p: [0.065, 0.2, 0.156], side: 0.01, front: 0.011 }, { p: [0.095, 0.196, 0.12], side: 0.006, front: 0.007 }], rings: 7, seg: 7, front: [0, 1, 0] })), dark, NO, NO, [s, 1, 1], FUR);
        const ear = lion ? [0.036, 0.055, 0.02] as const : [0.036, 0.1, 0.022] as const; b.add(lion ? ball(10, 8) : cone(9), c, [0.108 * s, lion ? 0.225 : 0.258, 0.03], [-0.15, 0.25 * s, -0.3 * s], ear, FUR); b.add(lion ? ball(8, 6) : cone(7), shade(c, 0.45), [0.108 * s, lion ? 0.225 : 0.25, 0.044], [-0.15, 0.25 * s, -0.3 * s], [ear[0] * 0.62, ear[1] * 0.75, ear[2] * 0.7], FUR);
        // Teeth.
        b.add(horn('fang', [[0, 0, 0], [0.001, -0.022, 0.003], [0, -0.045, -0.001]], 0.0085, 5), 0xf4ecd8, [0.03 * s, 0.098, 0.268], NO, 1, { rough: 0.3 }); for (let i = 0; i < 5; i++) b.add(cone(5), 0xf4ecd8, [(0.04 + i * 0.013) * s, 0.092 - i * 0.004, 0.24 - i * 0.026], [Math.PI, 0, 0], [0.006, 0.022, 0.006], { rough: 0.3, fine: true });
        // The legs of the skin hang over the shoulders and meet in front.
        b.add(tube('paw', () => ({ knots: [{ p: [0.055, -0.3, 0.165], side: 0.026, front: 0.016 }, { p: [0.075, -0.255, 0.168], side: 0.028, front: 0.017 }, { p: [0.115, -0.2, 0.14], side: 0.034, front: 0.017 }, { p: [0.15, -0.14, 0.05], side: 0.045, front: 0.02 }, { p: [0.14, -0.08, -0.06], side: 0.06, front: 0.03 }], rings: 14, seg: 9, caps: [true, true] })), pale, NO, NO, [s, 1, 1], FUR);
        for (let i = -1; i <= 1; i++) b.add(cone(5), 0x2a1d16, [(0.055 + i * 0.014) * s, -0.325, 0.172], [Math.PI - 0.3, 0, 0], [0.0055, 0.026, 0.0055], { rough: 0.3, fine: true });
      });
      if (lion) for (let row = 0; row < 2; row++) for (let i = 0; i < (b.low ? 12 : 22); i++) { const a = ((i + row / 2) / (b.low ? 12 : 22)) * Math.PI * 2; b.add(tube('lock', () => ({ knots: [{ p: [0, 0, 0], side: 0.03, front: 0.018 }, { p: [0, 0.06, -0.012], side: 0.032, front: 0.018 }, { p: [0.006, 0.12, -0.035], side: 0.02, front: 0.012 }, { p: [0.002, 0.17, -0.075], side: 0.003, front: 0.003 }], rings: 6, seg: 6, front: [0, 0, 1] })), [l.crest, shade(l.crest, 0.72), shade(l.crest, 1.25)][(i + row) % 3]!, [Math.sin(a) * 0.145, 0.065 + Math.cos(a) * 0.125, 0.055 - row * 0.07], [0.25 + row * 0.2, 0, -a], [1.15, 0.92 - 0.1 * Math.cos(a), 1.1], FUR); }
      break;
    }
    case 'nemes': {
      const A = lin(c), Z = lin(0xe8b53c), stripe = (q: number): V3 => (q - Math.floor(q) < 0.42 ? Z : A), f: Finish = { rough: 0.55, kind: K.cloth };
      b.add(gown('nemesband', [[0.146, 0.056], [0.158, 0.056], [0.161, 0.068], [0.157, 0.082]], 1.12, 32), 0xe8b53c, [0, 0, -0.008], NO, 1, GOLD);
      b.add(tube(`nemes${c}`, () => ({ knots: [{ p: [0, 0.075, -0.008], side: 0.158, front: 0.177 }, { p: [0, 0.12, -0.012], side: 0.16, front: 0.174, back: 0.184 }, { p: [0, 0.165, -0.014], side: 0.142, front: 0.146, back: 0.166 }, { p: [0, 0.198, -0.014], side: 0.1, front: 0.1, back: 0.115 }, { p: [0, 0.212, -0.014], side: 0.002, front: 0.002 }], rings: 18, seg: 48, tint: (_u, a) => stripe((a / Math.PI) * 13) })), 0xffffff, NO, NO, 1, f);
      // The two cloths fall next to the face to the chest.
      mirror((s) => b.add(sheet(`lappet${c}`, 10, 26, (u, v) => { const y = 0.13 - v * 0.44, out = 0.045 * hill(v - 0.36, 0.26), a = 1.45 + u * 0.55; if (v < 0.58) return [Math.sin(a) * (0.156 + out + 0.02 * (u + 1) * v), y, Math.cos(a) * 0.12 - 0.02 + 0.06 * v]; const q = (v - 0.58) / 0.42; return [Math.sin(a) * (0.156 + out + 0.02 * (u + 1) * v) * (1 - 0.32 * q) - 0.012 * q, y, Math.cos(a) * 0.12 * (1 - 0.7 * q) - 0.02 + 0.06 * v + 0.085 * q]; }, (_u, v) => stripe(v * 12.5)), 0xffffff, NO, NO, [s, 1, 1], f));
      b.add(sheet(`nemesback${c}`, 14, 16, (u, v) => { const a = Math.PI - u * 1.35, r = 0.165 + 0.025 * Math.sin(v * Math.PI) - 0.08 * soft(v, 0.55, 1); return [Math.sin(a) * r, 0.13 - v * 0.36, Math.cos(a) * r * 1.05 - 0.012]; }, (_u, v) => stripe(v * 10)), 0xffffff, NO, NO, 1, f);
      b.add(tube('cobra', () => ({ knots: [{ p: [0, 0.078, 0.176], side: 0.011, front: 0.007 }, { p: [0, 0.1, 0.19], side: 0.02, front: 0.007 }, { p: [0, 0.128, 0.198], side: 0.023, front: 0.007 }, { p: [0, 0.15, 0.196], side: 0.012, front: 0.008 }, { p: [0, 0.158, 0.212], side: 0.009, front: 0.008 }, { p: [0, 0.153, 0.228], side: 0.004, front: 0.004 }], rings: 16, seg: 9, front: [0, 0, 1], caps: [true, true] })), 0xf2c14a, NO, NO, 1, GOLD); break;
    }
    case 'turban':
      b.add(half(), shade(c, 0.8), [0, 0.07, -0.01], NO, [0.15, 0.13, 0.165], CLOTH);
      // Long cloths go around the head, one over the other.
      for (let i = 0; i < 7; i++) { const tilt = [0.2, -0.24, 0.1, -0.1, 0.3, -0.32, 0.04][i]!, y = [0.082, 0.085, 0.118, 0.125, 0.15, 0.152, 0.182][i]!, r = [0.15, 0.15, 0.146, 0.142, 0.115, 0.112, 0.075][i]!; b.add(tube('wrap', () => ({ knots: Array.from({ length: 17 }, (_, j) => { const a = (j / 16) * Math.PI * 2; return { p: [Math.sin(a), 0, Math.cos(a)] as V3, side: 0.2, front: 0.26 }; }), rings: 34, seg: 9, front: [0, 1, 0], bump: (u, a) => 0.022 * Math.sin(a * 4 + u * 24) })), i % 2 ? c : shade(c, 0.88), [0, y, -0.012], [tilt * 0.5, i * 0.7, tilt], [r, 0.145, r * 1.1], CLOTH); }
      b.add(jewel(), 0xc01838, [0, 0.128, 0.188], [-0.2, 0, 0], [0.021, 0.028, 0.012], { rough: 0.08, glow: 0.35 }); b.add(loop(0.2), t, [0, 0.128, 0.186], [-0.2, 0, 0], [0.025, 0.032, 0.02], GOLD);
      for (let i = -1; i <= 1; i++) b.add(feather(), l.crest, [i * 0.012, 0.15, 0.18], [-0.15 - Math.abs(i) * 0.1, 0, -i * 0.28], [0.16, 0.2 - Math.abs(i) * 0.04, 0.2], { rough: 0.9, kind: K.hair });
      b.add(sheet('tail', 5, 9, (u, v) => [u * (0.03 + 0.012 * v), 0.05 - v * 0.24, -0.185 - 0.03 * Math.sin(v * 3) + 0.006 * Math.cos(u * 5)]), c, [0.05, 0, 0], NO, 1, CLOTH); break;
    case 'cone':
      b.add(bowl('spitz', [[0.147, 0.03], [0.155, 0.03], [0.157, 0.07], [0.15, 0.12], [0.13, 0.17], [0.1, 0.215], [0.066, 0.256], [0.034, 0.295], [0.013, 0.33], [0.009, 0.352], [0.001, 0.36]], (a, y) => 0.0035 * Math.cos(a * 12) * (1 - soft(y, 0.2, 0.32)) * soft(y, 0.05, 0.08)), c, [0, 0, -0.008], [-0.04, 0, 0], 1, STEEL); brow();
      b.add(sheet('aventail2', 26, 10, (u, v) => { const a = Math.PI - u * 2.05, r = 0.155 + 0.05 * v * v + 0.004 * Math.cos(a * 11) * v; return [Math.sin(a) * r, 0.045 - v * 0.2, Math.cos(a) * r * 1.08 - 0.008]; }), shade(c, 0.75), NO, NO, 1, MAIL);
      b.add(ball(9, 7), t, [0, 0.352, -0.022], NO, 0.014, GOLD); b.add(tube('noseguard2', () => ({ knots: [{ p: [0, -0.045, 0.194], side: 0.011, front: 0.005 }, { p: [0, 0.0, 0.189], side: 0.01, front: 0.006 }, { p: [0, 0.06, 0.177], side: 0.018, front: 0.006 }], rings: 7, seg: 8, caps: [true, true] })), t, NO, NO, 1, GOLD); break;
    case 'hood':
      b.add(tube('hood', () => ({ knots: [{ p: [0, 0.0, 0.118], side: 0.128, front: 0.158, back: 0.15 }, { p: [0, 0.005, 0.09], side: 0.148, front: 0.18, back: 0.168 }, { p: [0, 0.01, 0.01], side: 0.162, front: 0.198, back: 0.185 }, { p: [0, 0.0, -0.08], side: 0.162, front: 0.198, back: 0.185 }, { p: [0, -0.02, -0.155], side: 0.122, front: 0.16, back: 0.15 }, { p: [0, -0.05, -0.205], side: 0.05, front: 0.075, back: 0.075 }, { p: [0, -0.075, -0.235], side: 0.004, front: 0.006 }], rings: 26, seg: 30, front: [0, 1, 0], bump: (u, a) => 0.005 * Math.sin(a * 5 + u * 14) * soft(u, 0.05, 0.2) })), c, NO, [0, Math.PI, 0], [1, 1, -1], CLOTH);
      b.add(ring(0.075), shade(c, 0.75), [0, 0.0, 0.118], NO, [0.13, 0.158, 0.13], CLOTH);
      b.add(gown('hoodcape', [[0.12, -0.32], [0.235, -0.325], [0.238, -0.31], [0.225, -0.27], [0.19, -0.215], [0.15, -0.17], [0.125, -0.12], [0.115, -0.08]], 0.84, 36, (a, y) => 0.009 * Math.cos(a * 9) * (1 - soft(y, -0.3, -0.16))), c, [0, 0, -0.008], NO, 1, CLOTH);
      b.add(ball(8, 6), t, [0, -0.17, 0.118], NO, [0.018, 0.018, 0.01], GOLD); break;
    case 'skull':
      b.add(bowl('skull', BOWL, (a, y) => { const q = Math.min(a, Math.PI * 2 - a); return 0.012 * hill(q - 0.45, 0.3) * hill(y - 0.085, 0.02) - 0.004 * hill(q, 0.06) * soft(y, 0.1, 0.14); }), c, [0, 0, -0.004], [-0.02, 0, 0], 1.06, BONE);
      b.add(tube('jawless', () => ({ knots: [{ p: [0, 0.012, 0.176], side: 0.058, front: 0.02, back: 0.03 }, { p: [0, 0.03, 0.176], side: 0.092, front: 0.022, back: 0.05 }, { p: [0, 0.066, 0.156], side: 0.128, front: 0.036, back: 0.06 }, { p: [0, 0.1, 0.14], side: 0.124, front: 0.044, back: 0.06 }, { p: [0, 0.125, 0.12], side: 0.09, front: 0.036, back: 0.05 }], rings: 14, seg: 24, caps: [true, true], bump: (u, a) => 0.012 * hill(u - 0.72, 0.13) * hill(Math.abs(a > Math.PI ? a - Math.PI * 2 : a) - 0.5, 0.3) })), c, NO, NO, 1, BONE);
      mirror((s) => { b.add(ball(10, 8), 0x140808, [0.05 * s, 0.078, 0.183], [0, 0.2 * s, 0.1 * s], [0.027, 0.0235, 0.014], { rough: 1 }); b.add(ball(7, 5), 0xff3010, [0.05 * s, 0.078, 0.1935], NO, 0.0085, { glow: 3 }); b.add(ball(7, 5), 0x140808, [0.009 * s, 0.042, 0.199], [0, 0, 0.25 * s], [0.006, 0.013, 0.005], { rough: 1 }); b.add(horn('ram', [[0.13, 0.15, 0.0], [0.19, 0.2, -0.02], [0.232, 0.272, -0.045], [0.236, 0.35, -0.03], [0.205, 0.41, 0.01]], 0.04, 18), 0x2a2226, NO, NO, [s, 1, 1], BONE); });
      for (let i = 0; i < 9; i++) b.add(ball(6, 5), shade(c, 1.15), [(i - 4) * 0.0125, 0.003 + Math.abs(i - 4) * 0.0014, 0.193 - (i - 4) ** 2 * 0.0014], NO, [0.0058, 0.0135, 0.0055], { rough: 0.35, fine: true });
      b.add(guard(), c, [0, 0, -0.008], NO, 1, BONE); break;
    case 'dragon':
      b.add(bowl('scaled', BOWL, (a, y) => 0.0045 * Math.abs(Math.sin(a * 11 + (Math.floor(y * 38) % 2) * 1.57)) * (0.4 + 0.6 * Math.abs(Math.sin(y * 119)))), c, [0, 0, -0.008], [-0.04, 0, 0], 1.03, STEEL); neck(); cheeks(); brow();
      b.add(tube('snout', () => ({ knots: [{ p: [0, 0.098, 0.312], side: 0.024, front: 0.014 }, { p: [0, 0.106, 0.298], side: 0.038, front: 0.026 }, { p: [0, 0.112, 0.25], side: 0.044, front: 0.03 }, { p: [0, 0.128, 0.2], side: 0.056, front: 0.042 }, { p: [0, 0.135, 0.14], side: 0.09, front: 0.066 }, { p: [0, 0.13, 0.08], side: 0.11, front: 0.08 }], rings: 24, seg: 18, front: [0, 1, 0], caps: [true, false], bump: (u, a) => 0.0035 * Math.abs(Math.sin(a * 6 + u * 22)) + 0.012 * hill(u - 0.62, 0.1) * hill(Math.abs(a > Math.PI ? a - Math.PI * 2 : a) - 0.7, 0.35) })), c, NO, NO, 1, STEEL);
      for (let i = 0; i < 9; i++) { const a = 0.75 - i * 0.29; b.add(horn('spine', [[0, 0, 0], [0, 0.05, -0.012], [0, 0.1, -0.045]], 0.019, 6), l.crest, [0, Math.cos(a) * 0.218, Math.sin(a) * 0.245 - 0.008], [a * 1.0, 0, 0], [0.7, 1.25 - Math.abs(i - 3) * 0.11, 1.1], { ...GOLD, glow: 0.25 }); }
      mirror((s) => { b.add(ball(9, 7), 0xffb020, [0.058 * s, 0.17, 0.176], NO, [0.014, 0.0125, 0.013], { glow: 1.6, rough: 0.1 }); b.add(ball(6, 5), BLACK, [0.0615 * s, 0.171, 0.1875], NO, [0.0035, 0.01, 0.003]); b.add(ball(6, 5), BLACK, [0.017 * s, 0.121, 0.313], NO, [0.006, 0.005, 0.005]); b.add(horn('dragonhorn', [[0.085, 0.18, 0.02], [0.115, 0.23, -0.04], [0.135, 0.262, -0.125], [0.14, 0.3, -0.21]], 0.027, 14), t, NO, NO, [s, 1, 1], GOLD); b.add(horn('dragonhorn2', [[0.135, 0.09, 0.0], [0.175, 0.105, -0.05], [0.2, 0.135, -0.115]], 0.018, 9), t, NO, NO, [s, 1, 1], GOLD); for (let i = 0; i < 4; i++) b.add(cone(5), 0xf4ecd8, [(0.026 + i * 0.008) * s, 0.082, 0.292 - i * 0.024], [Math.PI, 0, 0], [0.0055, i ? 0.02 : 0.034, 0.0055], { rough: 0.3 }); }); break;
    case 'sun':
      dome({ ...GOLD, glow: 0.08 }); cheeks(GOLD); neck(GOLD); brow({ ...GOLD, glow: 0.1 }, 0xffe08a);
      for (let i = 0; i < 13; i++) { const a = -1.62 + (i / 12) * 3.24, long = i % 2 ? 0.16 : 0.105; b.add(crisp(cone(4)), 0xffd45a, [Math.sin(a) * (0.17 + long / 2), 0.05 + Math.cos(a) * (0.2 + long / 2), -0.01], [0, 0, -a], [0.021, long, 0.009], { ...GOLD, glow: 0.4 }); }
      b.add(gown('halo', [[0.95, 0], [1.05, 0.05], [0.95, 0.1]], 1, 40), 0xffd45a, [0, 0.052, -0.004], [Math.PI / 2, 0, 0], [0.172, 0.12, 0.2], { ...GOLD, glow: 0.2 }); b.add(ball(12, 9), 0xffe08a, [0, 0.085, 0.178], [-0.3, 0, 0], [0.034, 0.034, 0.012], { ...GOLD, glow: 0.5 }); for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; b.add(cone(4), 0xffd45a, [Math.sin(a) * 0.043, 0.085 + Math.cos(a) * 0.043, 0.178 - Math.cos(a) * 0.012], [-0.3, 0, -a], [0.007, 0.026, 0.005], { ...GOLD, glow: 0.4, fine: true }); } break;
    default: break;
  }
  void cube; void LEATHER;
}
