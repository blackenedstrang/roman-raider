import * as THREE from 'three';

/** Noise that repeats without a seam. */
function noise(px: number, py: number, seed: number): (x: number, y: number) => number {
  const v = Array.from({ length: px * py }, (_, i) => { const q = Math.sin((i + 1) * 127.1 + seed * 311.7) * 43758.5453; return q - Math.floor(q); });
  const at = (x: number, y: number) => v[(((y % py) + py) % py) * px + (((x % px) + px) % px)]!, s = (t: number) => t * t * (3 - 2 * t);
  return (x, y) => { x *= px; y *= py; const i = Math.floor(x), j = Math.floor(y), f = s(x - i), g = s(y - j); return (at(i, j) * (1 - f) + at(i + 1, j) * f) * (1 - g) + (at(i, j + 1) * (1 - f) + at(i + 1, j + 1) * f) * g; };
}
/** Four height maps in one small picture. Red: dents and pores. Green: threads. Blue: rings of a mail shirt. Alpha: hair and the lines of wood. */
let detail: THREE.DataTexture | null = null;
function detailMap(): THREE.DataTexture {
  if (detail) return detail;
  const N = 256, d = new Uint8Array(N * N * 4), rough = [8, 17, 37, 80].map((p, i) => noise(p, p, i + 1)), hair = [[40, 3], [90, 5], [18, 2]].map(([x, y], i) => noise(x!, y!, i + 9)), T = 16, RX = 8, RY = 10;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = i / N, y = j / N, o = (j * N + i) * 4;
    const r = rough[0]!(x, y) * 0.4 + rough[1]!(x, y) * 0.28 + rough[2]!(x, y) * 0.2 + rough[3]!(x, y) * 0.12;
    const over = (Math.floor(x * T) + Math.floor(y * T)) % 2 === 0, warp = Math.sin((x * T % 1) * Math.PI), weft = Math.sin((y * T % 1) * Math.PI), g = over ? Math.max(warp, weft * 0.45) : Math.max(weft, warp * 0.45);
    let ring = 0;
    for (let q = -1; q <= 1; q++) for (let p = -1; p <= 1; p++) {
      const row = Math.floor(y * RY) + q, cx = (Math.floor(x * RX) + p + 0.5 + (((row % 2) + 2) % 2) * 0.5) / RX, cy = (row + 0.5) / RY, dx = (x - cx) * RX, dy = (y - cy) * RY * 0.8, l = Math.hypot(dx, dy), t = Math.max(0, 1 - ((l - 0.48) / 0.16) ** 2);
      ring = Math.max(ring, t * (0.72 + (row % 2 ? 0.45 : -0.45) * dx));
    }
    const h = hair[0]!(x, y) * 0.45 + hair[1]!(x, y) * 0.3 + hair[2]!(x, y) * 0.25;
    d.set([r * 255, g * 255, Math.min(1, ring) * 255, h * 255], o);
  }
  detail = new THREE.DataTexture(d, N, N, THREE.RGBAFormat);
  detail.wrapS = detail.wrapT = THREE.RepeatWrapping; detail.magFilter = THREE.LinearFilter; detail.minFilter = THREE.LinearMipmapLinearFilter; detail.generateMipmaps = true; detail.anisotropy = 4; detail.needsUpdate = true;
  return detail;
}

