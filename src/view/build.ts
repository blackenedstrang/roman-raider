import * as THREE from 'three';

/** What a surface is made of. src/view/material.ts draws threads, scratches, rings, or hair for it. */
export const K = { plain: 0, skin: 1, cloth: 2, leather: 3, metal: 4, mail: 5, hair: 6, wood: 7, hide: 8, coat: 9, sign: 10 } as const;
export type V3 = readonly [number, number, number];
/** Which bones move a point: up to four pairs of a bone and its share. */
export type Skin = (x: number, y: number, z: number) => readonly (readonly [number, number])[];

/** One solid piece of a figure or a building. All pieces of one figure become one geometry, so it needs one draw call. */
export interface Part { g: THREE.BufferGeometry; c: number; metal: number; rough: number; glow: number; kind: number; bone: number; skin?: Skin }
/** `fine` is for small things that nobody sees from far away. */
export interface Finish { metal?: number; rough?: number; glow?: number; kind?: number; bone?: number; skin?: Skin; fine?: boolean }

const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3();

/** How exact a figure is. 0: the hero and the chiefs. 1: soldiers. 2: soldiers who are far away. */
export type Level = 0 | 1 | 2;
let level: Level = 0;
export const levelNow = (): Level => level;

function setLevel(l: Level): void { level = l; }

export class Builder {
  parts: Part[] = [];
  bone = 0;
  constructor(readonly level: Level = 0) { setLevel(level); }
  /** Few things instead of many, for soldiers far away. */
  get low(): boolean { return this.level > 0; }
  add(g: THREE.BufferGeometry, c: number, at: V3 = [0, 0, 0], rot: V3 = [0, 0, 0], scale: number | V3 = 1, f: Finish = {}): this {
    if (f.fine && this.level > 0) return this;
    const k = typeof scale === 'number' ? [scale, scale, scale] as const : scale;
    M.compose(P.set(...at), Q.setFromEuler(E.set(...rot)), S.set(...k));
    const q = g.clone();
    q.applyMatrix4(M);
    // A mirrored piece turns its triangles around.
    if (k[0] * k[1] * k[2] < 0) flip(q);
    this.parts.push({ g: q, c, metal: f.metal ?? 0, rough: f.rough ?? 0.85, glow: f.glow ?? 0, kind: f.kind ?? 0, bone: f.bone ?? this.bone, skin: f.skin });
    return this;
  }
  /** Moves all pieces that came after the piece number `from`. */
  move(from: number, m: THREE.Matrix4): void { for (const p of this.parts.slice(from)) p.g.applyMatrix4(m); }
  /** Light does not reach places between big parts of the body. Each ball takes light away from what is near it. */
  dim(balls: readonly (readonly [number, number, number, number])[], power = 1): void {
    for (const part of this.parts) {
      if (part.glow > 0.3) continue;
      const g = part.g, p = g.attributes.position!.array, n = g.attributes.normal!.array, old = g.attributes.color?.array, c = new Float32Array(p.length);
      // Only the balls that are near this piece.
      g.computeBoundingSphere(); const s = g.boundingSphere!, list = balls.filter(([x, y, z, r]) => Math.hypot(s.center.x - x, s.center.y - y, s.center.z - z) - s.radius < r * 5);
      for (let i = 0; i < p.length; i += 3) {
        let open = 1;
        for (const q of list) {
          const dx = q[0] - p[i]!, dy = q[1] - p[i + 1]!, dz = q[2] - p[i + 2]!, up = dx * n[i]! + dy * n[i + 1]! + dz * n[i + 2]!; if (up <= 0) continue;
          const d2 = dx * dx + dy * dy + dz * dz + 1e-6, r2 = q[3] * q[3];
          open *= 1 - Math.min(0.75, (up * r2 * power) / (Math.sqrt(d2) * Math.max(d2, r2)));
        }
        // The dark places are a little warmer than black.
        const k = 0.28 + 0.72 * open;
        c[i] = (old ? old[i]! : 1) * k * (1.14 - 0.14 * k); c[i + 1] = (old ? old[i + 1]! : 1) * k; c[i + 2] = (old ? old[i + 2]! : 1) * k * (0.94 + 0.06 * k);
      }
      g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    }
  }
  build(world = false): THREE.BufferGeometry { setLevel(0); return merge(this.parts, world); }
}
function flip(g: THREE.BufferGeometry): void {
  if (!g.index) g.setIndex(Array.from({ length: g.attributes.position!.count }, (_, k) => k));
  const i = g.index!;
  for (let k = 0; k < i.count; k += 3) { const t = i.getX(k); i.setX(k, i.getX(k + 1)); i.setX(k + 1, t); }
}

