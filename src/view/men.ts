import * as THREE from 'three';
import { ball, Builder, cone, cube, curved, disc, gem, half, lathe, pill, plate, ring, rod } from './build';
import { lookKey, type Look } from './look';

/** Bones of a person. The body looks to +z, and the right hand is at -x. */
export const B = { hips: 0, torso: 1, head: 2, armL: 3, foreL: 4, armR: 5, foreR: 6, legL: 7, shinL: 8, legR: 9, shinR: 10, cape: 11, cape2: 12, weapon: 13, shield: 14 } as const;
export const MAN_BONES: { p: number; at: [number, number, number] }[] = [
  { p: -1, at: [0, 0.95, 0] }, { p: 0, at: [0, 1.0, 0] }, { p: 1, at: [0, 1.56, 0] },
  { p: 1, at: [0.29, 1.45, 0] }, { p: 3, at: [0.31, 1.16, 0] }, { p: 1, at: [-0.29, 1.45, 0] }, { p: 5, at: [-0.31, 1.16, 0] },
  { p: 0, at: [0.12, 0.92, 0] }, { p: 7, at: [0.12, 0.5, 0] }, { p: 0, at: [-0.12, 0.92, 0] }, { p: 9, at: [-0.12, 0.5, 0] },
  { p: 1, at: [0, 1.5, -0.17] }, { p: 11, at: [0, 1.0, -0.22] }, { p: 6, at: [-0.31, 0.88, 0.04] }, { p: 4, at: [0.33, 1.0, 0.06] },
];

const STEEL = { metal: 0.85, rough: 0.34 }, GOLD = { metal: 0.95, rough: 0.28 }, CLOTH = { rough: 0.95 }, LEATHER = { rough: 0.7 };
const shade = (c: number, f: number): number => new THREE.Color(c).multiplyScalar(f).getHex();

const cache = new Map<string, THREE.BufferGeometry>();
export function manGeometry(l: Look): THREE.BufferGeometry {
  const key = lookKey(l);
  let g = cache.get(key);
  if (!g) cache.set(key, (g = build(l)));
  return g;
}

