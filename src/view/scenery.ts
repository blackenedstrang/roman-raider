import * as THREE from 'three';
import { Rng, clamp, lerp } from '../sim/math';
import type { World } from '../sim/world';
import { ball, Builder, cone, rock, rod } from './build';
import { canvasTexture, paint } from './material';
import type { Air, Tree } from './themes';

const hash = (x: number, y: number): number => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
export const noise = (x: number, y: number): number => {
  const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g);
  return lerp(lerp(hash(i, j), hash(i + 1, j), u), lerp(hash(i, j + 1), hash(i + 1, j + 1), u), v);
};
const fbm = (x: number, y: number): number => noise(x, y) * 0.55 + noise(x * 2.1, y * 2.1) * 0.3 + noise(x * 4.3, y * 4.3) * 0.15;
const css = (c: number, a = 1): string => `rgba(${(c >> 16) & 255},${(c >> 8) & 255},${c & 255},${a})`;

/** The field is flat. Behind its border the hills begin. */
export function groundHeight(w: World, x: number, z: number): number {
  const b = w.bound, out = Math.hypot(Math.max(0, Math.abs(x) - b.x - 1), Math.max(0, z - b.z1 - 1, b.z0 - 1 - z));
  if (out <= 0) return 0;
  const t = clamp(out / 60, 0, 1);
  return t * t * (3 - 2 * t) * (8 + 26 * fbm(x * 0.018 + 9, z * 0.018)) + Math.min(out, 8) * 0.12 * noise(x * 0.2, z * 0.2);
}
export const pathX = (z: number): number => Math.sin(z * 0.06) * 5 * clamp((-z - 8) / 30, 0, 1);

