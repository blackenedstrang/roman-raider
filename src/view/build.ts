import * as THREE from 'three';

/** One solid piece of a figure or a building. All pieces of one figure become one geometry, so it needs one draw call. */
export interface Part { g: THREE.BufferGeometry; c: number; metal: number; rough: number; glow: number; bone: number }
export interface Finish { metal?: number; rough?: number; glow?: number; bone?: number }

const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3();

export class Builder {
  parts: Part[] = [];
  bone = 0;
  add(g: THREE.BufferGeometry, c: number, at: readonly [number, number, number], rot: readonly [number, number, number] = [0, 0, 0], scale: number | readonly [number, number, number] = 1, f: Finish = {}): this {
    const k = typeof scale === 'number' ? [scale, scale, scale] as const : scale;
    M.compose(P.set(...at), Q.setFromEuler(E.set(...rot)), S.set(...k));
    const q = g.clone();
    q.applyMatrix4(M);
    this.parts.push({ g: q, c, metal: f.metal ?? 0, rough: f.rough ?? 0.85, glow: f.glow ?? 0, bone: f.bone ?? this.bone });
    return this;
  }
  build(world = false): THREE.BufferGeometry { return merge(this.parts, world); }
}

const col = new THREE.Color();
export function merge(parts: Part[], world = false): THREE.BufferGeometry {
  let n = 0, m = 0;
  for (const p of parts) { n += p.g.attributes.position!.count; m += p.g.index ? p.g.index.count : p.g.attributes.position!.count; }
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), color = new Float32Array(n * 3), mr = new Float32Array(n * 3), uv = new Float32Array(n * 2);
  const skin = new Uint16Array(n * 4), weight = new Float32Array(n * 4), index = n > 65535 ? new Uint32Array(m) : new Uint16Array(m);
  let v = 0, i = 0;
  for (const p of parts) {
    const a = p.g.attributes.position!, b = p.g.attributes.normal!, own = p.g.attributes.color;
    col.set(p.c);
    for (let k = 0; k < a.count; k++) {
      const o = v + k, x = a.getX(k), y = a.getY(k), z = a.getZ(k), nx = b.getX(k), ny = b.getY(k), nz = b.getZ(k);
      pos.set([x, y, z], o * 3); nor.set([nx, ny, nz], o * 3);
      if (own) color.set([col.r * own.getX(k), col.g * own.getY(k), col.b * own.getZ(k)], o * 3); else color.set([col.r, col.g, col.b], o * 3);
      mr.set([p.metal, p.rough, p.glow], o * 3);
      if (world) {
        const X = Math.abs(nx), Y = Math.abs(ny), Z = Math.abs(nz);
        uv.set(Y > X && Y > Z ? [x, z] : X > Z ? [z, y] : [x, y], o * 2);
      }
      skin[o * 4] = p.bone; weight[o * 4] = 1;
    }
    if (p.g.index) for (let k = 0; k < p.g.index.count; k++) index[i++] = v + p.g.index.getX(k);
    else for (let k = 0; k < a.count; k++) index[i++] = v + k;
    v += a.count;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.BufferAttribute(color, 3));
  g.setAttribute('mr', new THREE.BufferAttribute(mr, 3));
  if (world) g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  else { g.setAttribute('skinIndex', new THREE.BufferAttribute(skin, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(weight, 4)); }
  g.setIndex(new THREE.BufferAttribute(index, 1));
  return g;
}

/** Shapes that many figures share. */
const memo = new Map<string, THREE.BufferGeometry>();
const once = (k: string, f: () => THREE.BufferGeometry): THREE.BufferGeometry => { let g = memo.get(k); if (!g) memo.set(k, (g = f())); return g; };
export const ball = (w = 14, h = 10) => once(`ball${w},${h}`, () => new THREE.SphereGeometry(1, w, h));
export const half = () => once('half', () => new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2));
export const cube = () => once('cube', () => new THREE.BoxGeometry(1, 1, 1));
export const rod = (top = 1, seg = 10) => once(`rod${top},${seg}`, () => new THREE.CylinderGeometry(top, 1, 1, seg));
export const cone = (seg = 10) => once(`cone${seg}`, () => new THREE.ConeGeometry(1, 1, seg));
export const pill = (l: number) => once(`pill${l}`, () => new THREE.CapsuleGeometry(1, l, 5, 12));
export const ring = (t: number, arc = Math.PI * 2) => once(`ring${t},${arc}`, () => new THREE.TorusGeometry(1, t, 8, 22, arc));
export const disc = (seg = 22) => once(`disc${seg}`, () => new THREE.CylinderGeometry(1, 1, 1, seg));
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
export const lathe = (key: string, pts: [number, number][], seg = 18) => once(`lathe${key}`, () => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg));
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
  const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 12 });
  g.rotateX(-Math.PI / 2);
  g.translate(0, -h / 2, 0);
  // The front of the shield looks to +z.
  g.rotateY(Math.PI);
  g.translate(0, 0, -r);
  return g;
});