function build(l: Look): THREE.BufferGeometry {
  const b = new Builder(), w = l.wide;
  const leather = 0x5b3620;

  // Legs: skin, sandals with straps, and greaves for heavy armor.
  for (const s of [1, -1]) {
    const leg = s > 0 ? B.legL : B.legR, shin = s > 0 ? B.shinL : B.shinR, x = 0.12 * s;
    const pants = l.armor === 'fur' || l.armor === 'scales' || l.armor === 'robe';
    b.add(pill(2.6), pants ? shade(l.tunic, 0.6) : l.skin, [x, 0.72, 0], [0, 0, 0], [0.092 * w, 0.092, 0.1 * w], { bone: leg });
    b.add(rod(0.72), pants ? shade(l.tunic, 0.6) : l.skin, [x, 0.3, 0], [Math.PI, 0, 0], [0.082 * w, 0.42, 0.085 * w], { bone: shin });
    b.add(ball(10, 8), pants ? shade(l.tunic, 0.6) : l.skin, [x, 0.5, 0.01], [0, 0, 0], 0.086 * w, { bone: shin });
    b.add(cube(), leather, [x, 0.045, 0.05], [0, 0, 0], [0.13, 0.09, 0.3], { bone: shin, ...LEATHER });
    b.add(ball(10, 8), shade(leather, 1.15), [x, 0.07, 0.17], [0, 0, 0], [0.068, 0.055, 0.07], { bone: shin });
    for (const y of [0.14, 0.23, 0.32]) b.add(ring(0.12), leather, [x, y, 0], [Math.PI / 2, 0, 0], [0.079, 0.082, 0.1], { bone: shin });
    if (l.armor === 'muscle' || l.armor === 'plate') b.add(rod(0.86), l.armorColor, [x, 0.3, 0.018], [Math.PI, 0, 0], [0.098, 0.36, 0.1], { bone: shin, ...STEEL });
  }

  // Tunic and belt strips.
  const skirt = lathe('skirt', [[0.19, 0.1], [0.215, 0], [0.26, -0.17], [0.285, -0.33], [0.27, -0.335], [0.17, 0]], 20);
  if (l.armor === 'robe') b.add(lathe('robe', [[0.19, 0.1], [0.22, 0], [0.27, -0.3], [0.33, -0.72], [0.31, -0.73], [0.17, 0]], 20), l.tunic, [0, 0.98, 0], [0, 0, 0], [w, 1, w * 0.9], { bone: B.hips, ...CLOTH });
  else b.add(skirt, l.tunic, [0, 0.98, 0], [0, 0, 0], [w, 1, w * 0.88], { bone: B.hips, ...CLOTH });
  if (l.armor === 'bands' || l.armor === 'muscle' || l.armor === 'plate' || l.armor === 'leather') for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    b.add(cube(), l.armor === 'leather' ? leather : shade(leather, 0.8), [Math.sin(a) * 0.255 * w, 0.82, Math.cos(a) * 0.225 * w], [-0.24 * Math.cos(a), a, 0], [0.085, 0.27, 0.022], { bone: B.hips, ...LEATHER });
    b.add(ball(6, 5), l.trim, [Math.sin(a) * 0.283 * w, 0.72, Math.cos(a) * 0.25 * w], [0, 0, 0], 0.019, { bone: B.hips, ...GOLD });
  }
  b.add(rod(1, 18), leather, [0, 1.0, 0], [0, 0, 0], [0.222 * w, 0.075, 0.195 * w], { bone: B.hips, ...LEATHER });
  b.add(disc(12), l.trim, [0, 1.0, 0.195 * w], [Math.PI / 2, 0, 0], [0.05, 0.025, 0.05], { bone: B.hips, ...GOLD });

  // Body.
  b.bone = B.torso;
  const chest = lathe('chest', [[0.0, -0.02], [0.2, 0], [0.205, 0.12], [0.245, 0.3], [0.265, 0.42], [0.235, 0.5], [0.13, 0.56], [0.08, 0.6], [0, 0.6]], 20);
  const body = (c: number, f: object, grow = 1) => b.add(chest, c, [0, 1.0, 0], [0, 0, 0], [w * grow, 1, 0.8 * w * grow], f);
  if (l.armor === 'none') { body(l.skin, { rough: 0.7 }); b.add(cube(), l.tunic, [0.02, 1.25, 0.0], [0, 0, 0.55], [0.12, 0.62, 0.45 * w], CLOTH); }
  else if (l.armor === 'robe') { body(l.tunic, CLOTH, 1.04); b.add(ring(0.16), l.trim, [0, 1.52, 0], [Math.PI / 2, 0, 0], [0.17 * w, 0.15 * w, 0.2], GOLD); b.add(cube(), l.trim, [0, 1.25, 0.21 * w], [-0.1, 0, 0], [0.1, 0.5, 0.02], GOLD); }
  else if (l.armor === 'fur') {
    body(l.armorColor, CLOTH, 1.05);
    for (let i = 0; i < 26; i++) { const a = i * 2.4, y = 1.47 - (i % 3) * 0.05, r = 0.25 * w; b.add(cone(5), shade(l.armorColor, 0.75 + (i % 4) * 0.13), [Math.sin(a) * r, y, Math.cos(a) * r * 0.85], [2.3 * Math.cos(a), 0, -2.3 * Math.sin(a)], [0.06, 0.17, 0.06], CLOTH); }
    b.add(cube(), leather, [0, 1.25, 0], [0, 0, 0.7], [0.07, 0.7, 0.42 * w], LEATHER);
  } else if (l.armor === 'leather') { body(l.armorColor, LEATHER, 1.03); for (let i = 0; i < 5; i++) b.add(disc(8), l.trim, [(i - 2) * 0.075, 1.36 - Math.abs(i - 2) * 0.03, 0.2 * w], [1.4, 0, 0], [0.02, 0.02, 0.02], GOLD); }
  else if (l.armor === 'chain') { body(l.armorColor, { metal: 0.6, rough: 0.55 }, 1.03); for (let i = 0; i < 6; i++) b.add(ring(0.05), shade(l.armorColor, 0.7), [0, 1.06 + i * 0.075, 0], [Math.PI / 2, 0, 0], [(0.215 + i * 0.012) * w, (0.175 + i * 0.01) * w, 0.2], STEEL); }
  else if (l.armor === 'scales') {
    body(shade(l.armorColor, 0.55), LEATHER, 1.0);
    for (let r = 0; r < 6; r++) for (let i = 0; i < 14; i++) {
      const a = ((i + (r % 2) / 2) / 14) * Math.PI * 2, y = 1.07 + r * 0.075, rad = (0.212 + Math.min(r, 4) * 0.012) * w;
      b.add(ball(6, 5), l.armorColor, [Math.sin(a) * rad, y, Math.cos(a) * rad * 0.82], [0, a, 0], [0.052, 0.055, 0.02], STEEL);
    }
  } else if (l.armor === 'muscle' || l.armor === 'plate') {
    body(l.armorColor, GOLD, 1.06);
    for (const s of [1, -1]) {
      b.add(ball(), l.armorColor, [0.1 * s * w, 1.38, 0.155 * w], [0, 0, 0], [0.105, 0.085, 0.07], GOLD);
      for (const y of [1.25, 1.17, 1.09]) b.add(ball(8, 6), l.armorColor, [0.05 * s * w, y, 0.17 * w], [0, 0, 0], [0.05, 0.038, 0.03], GOLD);
    }
    b.add(gem(), l.trim, [0, 1.42, 0.225 * w], [0, 0, 0], [0.035, 0.05, 0.02], { ...GOLD, glow: 0.3 });
    if (l.armor === 'plate') b.add(ring(0.14), l.trim, [0, 1.52, 0], [Math.PI / 2, 0, 0], [0.18 * w, 0.16 * w, 0.24], GOLD);
  } else {
    // Bands of steel, like a real legionary.
    body(leather, LEATHER, 0.98);
    for (let i = 0; i < 5; i++) b.add(rod(1.03, 20), i % 2 ? shade(l.armorColor, 0.88) : l.armorColor, [0, 1.07 + i * 0.078, 0], [0, 0, 0], [(0.215 + i * 0.012) * w, 0.07, (0.18 + i * 0.009) * w], STEEL);
    for (let i = 0; i < 4; i++) b.add(cube(), l.trim, [0, 1.09 + i * 0.09, (0.187 + i * 0.01) * w], [0, 0, 0], [0.05, 0.035, 0.025], GOLD);
  }
  b.add(rod(0.9), l.skin, [0, 1.55, 0], [0, 0, 0], [0.075, 0.12, 0.075], { rough: 0.7 });

  // Arms.
  const bare = l.armor !== 'fur' && l.armor !== 'robe' && l.armor !== 'chain' && l.armor !== 'scales';
  for (const s of [1, -1]) {
    const arm = s > 0 ? B.armL : B.armR, fore = s > 0 ? B.foreL : B.foreR;
    b.add(pill(2.4), bare ? l.skin : l.tunic, [0.3 * s * w, 1.31, 0], [0, 0, 0.03 * s], [0.066 * w, 0.066, 0.068 * w], { bone: arm, rough: 0.75 });
    if (l.armor !== 'none') b.add(half(), l.tunic, [0.29 * s * w, 1.35, 0], [0, 0, -0.15 * s], [0.1 * w, 0.14, 0.1 * w], { bone: arm, ...CLOTH });
    if (l.armor === 'bands' || l.armor === 'plate' || l.armor === 'muscle') for (let i = 0; i < 3; i++) b.add(half(), i === 0 && l.armor !== 'bands' ? l.trim : l.armorColor, [(0.28 + i * 0.022) * s * w, 1.43 - i * 0.05, 0], [0, 0, -(0.25 + i * 0.16) * s], [(0.125 - i * 0.004) * w, 0.075, 0.125 * w], { bone: arm, ...STEEL });
    if (l.armor === 'leather' || l.armor === 'scales') b.add(half(), l.armorColor, [0.28 * s * w, 1.43, 0], [0, 0, -0.3 * s], [0.12 * w, 0.08, 0.12 * w], { bone: arm, ...LEATHER });
    b.add(pill(2.6), l.skin, [0.31 * s * w, 1.04, 0], [0, 0, 0], [0.054 * w, 0.056, 0.056 * w], { bone: fore, rough: 0.75 });
    b.add(rod(0.88), l.armor === 'muscle' || l.armor === 'plate' ? l.armorColor : leather, [0.31 * s * w, 1.02, 0], [Math.PI, 0, 0], [0.069 * w, 0.15, 0.07 * w], { bone: fore, ...(l.armor === 'muscle' || l.armor === 'plate' ? GOLD : LEATHER) });
    b.add(ball(8, 7), l.skin, [0.31 * s * w, 0.88, 0.015], [0, 0, 0], [0.058, 0.066, 0.064], { bone: fore, rough: 0.75 });
  }

  head(b, l);
  cape(b, l);
  weapon(b, l, w);
  shield(b, l, w);
  return b.build();
}

