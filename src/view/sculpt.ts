import * as THREE from 'three';
import { away, hill, once, soft, steps, tube, type Tube, weld, type V3 } from './build';

/**
 * Heads. A head is a soft field: a few round shapes that melt into each other. The code sends rays from the middle of the head
 * and puts a point where each ray leaves the field. There are more points on the face than on the back.
 * All sizes are for a head with its middle at y = 0. The figure in men.ts moves and shrinks it.
 */
type Field = (x: number, y: number, z: number) => number;
const melt = (a: number, b: number, k: number): number => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
const carve = (a: number, b: number, k: number): number => -melt(-a, b, k);
const egg = (x: number, y: number, z: number, a: number, b: number, c: number): number => { const q = Math.hypot(x / a, y / b, z / c); return (q - 1) * Math.min(a, b, c) * (q > 1 ? 1 : 0.9); };
const stick = (x: number, y: number, z: number, a: V3, b: V3, r0: number, r1: number): number => {
  const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], t = Math.min(1, Math.max(0, ((x - a[0]) * dx + (y - a[1]) * dy + (z - a[2]) * dz) / (dx * dx + dy * dy + dz * dz)));
  return Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t, z - a[2] - dz * t) - (r0 + (r1 - r0) * t);
};

export type Face = 'fair' | 'strong' | 'old';
export const EYE = { x: 0.049, y: 0.02, z: 0.116, r: 0.0255 };
/** The shape of the head. A strong face has a big jaw and a big brow. An old one has thin cheeks. */
function field(face: Face): Field {
  const big = face === 'strong' ? 1 : 0, old = face === 'old' ? 1 : 0;
  return (px, y, z) => {
    const x = Math.abs(px);
    let d = egg(x, y - 0.045, z + 0.012, 0.132, 0.134, 0.152);
    d = melt(d, egg(x, y + 0.03, z - 0.032, 0.098 + big * 0.006, 0.118, 0.1), 0.05);
    d = melt(d, egg(x, y + 0.105, z - 0.05, 0.08 + big * 0.014, 0.052 + big * 0.006, 0.076), 0.045);
    d = melt(d, stick(x, y, z, [0, -0.142, 0.112], [0.022 + big * 0.01, -0.14, 0.106], 0.02 + big * 0.004, 0.018), 0.035);
    d = melt(d, stick(x, y, z, [0.052, -0.014, 0.102], [0.092, 0.0, 0.05], 0.026 - old * 0.002, 0.028), 0.03);
    if (old) d = carve(d, egg(x - 0.076, y + 0.06, z - 0.09, 0.02, 0.03, 0.02), 0.04);
    d = melt(d, stick(x, y, z, [0, 0.05, 0.128], [0.062, 0.052, 0.107], 0.017 + big * 0.004, 0.017 + big * 0.003), 0.028);
    d = carve(d, egg(x - EYE.x, y - EYE.y, z - 0.143, 0.032, 0.021, 0.024), 0.02);
    // Nose: the bridge, the tip, and the two sides.
    d = melt(d, stick(x, y, z, [0, 0.036, 0.134], [0, -0.03, 0.163], 0.0115, 0.014), 0.018);
    d = melt(d, stick(x, y, z, [0, -0.036, 0.166], [0.004, -0.037, 0.164], 0.015 + big * 0.002, 0.015), 0.012);
    d = melt(d, egg(x - 0.0175, y + 0.041, z - 0.15, 0.0125, 0.0115, 0.015), 0.01);
    // Mouth: a round base, two lips, and the line between them.
    d = melt(d, egg(x, y + 0.088, z - 0.11, 0.05, 0.034, 0.03), 0.03);
    d = melt(d, stick(x, y, z, [0, -0.0785, 0.1445], [0.032, -0.0825, 0.126], 0.0066, 0.0038), 0.008);
    d = melt(d, stick(x, y, z, [0, -0.0965, 0.1425], [0.028, -0.0885, 0.127], 0.0082, 0.0045), 0.008);
    d = carve(d, stick(x, y, z, [0, -0.0872, 0.153], [0.039, -0.0815, 0.127], 0.0033, 0.0024), 0.005);
    return d;
  };
}
const MID = -0.012, DEEP = 0.012;
/** Where the ray in the direction (a, b) leaves the head. */
function reach(f: Field, dx: number, dy: number, dz: number): number {
  let r = 0.27, step = 0;
  for (let i = 0; i < 40; i++) { const d = f(dx * r, MID + dy * r, DEEP + dz * r); step = d; if (d < 0.0004) break; r -= Math.max(0.0008, d * 0.8); }
  return r + Math.min(0, step);
}
interface Grid { lon: number; lat: number; a: number[]; b: number[]; r: number[] }
const grids = new Map<string, Grid>();
function grid(face: Face): Grid {
  const lon = steps(60, 24), lat = steps(46, 18), key = `${face}${lon}`;
  let g = grids.get(key);
  if (g) return g;
  const f = field(face); g = { lon, lat, a: [], b: [], r: [] };
  // The lines are close together in front of the face.
  for (let j = 0; j <= lon; j++) { const u = (j / lon) * Math.PI * 2 - Math.PI; g.a.push(u - 0.62 * Math.sin(u)); }
  for (let i = 0; i <= lat; i++) { const u = (i / lat) * 2 - 1, v = 0.56 * u + 0.44 * u ** 3; g.b.push(-0.12 * (1 - u * u) + v * (Math.PI / 2 - 0.001)); }
  g.b.reverse();
  for (const b of g.b) for (const a of g.a) g.r.push(reach(f, Math.cos(b) * Math.sin(a), Math.sin(b), Math.cos(b) * Math.cos(a)));
  grids.set(key, g);
  return g;
}
/** A skin over the head. `more` tells how far it is above the face, or null where there is nothing. */
function shell(g: Grid, more: (a: number, b: number, y: number, x: number) => number, tint?: (x: number, y: number, z: number, a: number) => V3): THREE.BufferGeometry {
  const pos: number[] = [], color: number[] = [], idx: number[] = [], w = g.lon + 1, thick: number[] = [];
  g.b.forEach((b, i) => g.a.forEach((a, j) => {
    const r0 = g.r[i * w + j]!, y0 = MID + Math.sin(b) * r0, x0 = Math.cos(b) * Math.sin(a) * r0, m = more(a, b, y0, x0), r = r0 + m, x = Math.cos(b) * Math.sin(a) * r, y = MID + Math.sin(b) * r, z = DEEP + Math.cos(b) * Math.cos(a) * r;
    thick.push(m); pos.push(x, y, z); if (tint) color.push(...tint(x, y, z, a));
  }));
  for (let i = 0; i < g.lat; i++) for (let j = 0; j < g.lon; j++) { const p = i * w + j; if (Math.max(thick[p]!, thick[p + 1]!, thick[p + w]!, thick[p + w + 1]!) < -0.004) continue; idx.push(p, p + w, p + 1, p + 1, p + w, p + w + 1); }
  const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); if (tint) q.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
  q.setIndex(idx); q.computeVertexNormals(); weld(q, w, g.lat + 1);
  return q;
}
/** The face with its colors: red lips and cheeks, darker eyes, and a shadow of a beard. */
export const headShape = (face: Face, stubble: boolean) => once(`head${face}${stubble}`, () => {
  const g = grid(face), f = field(face), out = shell(g, () => 0, (x, y, z, a) => {
    const front = z > 0.08 ? 1 : 0, s = Math.abs(x);
    const lip = front * soft(0.0115 - Math.hypot(Math.max(0, s - 0.022) * 0.7, (y + 0.0868 - s * 0.1) * 0.95), 0, 0.004), cheek = front * hill(s - 0.066, 0.026) * hill(y + 0.028, 0.03), nose = front * hill(s, 0.022) * hill(y + 0.036, 0.018), eye = front * hill(s - EYE.x, 0.028) * hill(y - 0.02, 0.02);
    const jaw = stubble ? soft(-y, 0.045, 0.075) * soft(1.75 - Math.abs(a), 0, 0.5) * (1 - lip) : 0, line = front * hill(y + 0.0868 - s * 0.14, 0.0022) * soft(0.04 - s, 0, 0.006);
    const k = (1 - 0.2 * jaw - 0.24 * eye) * (1 - 0.62 * line);
    return [k * (1 - 0.1 * lip), k * (1 - 0.36 * lip - 0.14 * cheek - 0.12 * nose), k * (1 - 0.36 * lip - 0.16 * cheek - 0.12 * nose + 0.05 * jaw)];
  });
  // The field knows the exact light on the face, also between the points.
  const p = out.attributes.position!, n = out.attributes.normal!, e = 0.0022, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); v.set(f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)).normalize(); n.setXYZ(i, v.x, v.y, v.z); }
  return out;
});
const wave = (a: number, n: number, s: number): number => Math.sin(a * n + s) * 0.6 + Math.sin(a * n * 1.7 + s * 2.3) * 0.4;
/** Hair with a line over the forehead and in front of the ears. */
export const hairShape = (face: Face, thin = false) => once(`hair${face}${thin}`, () => shell(grid(face), (a, b, y) => {
  const s = Math.abs(a), line = s < 0.75 ? 0.098 - s * 0.03 : s < 1.35 ? 0.0755 - soft(s, 0.75, 1.35) * 0.12 : s < 1.75 ? -0.0445 + soft(s, 1.35, 1.75) * 0.065 : 0.0205 - soft(s, 1.75, 2.3) * 0.125;
  return -0.012 + soft(y - line + 0.004 * wave(a, 23, 1), -0.006, 0.02) * (thin ? 0.017 : 0.026 + 0.0045 * wave(a + b * 0.5, 17, 0) + 0.0025 * wave(a - b, 41, 2));
}));
/** A beard with a mustache. A long one hangs down from the chin. */
export const beardShape = (face: Face, long: boolean) => once(`beard${face}${long}`, () => shell(grid(face), (a, b, y, x) => {
  const s = Math.abs(a), side = Math.abs(x), cheek = -0.058 + soft(s, 0.35, 1.2) * 0.075, jaw = soft(cheek - y, -0.008, 0.016) * soft(1.62 - s, 0, 0.18);
  const lip = s < 0.6 ? soft(0.012 - Math.abs(y + 0.0605 + side * 0.42), 0, 0.007) * soft(0.052 - side, 0, 0.012) : 0, mouth = s < 0.6 ? soft(0.0155 - Math.hypot(Math.max(0, side - 0.014) * 0.7, y + 0.088), 0, 0.005) : 0;
  const low = soft(-b, 0.45, 1.15), hang = long ? low * soft(1.5 - s, 0, 1.2) * 0.075 : low * 0.012;
  return -0.012 + Math.max(lip * 0.024, jaw * (1 - mouth) * (0.029 + hang + 0.004 * wave(a, 19, 0) + 0.0025 * wave(a + b, 37, 1)));
}));