const col = new THREE.Color();
export function merge(parts: Part[], world = false): THREE.BufferGeometry {
  let n = 0, m = 0;
  for (const p of parts) { n += p.g.attributes.position!.count; m += p.g.index ? p.g.index.count : p.g.attributes.position!.count; }
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), color = new Float32Array(n * 3), mr = new Float32Array(n * 4), uv = new Float32Array(n * 2);
  const skin = new Uint16Array(n * 4), weight = new Float32Array(n * 4), index = n > 65535 ? new Uint32Array(m) : new Uint16Array(m);
  let v = 0, i = 0;
  for (const p of parts) {
    const a = p.g.attributes.position!.array, b = p.g.attributes.normal!.array, own = p.g.attributes.color?.array, map = p.kind === K.sign ? p.g.attributes.uv?.array : undefined, count = a.length / 3, idx = p.g.index?.array;
    col.set(p.c);
    pos.set(a, v * 3); nor.set(b, v * 3);
    for (let k = 0; k < count; k++) {
      const o = v + k, o3 = o * 3, o4 = o * 4, k3 = k * 3, x = a[k3]!, y = a[k3 + 1]!, z = a[k3 + 2]!;
      color[o3] = col.r * (own ? own[k3]! : 1); color[o3 + 1] = col.g * (own ? own[k3 + 1]! : 1); color[o3 + 2] = col.b * (own ? own[k3 + 2]! : 1);
      mr[o4] = p.metal; mr[o4 + 1] = p.rough; mr[o4 + 2] = p.glow; mr[o4 + 3] = p.kind;
      if (world) {
        const X = Math.abs(b[k3]!), Y = Math.abs(b[k3 + 1]!), Z = Math.abs(b[k3 + 2]!), top = Y > X && Y > Z;
        uv[o * 2] = top || X <= Z ? x : z; uv[o * 2 + 1] = top ? z : y;
      } else if (map) { uv[o * 2] = map[k * 2]!; uv[o * 2 + 1] = map[k * 2 + 1]!; }
      if (!p.skin) { skin[o4] = p.bone; weight[o4] = 1; continue; }
      // The bone with the biggest share comes first.
      let sum = 0, n4 = 0;
      for (const [bone, share] of p.skin(x, y, z)) {
        if (share <= 0.001 || n4 > 3) continue;
        let j = n4++; for (; j > 0 && weight[o4 + j - 1]! < share; j--) { weight[o4 + j] = weight[o4 + j - 1]!; skin[o4 + j] = skin[o4 + j - 1]!; }
        weight[o4 + j] = share; skin[o4 + j] = bone; sum += share;
      }
      if (sum) for (let j = 0; j < n4; j++) weight[o4 + j]! /= sum; else { skin[o4] = p.bone; weight[o4] = 1; }
    }
    if (idx) for (let k = 0; k < idx.length; k++) index[i++] = v + idx[k]!;
    else for (let k = 0; k < count; k++) index[i++] = v + k;
    v += count;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.BufferAttribute(color, 3));
  g.setAttribute('mr', new THREE.BufferAttribute(mr, 4));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  if (!world) { g.setAttribute('skinIndex', new THREE.BufferAttribute(skin, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(weight, 4)); }
  g.setIndex(new THREE.BufferAttribute(index, 1));
  return g;
}