function head(b: Builder, l: Look): void {
  b.bone = B.head;
  const y = 1.74;
  b.add(ball(18, 14), l.skin, [0, y, 0.005], [0, 0, 0], [0.142, 0.17, 0.152], { rough: 0.68 });
  b.add(ball(10, 8), l.skin, [0, y - 0.085, 0.055], [0, 0, 0], [0.1, 0.085, 0.095], { rough: 0.68 });
  b.add(cone(8), l.skin, [0, y - 0.012, 0.158], [0.5, 0, 0], [0.024, 0.07, 0.03], { rough: 0.68 });
  for (const s of [1, -1]) {
    b.add(ball(10, 8), 0xf7f4ee, [0.053 * s, y + 0.022, 0.128], [0, 0, 0], [0.03, 0.026, 0.018], { rough: 0.3 });
    b.add(ball(8, 6), 0x2b1a10, [0.05 * s, y + 0.021, 0.142], [0, 0, 0], [0.014, 0.017, 0.008], { rough: 0.2 });
    b.add(cube(), l.beard >= 0 ? l.beard : l.hair, [0.055 * s, y + 0.062, 0.139], [0.1, 0.25 * s, -0.16 * s], [0.062, 0.016, 0.02]);
    b.add(ball(6, 6), l.skin, [0.142 * s, y, 0], [0, 0, 0], [0.02, 0.036, 0.028], { rough: 0.68 });
  }
  b.add(cube(), 0x8c4a3a, [0, y - 0.088, 0.143], [0, 0, 0], [0.05, 0.011, 0.012]);
  if (l.beard >= 0) {
    b.add(ball(10, 8), l.beard, [0, y - 0.125, 0.07], [0.2, 0, 0], [0.108, 0.1, 0.095]);
    b.add(cone(8), l.beard, [0, y - 0.24, 0.09], [Math.PI - 0.15, 0, 0], [0.075, 0.17, 0.06]);
    b.add(cube(), l.beard, [0, y - 0.062, 0.15], [0, 0, 0], [0.09, 0.024, 0.02]);
  }
  const open = l.helmet === 'none' || l.helmet === 'crown' || l.helmet === 'laurel';
  if (open) {
    b.add(half(), l.hair, [0, y + 0.025, -0.012], [-0.16, 0, 0], [0.156, 0.165, 0.165]);
    b.add(ball(10, 8), l.hair, [0, y - 0.005, -0.055], [0, 0, 0], [0.147, 0.14, 0.115]);
    for (let i = 0; i < 7; i++) b.add(ball(6, 5), l.hair, [(i - 3) * 0.036, y + 0.108 - Math.abs(i - 3) * 0.012, 0.112 - Math.abs(i - 3) * 0.012], [0, 0, 0], [0.027, 0.032, 0.026]);
  }
  const c = l.helmetColor, H = { ...STEEL };
  const dome = (f: object = H, k = 1) => b.add(half(), c, [0, y + 0.02, -0.005], [-0.08, 0, 0], [0.168 * k, 0.19 * k, 0.178 * k], f);
  const cheeks = (f: object = H) => { for (const s of [1, -1]) b.add(plate('cheek', [[-0.045, 0.06], [0.045, 0.06], [0.05, -0.05], [0.01, -0.125], [-0.035, -0.07]], 0.014), c, [0.142 * s, y - 0.03, 0.055], [0, (Math.PI / 2 - 0.45) * s, 0], 1, f); };
  const neck = (f: object = H) => b.add(lathe('neck', [[0.15, 0], [0.165, -0.06], [0.235, -0.12], [0.228, -0.13], [0.15, -0.07]], 18), c, [0, y - 0.02, -0.02], [0.1, 0, 0], [1, 1, 1], f);
  const brow = (f: object = GOLD) => b.add(ring(0.12, Math.PI), l.trim, [0, y + 0.055, 0.0], [Math.PI / 2, 0, 0], [0.171, 0.182, 0.14], f);
  /** A brush of horse hair, from the front to the back or from ear to ear. */
  const brush = (across: boolean, tall = 1) => {
    b.add(cube(), l.trim, [0, y + 0.215, -0.01], [0, across ? Math.PI / 2 : 0, 0], [0.026, 0.05, 0.13], GOLD);
    for (let i = 0; i < 15; i++) {
      const a = -1.45 + (i / 14) * 2.9, r = 0.245, sx = Math.sin(a) * r, sy = Math.cos(a) * r;
      b.add(cube(), i % 2 ? l.crest : shade(l.crest, 0.82), across ? [sx, y + sy + 0.005, -0.01] : [0, y + sy + 0.005, -0.01 - sx], across ? [0, 0, -a] : [-a, 0, 0], across ? [0.052, 0.13 * tall, 0.045] : [0.045, 0.13 * tall, 0.052], CLOTH);
    }
  };
  switch (l.helmet) {
    case 'legion': dome(); cheeks(); neck(); brow(); b.add(cone(8), l.trim, [0, y + 0.235, -0.01], [0, 0, 0], [0.03, 0.09, 0.03], GOLD); if (l.crest >= 0) brush(false, 0.8); break;
    case 'centurion': dome(); cheeks(); neck(); brow(); brush(true); break;
    case 'corinth':
      dome(GOLD, 1.03);
      b.add(lathe('corinth', [[0.15, 0.1], [0.172, 0.04], [0.175, -0.05], [0.16, -0.14], [0.185, -0.19], [0.175, -0.2], [0.145, -0.14], [0.16, -0.04]], 20), c, [0, y, -0.008], [0, 0, 0], [1, 1, 1.05], GOLD);
      for (const s of [1, -1]) b.add(ball(8, 6), 0x140d0a, [0.057 * s, y + 0.02, 0.163], [0, 0.3 * s, -0.25 * s], [0.04, 0.019, 0.02]);
      b.add(cube(), 0x140d0a, [0, y - 0.11, 0.166], [0, 0, 0], [0.026, 0.12, 0.024]);
      brush(false, 1.15); break;
    case 'gladiator':
      dome(GOLD, 1.05); b.add(disc(24), c, [0, y + 0.03, 0], [0, 0, 0], [0.26, 0.014, 0.28], GOLD);
      b.add(rod(1, 18), c, [0, y - 0.06, 0.012], [0, 0, 0], [0.163, 0.17, 0.172], GOLD);
      for (let r = 0; r < 4; r++) for (let i = -2; i <= 2; i++) b.add(ball(6, 5), 0x140d0a, [Math.sin(i * 0.33) * 0.165, y + 0.0 - r * 0.036, Math.cos(i * 0.33) * 0.178 + 0.012], [0, 0, 0], 0.012);
      b.add(plate('fin', [[-0.17, 0], [-0.1, 0.15], [0.06, 0.18], [0.2, 0.08], [0.17, 0]], 0.03), l.crest, [0, y + 0.18, 0], [0, -Math.PI / 2, 0], 1, GOLD); break;
    case 'horned':
      dome(); brow(); b.add(cube(), l.trim, [0, y + 0.0, 0.166], [0.05, 0, 0], [0.028, 0.13, 0.02], GOLD);
      for (const s of [1, -1]) { b.add(rod(0.72), 0xe9dcc0, [0.21 * s, y + 0.13, 0], [0, 0, -1.1 * s], [0.042, 0.13, 0.042], { rough: 0.5 }); b.add(cone(9), 0xf4ead4, [0.29 * s, y + 0.235, 0], [0, 0, -0.32 * s], [0.032, 0.2, 0.032], { rough: 0.5 }); } break;
    case 'winged':
      dome(GOLD); cheeks(GOLD); brow();
      for (const s of [1, -1]) for (let i = 0; i < 4; i++) b.add(ball(8, 6), i % 2 ? 0xffffff : 0xe8edf5, [(0.185 + i * 0.012) * s, y + 0.1 + i * 0.045, -0.04 - i * 0.045], [-0.7, 0, -0.15 * s], [0.016, 0.13 - i * 0.012, 0.036], CLOTH); break;
    case 'crown':
      b.add(rod(1.06, 20), 0xf2c14a, [0, y + 0.105, -0.008], [-0.08, 0, 0], [0.158, 0.06, 0.165], { ...GOLD, glow: 0.12 });
      for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; b.add(cone(4), 0xf2c14a, [Math.sin(a) * 0.164, y + 0.175, Math.cos(a) * 0.17 - 0.012], [0, a, 0], [0.036, 0.1, 0.02], { ...GOLD, glow: 0.12 }); b.add(ball(6, 5), i % 2 ? 0xd2202c : 0x2a5fd0, [Math.sin(a) * 0.168, y + 0.108, Math.cos(a) * 0.175 - 0.01], [0, 0, 0], 0.018, { rough: 0.15, glow: 0.4 }); } break;
    case 'laurel': for (let i = 0; i < 18; i++) { const a = 0.35 + (i / 17) * (Math.PI * 2 - 0.7); b.add(ball(6, 5), i % 2 ? c : shade(c, 0.8), [Math.sin(a) * 0.162, y + 0.08 + (i % 2) * 0.022, Math.cos(a) * 0.168 - 0.005], [0, a + 1.2, 0.5], [0.014, 0.022, 0.045], GOLD); } break;
    case 'wolf': case 'lion': {
      const fur = c, f = { rough: 0.95 };
      b.add(ball(12, 9), fur, [0, y + 0.11, -0.02], [-0.1, 0, 0], [0.19, 0.16, 0.21], f);
      b.add(ball(10, 8), shade(fur, 1.15), [0, y + 0.13, 0.17], [0.15, 0, 0], [0.085, 0.06, 0.12], f);
      b.add(ball(6, 5), 0x1c1210, [0, y + 0.145, 0.285], [0, 0, 0], [0.03, 0.022, 0.02]);
      for (const s of [1, -1]) { b.add(cone(6), fur, [0.11 * s, y + 0.28, -0.03], [0, 0, -0.25 * s], [0.045, 0.11, 0.03], f); b.add(ball(6, 5), 0xffc83a, [0.065 * s, y + 0.2, 0.13], [0, 0, 0], 0.02, { glow: 0.8 }); b.add(cone(5), 0xffffff, [0.05 * s, y + 0.06, 0.24], [Math.PI, 0, 0], [0.011, 0.05, 0.011]); }
      if (l.helmet === 'lion') for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2; b.add(cone(5), i % 2 ? l.crest : shade(l.crest, 0.75), [Math.sin(a) * 0.19, y + 0.06 + Math.cos(a) * 0.18, -0.05], [0.35, 0, -a], [0.05, 0.17, 0.05], f); }
      else b.add(ball(8, 6), fur, [0, y - 0.1, -0.13], [0, 0, 0], [0.17, 0.2, 0.08], f); break;
    }
    case 'nemes':
      b.add(half(), c, [0, y + 0.03, -0.015], [-0.1, 0, 0], [0.175, 0.185, 0.185], GOLD);
      for (const s of [1, -1]) for (let i = 0; i < 6; i++) b.add(cube(), i % 2 ? l.trim : c, [(0.165 + i * 0.008) * s, y + 0.02 - i * 0.052, -0.01 + i * 0.006], [0, 0, 0.12 * s], [0.07 + i * 0.008, 0.053, 0.13], GOLD);
      for (let i = 0; i < 6; i++) b.add(ring(0.08, Math.PI), l.trim, [0, y + 0.04 + i * 0.026, -0.012], [Math.PI / 2 - 0.12, 0, 0], [0.178 - i * i * 0.005, 0.19 - i * i * 0.005, 0.15], { rough: 0.5 });
      b.add(pill(2), 0xf2c14a, [0, y + 0.18, 0.165], [0.2, 0, 0], [0.018, 0.022, 0.02], GOLD); break;
    case 'turban':
      for (let i = 0; i < 4; i++) b.add(ring(0.33), i % 2 ? c : shade(c, 0.86), [0, y + 0.07 + i * 0.045, -0.01], [Math.PI / 2 + 0.14 * (i % 2 ? 1 : -1), 0, 0], [0.145 - i * 0.02, 0.15 - i * 0.02, 0.13], CLOTH);
      b.add(gem(), l.trim, [0, y + 0.12, 0.2], [0, 0, 0], [0.028, 0.04, 0.02], { ...GOLD, glow: 0.4 }); b.add(cone(6), l.crest, [0, y + 0.26, 0.1], [0.2, 0, 0], [0.024, 0.18, 0.024], CLOTH); break;
    case 'cone': b.add(cone(16), c, [0, y + 0.18, -0.005], [-0.05, 0, 0], [0.172, 0.32, 0.18], STEEL); brow(); neck(); break;
    case 'hood': b.add(ball(14, 10), c, [0, y + 0.025, -0.035], [0, 0, 0], [0.175, 0.19, 0.175], CLOTH); b.add(ring(0.2), shade(c, 0.8), [0, y - 0.02, 0.07], [-0.1, 0, 0], [0.132, 0.17, 0.2], CLOTH); b.add(cone(8), c, [0, y - 0.15, -0.04], [0, 0, 0], [0.24, 0.24, 0.2], CLOTH); break;
    case 'skull':
      dome({ rough: 0.55 }, 1.06); b.add(ball(10, 8), c, [0, y + 0.08, 0.1], [0, 0, 0], [0.15, 0.09, 0.09], { rough: 0.55 });
      for (const s of [1, -1]) { b.add(ball(8, 6), 0x1a0808, [0.06 * s, y + 0.09, 0.175], [0, 0, 0], [0.035, 0.03, 0.02], { glow: 0 }); b.add(ball(6, 5), 0xff3010, [0.06 * s, y + 0.09, 0.188], [0, 0, 0], 0.014, { glow: 3 }); b.add(cone(8), 0x2a2326, [0.17 * s, y + 0.23, -0.02], [-0.3, 0, -0.65 * s], [0.045, 0.3, 0.045], { rough: 0.4 }); } neck({ rough: 0.55 }); break;
    case 'dragon':
      dome(H, 1.05); neck(); cheeks();
      b.add(ball(10, 8), c, [0, y + 0.13, 0.13], [0.2, 0, 0], [0.09, 0.06, 0.13], H);
      for (let i = 0; i < 6; i++) b.add(cone(4), l.crest, [0, y + 0.23 - i * i * 0.012, 0.08 - i * 0.055], [-0.4 - i * 0.22, 0, 0], [0.02, 0.13, 0.045], { ...GOLD, glow: 0.4 });
      for (const s of [1, -1]) { b.add(ball(6, 5), 0xffb020, [0.062 * s, y + 0.17, 0.17], [0, 0, 0], 0.018, { glow: 2.5 }); b.add(cone(7), l.trim, [0.13 * s, y + 0.24, -0.06], [-0.7, 0, -0.35 * s], [0.028, 0.24, 0.028], GOLD); } break;
    case 'sun': dome({ ...GOLD, glow: 0.15 }); cheeks(GOLD); for (let i = 0; i < 11; i++) { const a = -1.5 + (i / 10) * 3; b.add(cone(4), 0xffd45a, [Math.sin(a) * 0.27, y + 0.03 + Math.cos(a) * 0.29, -0.02], [0, 0, -a], [0.026, i % 2 ? 0.2 : 0.13, 0.014], { ...GOLD, glow: 0.7 }); } break;
    default: break;
  }
}