export function buildScenery(w: World, a: Air, tier: number): { group: THREE.Group; tick(t: number, cam: THREE.Vector3): void } {
  const group = new THREE.Group(), rng = new Rng(11 + w.m.name.length * 7), ticks: ((t: number, cam: THREE.Vector3) => void)[] = [];
  const cz = (w.bound.z0 + w.bound.z1) / 2;

  // Sky with sun and moving clouds.
  const sun = new THREE.Vector3(...a.sunAt).normalize();
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color(a.top) }, low: { value: new THREE.Color(a.low) }, sun: { value: sun }, sunC: { value: new THREE.Color(a.sun) }, t: { value: 0 }, cloud: { value: a.cloud }, stars: { value: a.stars ? 1 : 0 } },
    vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `varying vec3 d; uniform vec3 top, low, sun, sunC; uniform float t, cloud, stars;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
      float fb(vec2 p){ float v=0., a=.5; for(int i=0;i<4;i++){ v+=a*n(p); p=p*2.07+3.1; a*=.5; } return v; }
      void main(){ vec3 v=normalize(d); float y=max(v.y,0.0); vec3 c=mix(low, top, pow(clamp(y*1.7,0.,1.),.62));
        float s=max(dot(v,sun),0.); c+=sunC*(pow(s,900.)*4.+pow(s,24.)*.32+pow(s,5.)*.12);
        if(stars>.5){ vec2 q=v.xz/(v.y+.35)*46.; float r=h(floor(q)); float tw=.6+.4*sin(t*2.+r*60.); c+=step(.975,r)*smoothstep(.45,.0,length(fract(q)-.5))*tw*smoothstep(.05,.3,y); }
        vec2 p=v.xz/(v.y+.16)*1.25+t*.006; float k=smoothstep(1.-cloud*.72, 1.12-cloud*.35, fb(p)+.28*fb(p*2.6+7.)); vec3 cl=mix(mix(low,vec3(1.),.65), sunC, .3+.3*s)*(stars>.5?.42:1.05); c=mix(c, cl, k*smoothstep(.015,.2,v.y)*.85);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(420, 32, 20), skyMat);
  sky.renderOrder = -10; sky.frustumCulled = false;
  group.add(sky);
  ticks.push((t, cam) => { skyMat.uniforms.t!.value = t; sky.position.set(cam.x, 0, cam.z); });

  // Ground: one painted picture for the whole field, and a fine grain on top.
  const SIZE = 360, res = tier > 0 ? 2048 : 1024, px = res / SIZE;
  const map = canvasTexture(res, (c) => {
    const X = (x: number) => (x + SIZE / 2) * px, Z = (z: number) => (z - cz + SIZE / 2) * px;
    c.fillStyle = css(a.ground[0]); c.fillRect(0, 0, res, res);
    for (let i = 0; i < 2600; i++) {
      const x = rng.range(-SIZE / 2, SIZE / 2), z = cz + rng.range(-SIZE / 2, SIZE / 2), r = rng.range(2, 9), k = fbm(x * 0.05, z * 0.05);
      const g = c.createRadialGradient(X(x), Z(z), 0, X(x), Z(z), r * px), q = k > 0.5 ? a.ground[1] : a.ground[2];
      g.addColorStop(0, css(q, 0.4)); g.addColorStop(1, css(q, 0)); c.fillStyle = g; c.fillRect(X(x - r), Z(z - r), r * 2 * px, r * 2 * px);
    }
    // The way to the gate.
    const blob = (x: number, z: number, r: number, k: number, o: number) => { const g = c.createRadialGradient(X(x), Z(z), 0, X(x), Z(z), r * px); g.addColorStop(0, css(k, o)); g.addColorStop(0.6, css(k, o * 0.7)); g.addColorStop(1, css(k, 0)); c.fillStyle = g; c.fillRect(X(x - r), Z(z - r), r * 2 * px, r * 2 * px); };
    const z0 = w.m.rings[0]!.z0;
    for (let z = z0 - 130; z < z0 + 4; z += 0.8) { blob(pathX(z - z0) + rng.range(-0.8, 0.8), z, rng.range(2.6, 4.4), a.path, 0.35); if (rng.chance(0.5)) blob(pathX(z - z0) + (rng.chance(0.5) ? 1.1 : -1.1), z, 0.7, a.ground[2], 0.35); }
    // Paved yards inside the walls.
    w.m.rings.forEach((r, i) => {
      c.fillStyle = css(a.path, 0.92); c.fillRect(X(-r.hw), Z(r.z0), r.hw * 2 * px, (r.z1 - r.z0) * px);
      const s = 1.5;
      for (let z = r.z0; z < r.z1; z += s) for (let x = -r.hw + (Math.round((z - r.z0) / s) % 2) * 0.75; x < r.hw; x += s) { c.fillStyle = css(rng.chance(0.5) ? 0x000000 : 0xffffff, rng.range(0.02, 0.11)); c.fillRect(X(x) + 0.6, Z(z) + 0.6, s * px - 1.2, s * px - 1.2); }
      for (let q = 0; q < 60; q++) blob(rng.range(-r.hw + 3, r.hw - 3), rng.range(r.z0 + 3, r.z1 - 3), rng.range(1, 3.4), i % 2 ? a.ground[2] : a.ground[0], 0.3);
      // Soft shadow at the foot of the walls.
      for (const [x0, y0, x1, y1] of [[-r.hw, r.z0, -r.hw + 3, r.z0], [r.hw, r.z0, r.hw - 3, r.z0]] as const) { const g = c.createLinearGradient(X(x0), 0, X(x1), 0); g.addColorStop(0, 'rgba(20,12,8,.5)'); g.addColorStop(1, 'rgba(20,12,8,0)'); c.fillStyle = g; c.fillRect(Math.min(X(x0), X(x1)), Z(y0), 3 * px, (r.z1 - r.z0) * px); void y1; }
    });
  });
  map.wrapS = map.wrapT = THREE.ClampToEdgeWrapping; map.anisotropy = 8;
  const grain = canvasTexture(256, (c, s) => { const d = c.createImageData(s, s); for (let i = 0; i < s * s; i++) { const x = i % s, y = Math.floor(i / s), v = 128 + (hash(x, y) - 0.5) * 70 + (hash(Math.floor(x / 4), Math.floor(y / 4)) - 0.5) * 60 + (hash(Math.floor(x / 13), Math.floor(y / 13)) - 0.5) * 36; d.data.set([v, v, v, 255], i * 4); } c.putImageData(d, 0, 0); });
  grain.colorSpace = THREE.NoColorSpace;
  const gm = new THREE.MeshStandardMaterial({ map, roughness: 0.96 });
  gm.onBeforeCompile = (s) => {
    s.uniforms.grain = { value: grain };
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D grain;').replace('#include <map_fragment>', '#include <map_fragment>\nfloat gr = texture2D(grain, vMapUv * 95.0).r * texture2D(grain, vMapUv * 23.0).r * 4.0; diffuseColor.rgb *= mix(1.0, gr, 0.42);');
  };
  const N = 120, g = new THREE.PlaneGeometry(SIZE, SIZE, N, N);
  g.rotateX(-Math.PI / 2);
  const p = g.attributes.position!, uv = g.attributes.uv!;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i) + cz; p.setY(i, groundHeight(w, x, z)); p.setZ(i, z); uv.setXY(i, (x + SIZE / 2) / SIZE, 1 - (z - cz + SIZE / 2) / SIZE); }
  g.computeVertexNormals();
  const ground = new THREE.Mesh(g, gm);
  ground.receiveShadow = true;
  group.add(ground);

  // Mountains far away.
  const mb = new Builder(), fogC = new THREE.Color(a.fog);
  for (let i = 0; i < 26; i++) {
    const q = (i / 26) * Math.PI * 2 + rng.range(-0.08, 0.08), d = rng.range(185, 245), h = rng.range(36, 88);
    mb.add(rock(i % 5), new THREE.Color(a.hill).lerp(fogC, 0.62).getHex(), [Math.sin(q) * d, -6, cz + Math.cos(q) * d], [0, rng.range(0, 6), 0], [rng.range(36, 62), h, rng.range(36, 62)]);
    if (h > 62 && a.style !== 'sand') mb.add(rock(i % 5), 0xf4f7fb, [Math.sin(q) * d, h * 0.5 - 6, cz + Math.cos(q) * d], [0, 0, 0], [20, h * 0.36, 20]);
  }
  const mountains = new THREE.Mesh(mb.build(true), paint());
  (mountains.material as THREE.MeshStandardMaterial).fog = false;
  group.add(mountains);

  // Trees, rocks, and bushes outside the field.
  const spots: Record<string, THREE.Matrix4[]> = {};
  const put = (k: string, x: number, z: number, s: number) => { (spots[k] ??= []).push(new THREE.Matrix4().compose(new THREE.Vector3(x, groundHeight(w, x, z) - 0.1, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rng.range(0, 6.3), 0)), new THREE.Vector3(s, s * rng.range(0.85, 1.2), s))); };
  const many = a.style === 'sand' || a.style === 'dark' ? 90 : tier > 0 ? 230 : 140;
  for (let i = 0; i < many * 3 && (spots.n?.length ?? 0) < many; i++) {
    const x = rng.range(-125, 125), z = rng.range(w.bound.z0 - 60, w.bound.z1 + 70), b = w.bound;
    if (Math.abs(x) < b.x + 2 && z > b.z0 - 2 && z < b.z1 + 2) continue;
    if (Math.abs(x) < 14 && z < b.z0) continue;
    if (fbm(x * 0.03 + 4, z * 0.03) < 0.36) continue;
    put(rng.pick(a.trees), x, z, rng.range(0.85, 1.5)); (spots.n ??= []).push(new THREE.Matrix4());
  }
  delete spots.n;
  for (let i = 0; i < 70; i++) { const s = rng.chance(0.5) ? 1 : -1; put('rock', s * rng.range(w.bound.x, w.bound.x + 45), rng.range(w.bound.z0 - 20, w.bound.z1 + 20), rng.range(0.6, 3.2)); }
  // Small things in the field, which nobody can bump into.
  for (let i = 0; i < 90; i++) { const x = rng.range(-w.bound.x, w.bound.x), z = rng.range(w.bound.z0, w.bound.z1); if (w.zone(x, z) || w.zone(x + 3, z) || w.zone(x - 3, z) || Math.abs(x - pathX(z)) < 6) continue; put(a.grass && i % 3 ? 'bush' : 'pebble', x, z, rng.range(0.5, 1)); }
  for (const [k, list] of Object.entries(spots)) {
    const m = new THREE.InstancedMesh(k === 'rock' ? stones(a.rock, 0) : k === 'pebble' ? stones(a.rock, 1) : k === 'bush' ? bush(a) : tree(k as Tree, a), paint(), list.length);
    list.forEach((q, i) => m.setMatrixAt(i, q));
    m.castShadow = k !== 'pebble'; m.receiveShadow = true;
    group.add(m);
  }

  // Grass that moves in the wind.
  if (a.grass) {
    const n = tier > 0 ? 15000 : 6500, blade = new THREE.BufferGeometry();
    blade.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-0.05, 0, 0, 0.05, 0, 0, 0.02, 0.62, 0.05, 0.05, 0, 0.06, 0.13, 0, 0.0, 0.2, 0.42, 0.08, -0.14, 0, -0.04, -0.06, 0, -0.06, -0.2, 0.5, -0.05]), 3));
    const m = new THREE.InstancedMesh(blade, new THREE.ShaderMaterial({
      side: THREE.DoubleSide, fog: true, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), t: { value: 0 }, lo: { value: new THREE.Color(a.grass[0]) }, hi: { value: new THREE.Color(a.grass[1]) }, light: { value: a.stars ? 0.55 : 1 } },
      vertexShader: `varying float h; varying float r; uniform float t;\n#include <fog_pars_vertex>
        void main(){ h=position.y/.62; vec4 p=instanceMatrix*vec4(position,1.); r=fract(sin(dot(instanceMatrix[3].xz,vec2(12.9,78.2)))*437.5); float s=sin(t*1.7+p.x*.35+p.z*.27)+.5*sin(t*3.9+p.x*1.3); p.x+=s*.11*h*h; p.z+=s*.06*h*h; vec4 mvPosition=viewMatrix*modelMatrix*p; gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}`,
      fragmentShader: `varying float h; varying float r; uniform vec3 lo, hi; uniform float light;\n#include <common>\n#include <fog_pars_fragment>
        void main(){ gl_FragColor=vec4(mix(lo*.75,hi,h*(.55+.45*r))*light,1.);\n#include <colorspace_fragment>\n#include <fog_fragment>\n}`,
    }), n);
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3();
    let k = 0;
    for (let i = 0; i < n * 4 && k < n; i++) {
      const x = rng.range(-78, 78), z = rng.range(w.bound.z0 - 14, w.bound.z1 + 14), z0 = w.m.rings[0]!.z0;
      if (w.zone(x, z) || w.zone(x + 1.5, z) || w.zone(x - 1.5, z) || w.zone(x, z + 1.6) || Math.abs(x - pathX(z - z0)) < 3.4 + noise(x, z) * 2 && z < z0 || fbm(x * 0.07, z * 0.07) < 0.4) continue;
      const s = rng.range(0.6, 1.35); M.compose(P.set(x, groundHeight(w, x, z), z), Q.setFromEuler(E.set(0, rng.range(0, 6.3), 0)), S.set(s, s, s)); m.setMatrixAt(k++, M);
    }
    m.count = k; m.frustumCulled = false;
    group.add(m);
    ticks.push((t) => { (m.material as THREE.ShaderMaterial).uniforms.t!.value = t; });
  }
  return { group, tick: (t, cam) => { for (const f of ticks) f(t, cam); } };
}