/** An eye that looks to +z: white, iris, and pupil. */
export const eyeShape = (iris: V3) => once(`eye${iris.join()}`, () => {
  const g = new THREE.SphereGeometry(1, steps(16, 8), 12); g.rotateX(Math.PI / 2);
  const p = g.attributes.position!, c: number[] = [];
  for (let i = 0; i < p.count; i++) { const a = Math.acos(Math.min(1, p.getZ(i))); c.push(...(a < 0.29 ? [0.012, 0.01, 0.01] : a < 0.6 ? iris : a < 0.68 ? iris.map((q) => q * 0.35) : [0.86, 0.83, 0.79])); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  return g;
});
/** An eyelid: a part of a ball that starts at the top. */
export const lidShape = (open: number) => once(`lid${open}`, () => new THREE.SphereGeometry(1, steps(14, 8), steps(6, 3), 0, Math.PI * 2, 0, open));
export const browShape = () => once('brow', () => {
  const g = tube('browline', () => ({ knots: [{ p: [0.014, 0.0485, 0.1525], side: 0.004, front: 0.005 }, { p: [0.036, 0.0565, 0.1455], side: 0.0065, front: 0.0085 }, { p: [0.062, 0.0575, 0.128], side: 0.005, front: 0.0065 }, { p: [0.08, 0.049, 0.108], side: 0.001, front: 0.001 }], rings: 8, seg: 6, front: [0, 1, 0] }));
  return g.clone();
});
export const earShape = () => once('ear', () => {
  const g = tube('earline', () => ({ knots: [{ p: [0, -0.036, 0.004], side: 0.004, front: 0.008 }, { p: [0.004, -0.018, 0.0], side: 0.006, front: 0.015 }, { p: [0.011, 0.006, -0.006], side: 0.0065, front: 0.02 }, { p: [0.014, 0.026, -0.01], side: 0.006, front: 0.016 }, { p: [0.01, 0.036, -0.008], side: 0.002, front: 0.004 }], rings: 9, seg: 10, caps: [true, true], bump: (t, a) => -0.006 * hill(away(a, 1.35), 0.7) * hill(t - 0.55, 0.28) }));
  return g.clone();
});

/** A fist around something that goes along z. Its middle is the thing. */
export const FINGERS = [-0.03, -0.0095, 0.0115, 0.032] as const;
export const fingerShape = () => once('finger', () => new THREE.TorusGeometry(1, 0.42, steps(7, 5), steps(9, 5), 4.3));
export const palmShape = () => tube('palm', () => ({ knots: [{ p: [0, 0.062, -0.004], side: 0.021, front: 0.029 }, { p: [0.001, 0.045, 0], side: 0.022, front: 0.037 }, { p: [0.002, 0.022, 0.001], side: 0.021, front: 0.043 }, { p: [0.004, 0.002, 0.002], side: 0.016, front: 0.041 }, { p: [0.006, -0.008, 0.002], side: 0.006, front: 0.03 }], rings: 8, seg: 12, front: [0, 0, 1], caps: [false, true] }));

/** A foot from the heel to the toes. */
export const FOOT: Tube = {
  knots: [{ p: [0, 0.052, -0.082], side: 0.012, front: 0.02 }, { p: [0, 0.053, -0.068], side: 0.032, front: 0.038 }, { p: [0, 0.066, -0.03], side: 0.037, front: 0.056 }, { p: [0, 0.066, 0.02], side: 0.039, front: 0.055 }, { p: [0.003, 0.053, 0.07], side: 0.044, front: 0.04 }, { p: [0.005, 0.042, 0.115], side: 0.05, front: 0.028 }, { p: [0.004, 0.036, 0.15], side: 0.046, front: 0.02 }, { p: [0.003, 0.034, 0.166], side: 0.03, front: 0.012 }],
  rings: 14, seg: 14, front: [0, 1, 0], caps: [true, true], bump: (_t, a) => -0.012 * soft(-Math.cos(a), 0.6, 1),
};
export const footShape = () => tube('foot', () => FOOT);
export const soleShape = (thick: number) => once(`sole${thick}`, () => {
  const s = new THREE.Shape(); s.moveTo(-0.032, 0.095); s.bezierCurveTo(-0.045, 0.02, -0.052, -0.06, -0.053, -0.125); s.bezierCurveTo(-0.05, -0.195, 0.045, -0.205, 0.054, -0.13); s.bezierCurveTo(0.054, -0.06, 0.036, 0.02, 0.034, 0.095); s.bezierCurveTo(0.025, 0.115, -0.025, 0.115, -0.032, 0.095);
  const g = new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: false, curveSegments: steps(8, 3) }); g.rotateX(-Math.PI / 2);
  return g;
});