function cape(b: Builder, l: Look): void {
  if (l.capeKind === 'none') return;
  const c = l.cape;
  if (l.capeKind === 'wings') {
    for (const s of [1, -1]) for (let i = 0; i < 8; i++) { const a = 0.35 + i * 0.2; b.add(ball(8, 6), i % 2 ? c : shade(c, 0.88), [(0.12 + Math.sin(a) * 0.36) * s, 1.42 + Math.cos(a) * 0.3 - i * 0.06, -0.22], [0, 0, -(a + 0.25) * s], [0.052, 0.36 - i * 0.012, 0.016], { bone: B.cape, rough: 0.9 }); }
    return;
  }
  const top = new THREE.PlaneGeometry(0.62, 0.52, 8, 5), low = new THREE.PlaneGeometry(0.8, 0.56, 8, 5);
  for (const [g, wide] of [[top, 1], [low, 1.1]] as const) {
    const p = g.attributes.position!;
    for (let i = 0; i < p.count; i++) p.setZ(i, -0.035 * Math.cos(p.getX(i) * 15 * wide) - Math.abs(p.getX(i)) * 0.0 + p.getX(i) ** 2 * 0.35);
    g.computeVertexNormals();
  }
  const both = (g: THREE.BufferGeometry, y: number, bone: number, k: number) => {
    b.add(g, k, [0, y, -0.235], [0, Math.PI, 0], 1, { bone, ...CLOTH });
    const inner = g.clone(); inner.scale(-1, 1, 1); inner.computeVertexNormals();
    const idx = inner.index!; for (let i = 0; i < idx.count; i += 3) { const t = idx.getX(i); idx.setX(i, idx.getX(i + 1)); idx.setX(i + 1, t); }
    inner.computeVertexNormals();
    b.add(inner, shade(k, 0.7), [0, y, -0.225], [0, Math.PI, 0], [-1, 1, -1], { bone, ...CLOTH });
  };
  both(top, 1.25, B.cape, c);
  both(low, 0.74, B.cape2, l.capeKind === 'rags' ? shade(c, 0.85) : c);
  if (l.capeKind !== 'rags') b.add(cube(), l.trim, [0, 0.475, -0.26], [0, 0, 0], [0.78, 0.035, 0.03], { bone: B.cape2, ...GOLD });
  if (l.capeKind === 'fur') for (let i = 0; i < 18; i++) { const a = -2.1 + (i / 17) * 4.2; b.add(cone(5), i % 2 ? 0xe9e2d4 : 0xbdb3a2, [Math.sin(a) * 0.27, 1.49, -Math.cos(a) * 0.2 - 0.02], [-1.9 * Math.cos(a), 0, -1.9 * Math.sin(a)], [0.07, 0.19, 0.07], { bone: B.cape, ...CLOTH }); }
  if (l.capeKind === 'eagle') for (const s of [1, -1]) for (let i = 0; i < 4; i++) b.add(cube(), l.trim, [(0.05 + i * 0.055) * s, 1.2 + i * 0.03, -0.275], [0, 0, (0.5 - i * 0.12) * s], [0.028, 0.17 - i * 0.012, 0.012], { bone: B.cape, ...GOLD });
  for (const s of [1, -1]) b.add(disc(12), l.trim, [0.19 * s, 1.49, 0.12], [1.1, 0, 0], [0.042, 0.02, 0.042], { bone: B.torso, ...GOLD });
}