function stones(c: number, small: number): THREE.BufferGeometry { const b = new Builder(); b.add(rock(1), c, [0, small ? 0.03 : 0.3, 0], [0, 0, 0], small ? [0.35, 0.12, 0.3] : [1.1, 0.85, 0.95]); b.add(rock(2), new THREE.Color(c).multiplyScalar(0.88).getHex(), [small ? 0.6 : 1.1, small ? 0.02 : 0.05, 0.3], [0, 1, 0], small ? [0.2, 0.09, 0.2] : [0.6, 0.5, 0.55]); return b.build(true); }
function bush(a: Air): THREE.BufferGeometry { const b = new Builder(), [lo, hi] = a.grass!; for (let i = 0; i < 5; i++) b.add(rock(i), i % 2 ? lo : new THREE.Color(lo).lerp(new THREE.Color(hi), 0.4).getHex(), [Math.cos(i * 1.4) * 0.38, 0.22 + (i % 2) * 0.16, Math.sin(i * 1.4) * 0.38], [0, i, 0], [0.44, 0.36, 0.44]); for (let i = 0; i < 7; i++) b.add(ball(6, 5), [0xffffff, 0xf06060, 0xffd24a][i % 3]!, [Math.cos(i * 2.2) * 0.55, 0.48 + (i % 3) * 0.08, Math.sin(i * 2.2) * 0.55], [0, 0, 0], 0.05, { glow: 0.1 }); return b.build(true); }