/** Keeps the last figures of each level, and forgets the oldest ones, because each figure needs some memory. A forgotten figure that is still on the screen stays there. */
export function shelf(most: readonly [number, number, number]): (key: string, level: Level, make: () => THREE.BufferGeometry) => THREE.BufferGeometry {
  const rows = most.map(() => new Map<string, THREE.BufferGeometry>());
  return (key, level, make) => {
    const row = rows[level]!, g = row.get(key) ?? make();
    row.delete(key); row.set(key, g);
    if (row.size > most[level]!) { const [old, gone] = row.entries().next().value!; gone.dispose(); row.delete(old); }
    return g;
  };
}
/** Shapes that many figures share. */
const memo = new Map<string, THREE.BufferGeometry>();
export const once = (name: string, f: () => THREE.BufferGeometry): THREE.BufferGeometry => { const k = level ? `${name}~${level}` : name; let g = memo.get(k); if (!g) memo.set(k, (g = f())); return g; };
/** A number of steps around or along a shape. */
export const steps = (n: number, least = 4): number => (level === 0 ? n : level === 1 ? Math.min(n, Math.max(least, Math.round(n * 0.62))) : Math.min(n, Math.max(Math.ceil(least * 0.7), Math.round(n * 0.34))));
export const ball = (w = 14, h = 10) => once(`ball${w},${h}`, () => new THREE.SphereGeometry(1, steps(w, 5), steps(h, 4)));
export const half = () => once('half', () => new THREE.SphereGeometry(1, steps(20, 9), steps(9), 0, Math.PI * 2, 0, Math.PI / 2));
export const cube = () => once('cube', () => new THREE.BoxGeometry(1, 1, 1));
export const rod = (top = 1, seg = 10) => once(`rod${top},${seg}`, () => new THREE.CylinderGeometry(top, 1, 1, steps(seg, 5)));
export const cone = (seg = 10) => once(`cone${seg}`, () => new THREE.ConeGeometry(1, 1, seg < 7 ? seg : steps(seg)));
export const pill = (l: number) => once(`pill${l}`, () => new THREE.CapsuleGeometry(1, l, steps(5, 2), steps(12, 6)));
export const ring = (t: number, arc = Math.PI * 2) => once(`ring${t},${arc}`, () => new THREE.TorusGeometry(1, t, steps(8), steps(26, 10), arc));
/** A small ring, for buckles and loops. */
export const loop = (t: number) => once(`loop${t}`, () => new THREE.TorusGeometry(1, t, 5, steps(12, 6)));
export const disc = (seg = 22) => once(`disc${seg}`, () => new THREE.CylinderGeometry(1, 1, 1, steps(seg, 8)));
export const gem = () => once('gem', () => new THREE.OctahedronGeometry(1));
export const rock = (s: number) => once(`rock${s}`, () => {
  const g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position!;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), f = 0.82 + 0.28 * Math.abs(Math.sin(x * 5.1 + s * 3) * Math.cos(z * 4.3 + s) + Math.sin(y * 6.7 + s * 7) * 0.4);
    p.setXYZ(i, x * f, y * f, z * f);
  }
  g.computeVertexNormals();
  return g;
});
export const lathe = (key: string, pts: [number, number][], seg = 18) => once(`lathe${key}`, () => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), steps(seg, 9)));
/** A flat drawing with some thickness. */
export const plate = (key: string, pts: [number, number][], depth: number, bevel = 0.008) => once(`plate${key}`, () => {
  const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 1, curveSegments: 6 });
  g.translate(0, 0, -depth / 2);
  return g;
});
/** A piece of a pipe, for curved shields. */
export const curved = (key: string, r: number, h: number, arc: number, t: number) => once(`curved${key}`, () => {
  const s = new THREE.Shape();
  s.absarc(0, 0, r, Math.PI / 2 - arc / 2, Math.PI / 2 + arc / 2, false);
  s.absarc(0, 0, r - t, Math.PI / 2 + arc / 2, Math.PI / 2 - arc / 2, true);
  const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: steps(14, 6) });
  g.rotateX(-Math.PI / 2);
  g.translate(0, -h / 2, 0);
  // The front of the shield looks to +z.
  g.rotateY(Math.PI);
  g.translate(0, 0, -r);
  return g;
});

// ---------------------------------------------------------------- shapes with a smooth skin