function weapon(b: Builder, l: Look, w: number): void {
  b.bone = B.weapon;
  const x = -0.31 * w, y = 0.88, c = l.weaponColor, S = { metal: 0.9, rough: 0.22 }, grip = 0x4a2c18;
  const hilt = () => { b.add(rod(1), grip, [x, y, 0.02], [Math.PI / 2, 0, 0], [0.02, 0.15, 0.02], LEATHER); b.add(ball(8, 7), l.trim, [x, y, -0.07], [0, 0, 0], 0.036, GOLD); b.add(cube(), l.trim, [x, y, 0.105], [0, 0, 0], [0.055, 0.17, 0.035], GOLD); };
  const blade = (len: number, wide: number, f: object = S, cc = c) => {
    b.add(plate(`blade${len}`, [[0, -wide], [len * 0.45, -wide * 0.8], [len * 0.72, -wide], [len, 0], [len * 0.72, wide], [len * 0.45, wide * 0.8], [0, wide]], 0.012, 0.009), cc, [x, y, 0.12], [0, -Math.PI / 2, 0], 1, f);
  };
  const pole = (len: number, back: number) => b.add(rod(1, 8), 0x7a5230, [x, y, len / 2 - back], [Math.PI / 2, 0, 0], [0.021, len, 0.021]);
  switch (l.weapon) {
    case 'gladius': hilt(); blade(0.62, 0.042); break;
    case 'spatha': hilt(); blade(0.88, 0.04); break;
    case 'flame': hilt(); blade(0.8, 0.05, { metal: 0.2, rough: 0.4, glow: 1.6 }, 0xff7a1c); for (let i = 0; i < 5; i++) b.add(cone(5), i % 2 ? 0xffc93a : 0xff4a10, [x, y + (i % 2 ? 0.055 : -0.055), 0.25 + i * 0.12], [0.8 * (i % 2 ? 1 : 2.4), 0, 0], [0.018, 0.12, 0.03], { glow: 2 }); break;
    case 'ice': hilt(); blade(0.84, 0.05, { metal: 0.1, rough: 0.1, glow: 0.7 }, 0x8fdcff); for (let i = 0; i < 4; i++) b.add(gem(), 0xd6f5ff, [x + (i % 2 ? 0.03 : -0.03), y, 0.26 + i * 0.15], [0.6, i, 0], [0.026, 0.055, 0.03], { rough: 0.05, glow: 0.7 }); break;
    case 'lightning': hilt(); b.add(plate('bolt', [[0, -0.03], [0.3, -0.05], [0.28, -0.005], [0.58, -0.035], [0.55, 0.005], [0.92, 0], [0.5, 0.05], [0.53, 0.012], [0.22, 0.05], [0.25, 0.008], [0, 0.035]], 0.02), 0xffe45c, [x, y, 0.12], [0, -Math.PI / 2, 0], 1, { metal: 0.3, rough: 0.2, glow: 1.8 }); break;
    case 'axe': case 'bigaxe': {
      const k = l.weapon === 'axe' ? 1 : 1.55; b.add(rod(1, 8), 0x6b4426, [x, y, 0.26 * k], [Math.PI / 2, 0, 0], [0.022 * k, 0.8 * k, 0.022 * k]);
      const head = plate('axe', [[-0.03, 0.02], [-0.1, 0.2], [0.0, 0.235], [0.1, 0.2], [0.03, 0.02]], 0.022);
      b.add(head, c, [x, y, 0.56 * k], [0, -Math.PI / 2, 0], k, S); if (k > 1) b.add(head, c, [x, y, 0.56 * k], [Math.PI, -Math.PI / 2, 0], k, S);
      b.add(ball(8, 6), l.trim, [x, y, 0.56 * k], [0, 0, 0], 0.045 * k, GOLD); break;
    }
    case 'spear': pole(2.1, 0.75); b.add(cone(4), c, [x, y, 1.48], [Math.PI / 2, 0, 0], [0.045, 0.28, 0.02], S); b.add(ring(0.3), l.trim, [x, y, 1.33], [0, 0, 0], 0.024, GOLD); break;
    case 'trident': pole(1.8, 0.6); b.add(cube(), c, [x, y, 1.2], [0, 0, 0], [0.03, 0.28, 0.035], S); for (const s of [-1, 0, 1]) b.add(cone(5), c, [x, y + s * 0.125, 1.38 + (s ? 0 : 0.05)], [Math.PI / 2, 0, 0], [0.022, s ? 0.34 : 0.44, 0.022], S); break;
    case 'club': b.add(rod(0.45), c, [x, y, 0.33], [-Math.PI / 2, 0, 0], [0.075, 0.75, 0.075]); for (let i = 0; i < 9; i++) b.add(cone(5), 0xc9ced4, [x + Math.sin(i * 2.1) * 0.075, y + Math.cos(i * 2.1) * 0.075, 0.42 + (i % 3) * 0.1], [Math.cos(i * 2.1) > 0 ? 0 : Math.PI, 0, -Math.sin(i * 2.1) * 1.4], [0.018, 0.07, 0.018], STEEL); break;
    case 'hammer': b.add(rod(1, 8), 0x6b4426, [x, y, 0.36], [Math.PI / 2, 0, 0], [0.025, 1.05, 0.025]); b.add(cube(), c, [x, y, 0.85], [0, 0, 0], [0.18, 0.4, 0.2], S); b.add(cube(), l.trim, [x, y, 0.85], [0, 0, 0], [0.2, 0.08, 0.22], { ...GOLD, glow: 0.2 }); break;
    case 'khopesh': hilt(); b.add(cube(), c, [x, y, 0.26], [0, 0, 0], [0.018, 0.045, 0.28], S); b.add(ring(0.13, 2.4), c, [x, y - 0.13, 0.52], [0, -Math.PI / 2, 0], [0.18, 0.17, 0.12], S); break;
    case 'scimitar': hilt(); b.add(plate('scimitar', [[0, -0.03], [0.4, -0.055], [0.7, -0.01], [0.92, 0.13], [0.68, 0.085], [0.4, 0.045], [0, 0.035]], 0.012), c, [x, y, 0.12], [0, -Math.PI / 2, 0], 1, S); break;
    case 'staff': b.add(rod(1, 8), 0x3d2a50, [x, y, 0.3], [Math.PI / 2, 0, 0], [0.024, 1.9, 0.024]); b.add(ball(12, 9), c, [x, y, 1.33], [0, 0, 0], 0.095, { glow: 2.2 }); b.add(ring(0.15), l.trim, [x, y, 1.33], [0, 0, 0], 0.13, GOLD); break;
    case 'bow': break;
    default: break;
  }
  if (l.weapon === 'bow') {
    // The left hand holds the bow, and the arrows are on the back.
    b.add(ring(0.045, 2.5), 0x6b4426, [0.33, 0.93, -0.3], [-0.35, Math.PI / 2, 0], [0.5, 0.5, 0.5], { bone: B.shield });
    b.add(rod(1, 6), 0xefe6d0, [0.33, 0.93, -0.07], [0, 0, 0], [0.004, 0.92, 0.004], { bone: B.shield });
    b.add(rod(0.85), 0x6b4426, [-0.1, 1.3, -0.24], [0.1, 0, -0.35], [0.065, 0.44, 0.065], { bone: B.torso });
    for (let i = 0; i < 5; i++) b.add(cube(), i % 2 ? 0xffffff : l.trim, [-0.19 + (i % 3) * 0.03, 1.56 + (i % 2) * 0.03, -0.25 + (i > 2 ? 0.03 : 0)], [0.1, i, -0.35], [0.03, 0.09, 0.006], { bone: B.torso });
  }
}