function tree(k: Tree, a: Air): THREE.BufferGeometry {
  const b = new Builder(), bark = 0x5f4229, mix = (x: number, y: number, t: number) => new THREE.Color(x).lerp(new THREE.Color(y), t).getHex();
  const night = a.stars ? 0.7 : 1, leaf = (c: number) => new THREE.Color(c).multiplyScalar(night).getHex();
  switch (k) {
    case 'pine': case 'snowpine':
      b.add(rod(0.6, 7), bark, [0, 1.5, 0], [0, 0, 0], [0.32, 3.4, 0.32]);
      for (let i = 0; i < 5; i++) { b.add(cone(9), leaf(mix(0x24502c, 0x3f7a3a, i / 5)), [0, 2.9 + i * 1.45, 0], [0.05 * (i % 2 ? 1 : -1), i, 0], [2.5 - i * 0.44, 2.7, 2.5 - i * 0.44]); if (k === 'snowpine') b.add(cone(9), 0xf5faff, [0, 3.35 + i * 1.45, 0], [0.05 * (i % 2 ? 1 : -1), i, 0], [2.05 - i * 0.38, 2.0, 2.05 - i * 0.38], { rough: 0.6 }); } break;
    case 'oak': case 'olive': {
      const o = k === 'olive', s = o ? 0.72 : 1; b.add(rod(0.55, 7), bark, [0, 1.6 * s, 0], [0.05, 0, 0.08], [0.42 * s, 3.6 * s, 0.42 * s]);
      for (let i = 0; i < 8; i++) { const q = i * 2.4, r = i ? 1.5 * s : 0; b.add(rock(i % 5), leaf(mix(o ? 0x6d7f4a : 0x3a6b28, o ? 0x9aa872 : 0x7fae45, (i % 4) / 4)), [Math.cos(q) * r, (4.1 + (i % 3) * 0.75) * s, Math.sin(q) * r], [0, i, 0], [1.65 * s, 1.35 * s, 1.65 * s]); } break;
    }
    case 'cypress': b.add(rod(0.7, 7), bark, [0, 0.7, 0], [0, 0, 0], [0.24, 1.6, 0.24]); for (let i = 0; i < 4; i++) b.add(rock(i), leaf(mix(0x274d2c, 0x3f6d3a, i / 4)), [0, 2.4 + i * 1.7, 0], [0, i, 0], [1.05 - i * 0.17, 1.9, 1.05 - i * 0.17]); break;
    case 'poplar': b.add(rod(0.7, 7), 0x8d8270, [0, 1.5, 0], [0, 0, 0], [0.26, 3.4, 0.26]); for (let i = 0; i < 5; i++) b.add(rock(i), leaf(mix(a.style === 'steppe' ? 0xb8862e : 0x567f34, a.style === 'steppe' ? 0xe0b048 : 0x8fb04e, i / 5)), [Math.sin(i) * 0.2, 3.4 + i * 1.3, 0], [0, i, 0], [1.4 - i * 0.18, 1.5, 1.4 - i * 0.18]); break;
    case 'palm':
      for (let i = 0; i < 7; i++) b.add(rod(0.85, 8), i % 2 ? 0x8a6a42 : 0x77592f, [Math.sin(i * 0.16) * i * 0.09, 0.45 + i * 0.9, 0], [0, 0, -0.1 - i * 0.02], [0.27 - i * 0.012, 0.95, 0.27 - i * 0.012]);
      for (let i = 0; i < 9; i++) { const q = (i / 9) * 6.283, c = Math.cos(q), s = Math.sin(q); for (let j = 0; j < 4; j++) b.add(ball(6, 4), leaf(j % 2 ? 0x4f8a35 : 0x5f9c3c), [0.55 + c * (0.5 + j * 0.72), 6.75 + 0.3 - j * j * 0.17 + (i % 2) * 0.15, s * (0.5 + j * 0.72)], [0, -q, -0.1 - j * 0.28], [0.56, 0.045, 0.3 - j * 0.045]); }
      for (let i = 0; i < 4; i++) b.add(ball(7, 6), 0x7a4a22, [0.5 + Math.cos(i * 1.6) * 0.22, 6.5, Math.sin(i * 1.6) * 0.22], [0, 0, 0], 0.15); break;
    case 'dead': b.add(rod(0.5, 6), 0x5a4a40, [0, 1.8, 0], [0.06, 0, 0.05], [0.3, 3.8, 0.3]); for (let i = 0; i < 7; i++) { const q = i * 2.1; b.add(cone(5), 0x5a4a40, [Math.cos(q) * 0.75, 2.6 + i * 0.33, Math.sin(q) * 0.75], [Math.sin(q) * 0.95, 0, -Math.cos(q) * 0.95], [0.1, 2 - i * 0.14, 0.1]); } break;
  }
  return b.build(true);
}