/** One ring of a tube: its middle, and how far it goes to the side, to the front, and to the back. */
export interface Knot { p: V3; side: number; front: number; back?: number; /** 0 is round, and 1 is almost a box. */ box?: number }
export interface Tube {
  knots: readonly Knot[]; rings: number; seg: number;
  /** The direction of the angle 0. */
  front?: V3;
  /** Muscles and folds: how far the skin goes out at the place `t` (0 to 1) and the angle `a`. */
  bump?: (t: number, a: number) => number;
  /** Colors that change over the surface. */
  tint?: (t: number, a: number) => V3;
  /** Only a part of the way around, for plates and cloths. */
  arc?: readonly [number, number];
  /** Closes the first and the last ring. */
  caps?: readonly [boolean, boolean];
}
const spline = (a: number, b: number, c: number, d: number, t: number): number => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
/** The ring of a tube between its knots. */
export function between(k: readonly Knot[], t: number): Knot {
  const x = Math.min(0.99999, Math.max(0, t)) * (k.length - 1), i = Math.floor(x), f = x - i, at = (j: number) => k[Math.min(k.length - 1, Math.max(0, j))]!;
  const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)], s = (q: (n: Knot) => number) => spline(q(a), q(b), q(c), q(d), f);
  return { p: [s((n) => n.p[0]), s((n) => n.p[1]), s((n) => n.p[2])], side: Math.max(0, s((n) => n.side)), front: Math.max(0, s((n) => n.front)), back: Math.max(0, s((n) => n.back ?? n.front)), box: Math.max(0, s((n) => n.box ?? 0)) };
}
/** Where a place on a tube is: `t` along it, the angle `a` around it, and `out` above its skin. */
function framed(o: Tube, t: number): (a: number, out: number, q: THREE.Vector3) => THREE.Vector3 {
  const n = between(o.knots, t), lo = between(o.knots, Math.max(0, t - 0.02)).p, hi = between(o.knots, Math.min(1, t + 0.02)).p, front = new THREE.Vector3(...(o.front ?? [0, 0, 1]));
  const T = new THREE.Vector3(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]).normalize(), F = front.clone().addScaledVector(T, -front.dot(T)).normalize(), R = new THREE.Vector3().crossVectors(T, F);
  const pow = 1 - 0.5 * n.box!, corner = (v: number) => (n.box! > 0.001 ? Math.sign(v) * Math.abs(v) ** pow : v);
  return (a, out, q) => { const s = corner(Math.sin(a)), c = corner(Math.cos(a)), e = out + (o.bump ? o.bump(t, a) : 0); return q.set(...n.p).addScaledVector(R, s * (n.side + e)).addScaledVector(F, c * ((c > 0 ? n.front : n.back!) + e)); };
}
export const onTube = (o: Tube, t: number, a: number, out: number): V3 => { const q = framed(o, t)(a, out, new THREE.Vector3()); return [q.x, q.y, q.z]; };
/** The triangles of a grid of points, row after row. `turn` looks from the other side. */
function net(rows: number, cols: number, off = 0, turn = false, idx: number[] = []): number[] {
  const w = cols + 1;
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) { const p = off + i * w + j; if (turn) idx.push(p, p + w, p + 1, p + 1, p + w, p + w + 1); else idx.push(p, p + 1, p + w, p + 1, p + w + 1, p + w); }
  return idx;
}
/** A geometry from points. `close` is the number of columns when the first and the last one meet. */
export function solid(pos: number[], idx: number[], close = 0, rows = 0, tint?: number[], uv?: number[]): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  if (tint?.length) g.setAttribute('color', new THREE.Float32BufferAttribute(tint, 3));
  if (uv?.length) g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  if (close) weld(g, close + 1, rows + 1);
  return g;
}
/** A smooth body along a line, for arms, legs, chests, and trunks. The line goes up when `front` is +z. */
export const tube = (key: string, make: () => Tube): THREE.BufferGeometry => once(`tube${key}`, () => {
  const o = make(), rings = steps(o.rings, 3), seg = steps(o.seg, 6), [a0, a1] = o.arc ?? [0, Math.PI * 2], pos: number[] = [], tint: number[] = [], q = new THREE.Vector3(), w = seg + 1;
  for (let i = 0; i <= rings; i++) {
    const t = i / rings, at = framed(o, t);
    for (let j = 0; j <= seg; j++) { const a = a0 + ((a1 - a0) * j) / seg; at(a, 0, q); pos.push(q.x, q.y, q.z); if (o.tint) tint.push(...o.tint(t, a)); }
  }
  const idx = net(rings, seg), ends = o.caps ?? [false, false];
  for (const e of [0, 1] as const) if (ends[e]) {
    const base = pos.length / 3, from = e ? rings * w : 0;
    pos.push(...between(o.knots, e).p); if (o.tint) tint.push(...o.tint(e, 0));
    for (let j = 0; j < seg; j++) if (e) idx.push(base, from + j, from + j + 1); else idx.push(base, from + j + 1, from + j);
  }
  return solid(pos, idx, o.arc ? 0 : seg, rings, tint);
});
/** Knots for a piece of a tube that goes up, a little bigger than the tube. For sleeves, boots, and plates of armor. */
export const cut = (k: readonly Knot[], y0: number, y1: number, n: number, grow: number | ((y: number) => number)): Knot[] => Array.from({ length: n + 1 }, (_, i) => {
  const y = y0 + ((y1 - y0) * i) / n, q = between(k, atY(k, y)), g = typeof grow === 'number' ? grow : grow(y);
  return { p: [q.p[0], y, q.p[2]], side: q.side + g, front: q.front + g, back: q.back! + g, box: q.box };
});
/** The same for any tube, from one place to another. */
export const piece = (k: readonly Knot[], t0: number, t1: number, n: number, grow: number | ((t: number) => number)): Knot[] => Array.from({ length: n + 1 }, (_, i) => { const t = t0 + ((t1 - t0) * i) / n, q = between(k, t), g = typeof grow === 'number' ? grow : grow(t); return { p: q.p, side: q.side + g, front: q.front + g, back: q.back! + g, box: q.box }; });
/** Which place of a tube that goes up has this height. */
export function atY(k: readonly Knot[], y: number): number { let lo = 0, hi = 1; for (let i = 0; i < 22; i++) { const m = (lo + hi) / 2; if (between(k, m).p[1] < y) lo = m; else hi = m; } return (lo + hi) / 2; }
export interface Band { on: Tube; lo: (a: number) => number; hi: (a: number) => number; /** How far the two edges are above the skin. */ out: readonly [number, number]; thick: number; seg?: number; arc?: readonly [number, number] }
/** A belt, a strap, or a ring of steel that lies on a tube. */
export const band = (key: string, make: () => Band): THREE.BufferGeometry => once(`band${key}`, () => {
  const o = make(), seg = steps(o.seg ?? 32, 8), [a0, a1] = o.arc ?? [0, Math.PI * 2], pos: number[] = [], q = new THREE.Vector3();
  // The edges are a little round. From far away they are flat.
  const line = level ? [[0, 0], [0, 1], [1, 1], [1, 0]] : [[0, 0], [0.01, 0.7], [0.1, 1], [0.9, 1], [0.99, 0.7], [1, 0]];
  for (const [u, v] of line) for (let j = 0; j <= seg; j++) { const a = a0 + ((a1 - a0) * j) / seg, lo = o.lo(a), hi = o.hi(a); framed(o.on, lo + (hi - lo) * u!)(a, o.out[0] + (o.out[1] - o.out[0]) * u! + v! * o.thick, q); pos.push(q.x, q.y, q.z); }
  return solid(pos, net(line.length - 1, seg), o.arc ? 0 : seg, line.length - 1);
});
/** A cloth around the body with folds. The line has the inside first, from its top to the edge, and then the outside up to the top. */
export const gown = (key: string, line: readonly (readonly [number, number])[], depth: number, seg: number, fold: (a: number, y: number) => number = () => 0): THREE.BufferGeometry => once(`gown${key}`, () => {
  const n = steps(seg, 12), pos: number[] = [], tint: number[] = [];
  // The deep places of the folds are darker.
  for (const [r, y] of line) for (let j = 0; j <= n; j++) { const a = (j / n) * Math.PI * 2, e = fold(a, y), q = r + e, k = 1 + 0.42 * Math.max(-1, Math.min(0.5, e / 0.022)); pos.push(Math.sin(a) * q, y, Math.cos(a) * q * depth); tint.push(k, k, k); }
  return solid(pos, net(line.length - 1, n), n, line.length - 1, tint);
});
/** Flat sides with hard edges, for blades and jewels. */
export const crisp = (g: THREE.BufferGeometry): THREE.BufferGeometry => { const q = g.index ? g.toNonIndexed() : g.clone(); q.computeVertexNormals(); return q; };