function shield(b: Builder, l: Look, w: number): void {
  if (l.shield === 'none' || l.weapon === 'bow') return;
  b.bone = B.shield;
  const x = 0.33 * w + 0.03, y = 1.0, z = 0.16, c = l.shieldColor, g = l.trim;
  const round = (r: number, bossColor = g) => {
    b.add(half(), c, [x, y, z], [Math.PI / 2, 0, 0], [r, 0.12, r], { rough: 0.5 });
    b.add(ring(0.07), g, [x, y, z], [0, 0, 0], [r, r, 0.6], GOLD);
    b.add(half(), bossColor, [x, y, z + 0.1], [Math.PI / 2, 0, 0], [0.1, 0.07, 0.1], GOLD);
    b.add(disc(20), 0x4a2c18, [x, y, z - 0.01], [Math.PI / 2, 0, 0], [r * 0.97, 0.02, r * 0.97]);
  };
  switch (l.shield) {
    case 'scutum': case 'tower': {
      const h = l.shield === 'tower' ? 1.25 : 1.02;
      b.add(curved(`sc${h}`, 0.46, h, 1.55, 0.03), c, [x, y, z + 0.1], [0, 0, 0], 1, { rough: 0.5 });
      for (const s of [1, -1]) b.add(curved('edge', 0.468, 0.045, 1.57, 0.046), g, [x, y + s * (h / 2 - 0.02), z + 0.108], [0, 0, 0], 1, GOLD);
      b.add(half(), g, [x, y, z + 0.1], [Math.PI / 2, 0, 0], [0.095, 0.075, 0.095], GOLD);
      // Wings and lightning of the legion.
      for (const s of [1, -1]) for (const v of [1, -1]) {
        for (let i = 0; i < 3; i++) b.add(cube(), g, [x + s * (0.1 + i * 0.045), y + v * (0.16 + i * 0.05), z + 0.09 - i * 0.02 - 0.005], [0, s * (0.24 + i * 0.12), v * s * -0.5], [0.12, 0.024, 0.014], GOLD);
        b.add(cube(), g, [x + s * 0.02, y + v * (0.27 * h), z + 0.104], [0, 0, v * 0.3 * s], [0.02, 0.2, 0.014], GOLD);
      } break;
    }
    case 'round': round(0.36); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; b.add(ball(6, 5), g, [x + Math.sin(a) * 0.29, y + Math.cos(a) * 0.29, z + 0.065], [0, 0, 0], 0.022, GOLD); } break;
    case 'wood': b.add(disc(18), c, [x, y, z], [Math.PI / 2, 0, 0], [0.37, 0.04, 0.37]); for (let i = -2; i <= 2; i++) b.add(cube(), i % 2 ? shade(c, 0.7) : shade(c, 1.2), [x + i * 0.13, y, z + 0.018], [0, 0, 0], [0.118, 0.7 - Math.abs(i) * 0.1, 0.02]); b.add(ring(0.07), 0x8d949c, [x, y, z], [0, 0, 0], [0.37, 0.37, 0.6], STEEL); b.add(half(), 0x8d949c, [x, y, z + 0.03], [Math.PI / 2, 0, 0], [0.1, 0.08, 0.1], STEEL); break;
    case 'hoplon': round(0.42); b.add(plate('lambda', [[-0.18, -0.2], [-0.03, 0.2], [0.03, 0.2], [0.18, -0.2], [0.11, -0.2], [0, 0.1], [-0.11, -0.2]], 0.02), g, [x, y, z + 0.115], [0, 0, 0], 1, GOLD); break;
    case 'spiked': round(0.38, 0x8d949c); b.add(cone(8), 0xdfe6ec, [x, y, z + 0.27], [Math.PI / 2, 0, 0], [0.06, 0.26, 0.06], STEEL); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; b.add(cone(6), 0xdfe6ec, [x + Math.sin(a) * 0.38, y + Math.cos(a) * 0.38, z + 0.04], [0, 0, -a], [0.03, 0.13, 0.03], STEEL); } break;
    case 'lion': round(0.42); b.add(ball(10, 8), g, [x, y, z + 0.13], [0, 0, 0], [0.13, 0.14, 0.09], GOLD); for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; b.add(cone(5), shade(g, 0.8), [x + Math.sin(a) * 0.17, y + Math.cos(a) * 0.17, z + 0.11], [0.2, 0, -a], [0.045, 0.14, 0.03], GOLD); } for (const s of [1, -1]) b.add(ball(6, 5), 0xff5a1c, [x + 0.05 * s, y + 0.035, z + 0.21], [0, 0, 0], 0.018, { glow: 2 }); break;
    case 'sun': round(0.42); for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; b.add(cone(4), 0xffd45a, [x + Math.sin(a) * 0.22, y + Math.cos(a) * 0.22, z + 0.1], [0, 0, -a], [0.04, i % 2 ? 0.22 : 0.15, 0.02], { ...GOLD, glow: 0.8 }); } b.add(half(), 0xffe89a, [x, y, z + 0.1], [Math.PI / 2, 0, 0], [0.12, 0.08, 0.12], { glow: 1 }); break;
    default: break;
  }
}