/** The signs on shields and capes. Red: gold. Green: dark paint. Blue: white paint. The fields are in `SIGN`. */
export const SIGN = { legion: [0, 0, 0.25, 1], lambda: [0.25, 0.5, 0.25, 0.5], rose: [0.5, 0.5, 0.25, 0.5], eagle: [0.75, 0.5, 0.25, 0.5], spiral: [0.25, 0, 0.25, 0.5], claws: [0.5, 0, 0.25, 0.5], waves: [0.75, 0, 0.25, 0.5] } as const;
let signs: THREE.CanvasTexture | null = null;
function signMap(): THREE.CanvasTexture {
  if (signs) return signs;
  const c = document.createElement('canvas'), x = c.getContext('2d')!, GOLD = '#f00', DARK = '#0f0', WHITE = '#00f'; c.width = 1024; c.height = 512;
  x.globalCompositeOperation = 'source-over'; x.fillStyle = '#000'; x.fillRect(0, 0, 1024, 512); x.lineCap = 'round'; x.lineJoin = 'round';
  const field = (cx: number, cy: number, f: () => void) => { x.save(); x.translate(cx, cy); f(); x.restore(); };
  const path = (p: number[][], fill: string | null, line = 0, stroke = GOLD) => { x.beginPath(); p.forEach(([a, b], i) => (i ? x.lineTo(a!, b!) : x.moveTo(a!, b!))); if (fill) { x.closePath(); x.fillStyle = fill; x.fill(); } if (line) { x.lineWidth = line; x.strokeStyle = stroke; x.stroke(); } };
  const feather = (a: number, from: number, to: number, w: number, fill: string) => { x.save(); x.rotate(a); x.beginPath(); x.moveTo(from, 0); x.quadraticCurveTo((from + to) / 2, -w, to, -w * 0.15); x.quadraticCurveTo((from + to) / 2, w, from, 0); x.fillStyle = fill; x.fill(); x.restore(); };
  // Legion: wings and thunderbolts around the boss.
  field(128, 256, () => {
    x.strokeStyle = GOLD; x.lineWidth = 7; x.strokeRect(-112, -240, 224, 480); x.lineWidth = 2; x.strokeRect(-102, -230, 204, 460);
    for (const v of [1, -1]) for (const s of [1, -1]) {
      x.save(); x.scale(s, v);
      for (let i = 0; i < 6; i++) { x.save(); x.translate(10 + i * 3, 60 + i * 21); feather(-0.5 + i * 0.1, 0, 82 - i * 7, 11, GOLD); x.restore(); }
      path([[4, 62], [4, 214], [12, 196], [20, 196], [4, 226]], GOLD); path([[26, 70], [58, 112], [46, 116], [84, 172], [40, 130], [54, 126]], GOLD);
      x.restore();
    }
    x.beginPath(); x.arc(0, 0, 50, 0, 7); x.lineWidth = 6; x.strokeStyle = GOLD; x.stroke();
  });
  const rim = (r = 112) => { x.beginPath(); x.arc(0, 0, r, 0, 7); x.lineWidth = 8; x.strokeStyle = GOLD; x.stroke(); };
  field(384, 128, () => { rim(); path([[-72, 78], [-14, -80], [14, -80], [72, 78], [42, 78], [0, -34], [-42, 78]], GOLD); });
  field(640, 128, () => { rim(); for (let i = 0; i < 16; i++) feather((i * Math.PI) / 8, 34, i % 2 ? 78 : 100, 10, i % 2 ? WHITE : GOLD); for (let i = 0; i < 40; i++) { x.beginPath(); x.arc(Math.cos((i * Math.PI) / 20) * 104, Math.sin((i * Math.PI) / 20) * 104, 3, 0, 7); x.fillStyle = WHITE; x.fill(); } });
  field(896, 128, () => { // An eagle with open wings.
    for (const s of [1, -1]) { x.save(); x.scale(s, 1); for (let i = 0; i < 7; i++) { x.save(); x.translate(12 + i * 8, -22 - i * 3); feather(0.95 - i * 0.2, 0, 66 + i * 7, 9, GOLD); x.restore(); } path([[0, 30], [16, 88], [6, 80], [0, 94]], GOLD); x.restore(); }
    path([[-14, -26], [14, -26], [16, 18], [0, 44], [-16, 18]], GOLD); x.beginPath(); x.arc(0, -42, 13, 0, 7); x.fillStyle = GOLD; x.fill(); path([[8, -48], [26, -40], [8, -36]], GOLD);
  });
  field(384, 384, () => { x.lineWidth = 15; x.strokeStyle = DARK; for (let k = 0; k < 4; k++) { x.rotate(Math.PI / 2); x.beginPath(); for (let i = 0; i <= 30; i++) { const t = i / 30, r = 30 + t * 78, a = t * 2.1; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.stroke(); } });
  field(640, 384, () => { rim(116); for (const i of [-1, 0, 1]) path([[-62 + i * 34, -78], [-18 + i * 34, -6], [30 + i * 34, 82], [-6 + i * 34, 14], [-50 + i * 34, -70]], GOLD); });
  field(896, 384, () => { rim(); x.lineWidth = 9; for (let r = 0; r < 3; r++) { x.beginPath(); for (let i = 0; i <= 96; i++) { const a = (i / 96) * Math.PI * 2, q = 52 + r * 19 + Math.sin(a * 12) * 6; x.lineTo(Math.cos(a) * q, Math.sin(a) * q); } x.strokeStyle = r % 2 ? GOLD : WHITE; x.stroke(); } });
  signs = new THREE.CanvasTexture(c); signs.colorSpace = THREE.NoColorSpace; signs.anisotropy = 4;
  return signs;
}

/**
 * A material that takes color, metal, roughness, glow, and the kind of surface from each point. `flash` makes the figure white or red for a moment.
 * The kinds (`K` in build.ts) add threads, scratches, rings, pores, or hair. They follow the figure at rest, so they stick to it when it moves.
 */
export interface Paint extends THREE.MeshStandardMaterial { flash: { value: THREE.Vector4 } }
/** 1 draws all of a surface, and 0 leaves its depth away for a slow device. All materials share it, so a change needs no new program. */
export const fine = { value: 1 };
export function paint(o: THREE.MeshStandardMaterialParameters = {}): Paint {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1, ...o }) as Paint;
  m.flash = { value: new THREE.Vector4(1, 0.2, 0.1, 0) };
  m.onBeforeCompile = (s) => {
    s.uniforms.flash = m.flash; s.uniforms.fine = fine; s.uniforms.detailMap = { value: detailMap() }; s.uniforms.signMap = { value: signMap() };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 mr; varying vec4 vMr; varying vec3 vRest; varying vec3 vRestN; varying vec2 vSign;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvMr = mr; vRest = position; vRestN = normal; vSign = uv;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec4 vMr; varying vec3 vRest; varying vec3 vRestN; varying vec2 vSign; uniform vec4 flash; uniform float fine; uniform sampler2D detailMap; uniform sampler2D signMap;
        float wearRough = 0.0, wearMetal = 0.0; vec2 wearSlope = vec2(0.0);
        vec3 bend(vec3 p, vec3 n, vec2 d, float face) {
          vec3 sx = dFdx(p), sy = dFdy(p), r1 = cross(sy, n), r2 = cross(n, sx);
          float det = dot(sx, r1) * face;
          return normalize(abs(det) * n - sign(det) * (d.x * r1 + d.y * r2));
        }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        {
          float kind = floor(vMr.w + 0.5);
          vec3 px = dFdx(vRest), py = dFdy(vRest), ax = abs(vRestN);
          vec2 sx = dFdx(vSign), sy = dFdy(vSign);
          if (kind > 0.5) {
            // Look at the surface from its widest side.
            vec2 q, qx, qy;
            if (ax.y > ax.x && ax.y > ax.z) { q = vRest.xz; qx = px.xz; qy = py.xz; } else if (ax.x > ax.z) { q = vRest.zy; qx = px.zy; qy = py.zy; } else { q = vRest.xy; qx = px.xy; qy = py.xy; }
            // The size of the pattern, which picture, how deep it is, and how much it changes the color.
            float size = 7.0, deep = 0.0006, tone = 0.12; vec4 pick = vec4(1.0, 0.0, 0.0, 0.0);
            if (kind < 1.5) { size = 14.0; deep = 0.0005; tone = 0.10; }
            else if (kind < 2.5) { size = 21.0; deep = 0.0007; tone = 0.2; pick = vec4(0.0, 1.0, 0.0, 0.0); }
            else if (kind < 3.5) { size = 9.0; deep = 0.0022; tone = 0.34; }
            else if (kind < 4.5) { size = 5.0; deep = 0.0011; tone = 0.16; }
            else if (kind < 5.5) { size = 15.0; deep = 0.0030; tone = 0.7; pick = vec4(0.0, 0.0, 1.0, 0.0); }
            else if (kind < 6.5) { size = 4.0; deep = 0.0050; tone = 0.75; pick = vec4(0.0, 0.0, 0.0, 1.0); }
            else if (kind < 7.5) { size = 2.2; deep = 0.0022; tone = 0.45; pick = vec4(0.0, 0.0, 0.0, 1.0); }
            else if (kind < 8.5) { size = 1.9; deep = 0.0120; tone = 0.3; }
            else if (kind < 9.5) { size = 6.0; deep = 0.0007; tone = 0.16; pick = vec4(0.3, 0.0, 0.0, 0.7); }
            // A sign on a cape lies on cloth, and a sign on a shield on wood.
            else if (vMr.y > 0.75) { size = 21.0; deep = 0.0007; tone = 0.2; pick = vec4(0.0, 1.0, 0.0, 0.0); }
            else { size = 6.0; deep = 0.0010; tone = 0.12; }
            vec2 t = q * size, tx = qx * size, ty = qy * size;
            float h = dot(textureGrad(detailMap, t, tx, ty), pick);
            float spots = 0.0;
            // A slow device draws the pattern without its depth and without the big soft spots, which give each surface more than one color.
            if (fine > 0.5) {
              wearSlope = vec2(dot(textureGrad(detailMap, t + tx, tx, ty), pick) - h, dot(textureGrad(detailMap, t + ty, tx, ty), pick) - h) * deep;
              spots = textureGrad(detailMap, q * 1.3 + 0.37, qx * 1.3, qy * 1.3).r - 0.5;
            }
            diffuseColor.rgb *= 1.0 + (h - 0.55) * tone * 2.0 + spots * (kind < 1.5 ? 0.12 : kind > 8.5 && kind < 9.5 ? 0.22 : kind > 3.5 && kind < 4.5 ? 0.24 : 0.42);
            if (kind < 1.5) diffuseColor.r *= 1.0 + spots * 0.12;
            if (kind > 3.5 && kind < 4.5) { wearRough = (h - 0.5) * 0.4 + spots * 0.4; diffuseColor.rgb *= 1.0 - max(0.0, -spots) * 0.4; }
            if (kind > 2.5 && kind < 3.5) wearRough = (0.5 - h) * 0.4;
            if (kind > 9.5) {
              vec3 e = textureGrad(signMap, vSign, sx, sy).rgb;
              // Old paint has scratches, but the sign on a cape has none.
              float scratch = vMr.y > 0.75 ? 0.0 : smoothstep(0.60, 0.68, h + spots * 0.5);
              diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.22, e.g); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.82, 0.78, 0.68), e.b);
              diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.80, 0.50, 0.14), e.r); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.20, 0.10, 0.05), scratch * 0.55 * (1.0 - e.r));
              wearMetal = e.r * 0.85; wearRough = -e.r * 0.12 + scratch * 0.3;
            }
          }
        }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(vMr.y + wearRough, 0.08, 1.0);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = min(1.0, vMr.x + wearMetal);')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nif (vMr.w > 0.5 && fine > 0.5) normal = bend(-vViewPosition, normal, wearSlope, faceDirection);')
      .replace('#include <emissivemap_fragment>', `
        totalEmissiveRadiance += diffuseColor.rgb * vMr.z;
        float rim = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 3.0);
        // Light goes a little way into skin, so its edges are warm.
        totalEmissiveRadiance += diffuseColor.rgb * rim * (vMr.w > 0.5 && vMr.w < 1.5 ? vec3(0.42, 0.24, 0.18) : vec3(vMr.w > 1.5 ? 0.2 : 0.35));
        totalEmissiveRadiance += flash.rgb * flash.a * (0.35 + rim);`);
  };
  m.customProgramCacheKey = () => 'paint';
  return m;
}

export function canvasTexture(size: number, draw: (c: CanvasRenderingContext2D, s: number) => void, repeat = 1): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d')!, size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