/** Makes the light smooth where the first and the last column of a grid meet. */
export function weld(g: THREE.BufferGeometry, w: number, rows: number): void {
  const n = g.attributes.normal!, v = new THREE.Vector3();
  for (let i = 0; i < rows; i++) { const a = i * w, b = a + w - 1; v.set(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z); }
}
/** A cloth: a grid of points, seen from both sides. `at` gets u from -1 to 1 and v from 0 (top) to 1. With u to the right and v down, its front looks to +z. */
export const sheet = (key: string, nu: number, nv: number, at: (u: number, v: number) => V3, tint?: (u: number, v: number) => V3, one = false): THREE.BufferGeometry => once(`sheet${key}`, () => {
  const cu = steps(nu, 4), cv = steps(nv, 3), pos: number[] = [], color: number[] = [], uv: number[] = [];
  for (let i = 0; i <= cv; i++) for (let j = 0; j <= cu; j++) { const u = (j / cu) * 2 - 1, v = i / cv; pos.push(...at(u, v)); uv.push(u * 0.5 + 0.5, 1 - v); if (tint) color.push(...tint(u, v)); }
  const idx = net(cv, cu, 0, true);
  if (one) return solid(pos, idx, 0, 0, color, uv);
  net(cv, cu, (cu + 1) * (cv + 1), false, idx);
  return solid([...pos, ...pos], idx, 0, 0, [...color, ...color], [...uv, ...uv]);
});
/** Puts a thing on one field of the picture with the signs. */
export const signed = (g: THREE.BufferGeometry, [x, y, w, h]: readonly number[]): THREE.BufferGeometry => { const q = g.clone(), uv = q.attributes.uv!; for (let i = 0; i < uv.count; i++) uv.setXY(i, x! + uv.getX(i) * w!, y! + uv.getY(i) * h!); return q; };
/** A bent plate of metal over a shoulder or around a body: its middle is at +y, it goes to -z and +z, and it is 1 wide. */
export const strap = (arc: number, thick = 0.07) => once(`strap${arc},${thick}`, () => {
  const n = steps(14, 6), cut = [[-0.5, 1 - thick], [-0.5, 1 - thick * 0.3], [-0.42, 1], [0.42, 1], [0.5, 1 - thick * 0.3], [0.5, 1 - thick]] as const, pos: number[] = [], idx: number[] = [], w = cut.length;
  for (let i = 0; i <= n; i++) { const a = (i / n - 0.5) * arc; for (const [x, r] of cut) pos.push(x, Math.cos(a) * r, Math.sin(a) * r); }
  for (let i = 0; i < n; i++) for (let j = 0; j < w - 1; j++) { const p = i * w + j; idx.push(p, p + w, p + 1, p + 1, p + w, p + w + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
});
/** A copy of a shape at another place, for example mirrored. */
export function placed(g: THREE.BufferGeometry, at: V3, scale: V3): THREE.BufferGeometry { const q = g.clone().applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...at), new THREE.Quaternion(), new THREE.Vector3(...scale))); if (scale[0] * scale[1] * scale[2] < 0) flip(q); return q; }
/** A tube as a solid thing. It says how far a point is from its skin, and it writes into `n` where the skin looks there. */
export type Solid = (p: THREE.Vector3, n: THREE.Vector3) => number;
export function solidTube(o: Tube, at: V3 = [0, 0, 0], scale: V3 = [1, 1, 1]): Solid {
  const N = 48, wide = Math.abs(scale[0]), deep = Math.abs(scale[2]), mirror = scale[0] < 0 ? -1 : 1;
  const c = Array.from({ length: N + 1 }, (_, i) => { const q = between(o.knots, i / N); return { p: new THREE.Vector3(q.p[0] * scale[0] + at[0], q.p[1] * scale[1] + at[1], q.p[2] * scale[2] + at[2]), side: q.side * wide, front: q.front * deep, back: q.back! * deep, pow: 2 / (1 - 0.5 * q.box!) }; });
  const A = c[N]!.p.clone().sub(c[0]!.p).normalize(), u = c.map((r) => r.p.clone().sub(c[0]!.p).dot(A)), front = new THREE.Vector3(...(o.front ?? [0, 0, 1])), v = new THREE.Vector3(), m = new THREE.Vector3(), T = new THREE.Vector3(), F = new THREE.Vector3(), R = new THREE.Vector3();
  return (p, n) => {
    let x = v.subVectors(p, c[0]!.p).dot(A), i = 0, f = 0, e = 0;
    // The second look is more exact, because the line of the tube is not straight.
    for (let go = 0; go < 2; go++) {
      let lo = 0, hi = N; while (hi - lo > 1) { const q = (lo + hi) >> 1; if (u[q]! <= x) lo = q; else hi = q; }
      i = lo; f = Math.min(1, Math.max(0, (x - u[i]!) / (u[i + 1]! - u[i]! || 1)));
      T.subVectors(c[i + 1]!.p, c[i]!.p).normalize(); m.lerpVectors(c[i]!.p, c[i + 1]!.p, f); e = v.subVectors(p, m).dot(T); x += e * T.dot(A);
    }
    const a = c[i]!, b = c[i + 1]!, mix = (q: number, r: number) => q + (r - q) * f;
    F.copy(front).addScaledVector(T, -front.dot(T)).normalize(); R.crossVectors(T, F);
    const X = v.dot(R), Y = v.dot(F), bump = o.bump ? o.bump((i + f) / N, Math.atan2(X * mirror / Math.max(1e-4, mix(a.side, b.side)), Y / Math.max(1e-4, Y > 0 ? mix(a.front, b.front) : mix(a.back, b.back)))) : 0;
    const s = Math.max(1e-3, mix(a.side, b.side) + bump), d = Math.max(1e-3, (Y > 0 ? mix(a.front, b.front) : mix(a.back, b.back)) + bump), w = mix(a.pow, b.pow), xs = Math.abs(X) / s, yd = Math.abs(Y) / d, r = Math.max(1e-4, (xs ** w + yd ** w) ** (1 / w));
    const gx = ((xs / r) ** (w - 1) / s) * Math.sign(X), gy = ((yd / r) ** (w - 1) / d) * Math.sign(Y), len = Math.hypot(gx, gy) || 1; let out = (r - 1) / len;
    n.set(0, 0, 0).addScaledVector(R, gx / len).addScaledVector(F, gy / len);
    // Before the first ring and after the last one.
    if (Math.abs(e) > 1e-3 && (x <= 0 || x >= u[N]!)) { const q = Math.max(0, out); n.multiplyScalar(q).addScaledVector(T, e).normalize(); out = Math.hypot(q, e); }
    return out;
  };
}
/** Melts a shape into other solid things: near them its skin goes out a little, and the light goes over smoothly. All shapes of one body do this with each other, so there is no edge between them. `wide` is the size of the soft place, `where` makes it smaller at some heights, and `grow` is for clothes that are above the skin. */
export function fuse(g: THREE.BufferGeometry, others: readonly Solid[], wide: number, grow = 0, plain = true, where: (y: number) => number = () => 1): THREE.BufferGeometry {
  const q = g.clone(), c = plain ? q.attributes.color : undefined, p = q.attributes.position!, n = q.attributes.normal!, P = new THREE.Vector3(), N = new THREE.Vector3(), at = new THREE.Vector3(), one = new THREE.Vector3(), best = new THREE.Vector3();
  const near = (): number => { let d = 1e9; for (const f of others) { const e = f(at, one) - grow; if (e < d) { d = e; best.copy(one); } } return d; };
  for (let i = 0; i < p.count; i++) {
    P.fromBufferAttribute(p, i); N.fromBufferAttribute(n, i); at.copy(P);
    const k = wide * where(P.y); if (k < 0.004) continue;
    let b = near(), x = 0;
    if (b >= k) continue;
    if (b > -0.4 * k) for (let j = 0; j < 5; j++) { const h = Math.max(0, k - Math.abs(x - b)) / k; x = Math.min(0.42 * k, Math.max(0, x - (Math.min(x, b) - (h * h * k) / 4))); at.copy(P).addScaledVector(N, x); b = near(); }
    const m = Math.min(1, Math.max(0, 0.5 + (0.5 * (x - b)) / k));
    // What is inside of the other shape goes a little deeper, so that two skins are never at the same place.
    if (!grow) at.addScaledVector(best, -0.3 * k * soft(m, 0.58, 0.9));
    N.multiplyScalar(1 - m).addScaledVector(best, m).normalize();
    p.setXYZ(i, at.x, at.y, at.z); n.setXYZ(i, N.x, N.y, N.z);
    // Both shapes have the same color where they meet.
    if (c) { const e = soft(m, 0, 0.3); c.setXYZ(i, c.getX(i) + (1 - c.getX(i)) * e, c.getY(i) + (1 - c.getY(i)) * e, c.getZ(i) + (1 - c.getZ(i)) * e); }
  }
  return q;
}
/** Puts a point on the skin of some solid things that are melted together, `out` above it. */
export function laid(p: V3, on: readonly Solid[], out: number, k = 0.13): V3 {
  const at = new THREE.Vector3(...p), n = new THREE.Vector3(), best = new THREE.Vector3();
  let list = on;
  for (let i = 0; i < 6; i++) {
    let d = 1e9; const close: Solid[] = [];
    for (const f of list) { const e = f(at, n), h = Math.max(0, k - Math.abs(e - d)) / k, m = Math.min(1, Math.max(0, 0.5 + (0.5 * (d - e)) / k)); if (e < k * 2.5) close.push(f); if (d > 1e8) best.copy(n); else best.lerp(n, m).normalize(); d = Math.min(e, d) - (h * h * k) / 4; }
    at.addScaledVector(best, (out - d) * 0.92);
    if (Math.abs(out - d) < 0.0008) break;
    if (close.length) list = close;
  }
  return [at.x, at.y, at.z];
}
/** Lays a whole cloth or plate on the skin of some solid things. */
export function wrap(g: THREE.BufferGeometry, on: readonly Solid[], out: number, k = 0.13): THREE.BufferGeometry { const q = g.clone(), p = q.attributes.position!; for (let i = 0; i < p.count; i++) p.setXYZ(i, ...laid([p.getX(i), p.getY(i), p.getZ(i)], on, out, k)); q.computeVertexNormals(); return q; }
/** The same for a line, with more points on the way. */
export const laidLine = (line: readonly V3[], on: readonly Solid[], out: number, n: number): V3[] => { const k = line.map((p) => ({ p, side: 0, front: 0 })); return Array.from({ length: n + 1 }, (_, i) => laid(between(k, i / n).p, on, out)); };
/** A hill with a soft edge, for muscles: 1 in the middle and 0 far away. */
export const hill = (x: number, w: number): number => Math.exp(-(x * x) / (w * w));
/** How far around a circle it is from one angle to another. */
export const away = (a: number, b: number): number => Math.atan2(Math.sin(a - b), Math.cos(a - b));
/** 0 below `lo`, 1 above `hi`, and smooth in between. */
export const soft = (x: number, lo: number, hi: number): number => { const t = Math.min(1, Math.max(0, (x - lo) / (hi - lo))); return t * t * (3 - 2 * t); };
/** A skin that goes over from one bone to the next one between two heights. */
export const joint = (low: number, high: number, y0: number, y1: number): Skin => (_x, y) => { const k = soft(y, y0, y1); return [[low, 1 - k], [high, k]]; };
