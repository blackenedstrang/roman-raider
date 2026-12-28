import * as THREE from 'three';
import type { Danger } from '../sim/types';

interface Bit { x: number; y: number; z: number; vx: number; vy: number; vz: number; r: number; g: number; b: number; size: number; grow: number; life: number; age: number; g0: number; drag: number }
/** Small round clouds: one kind for light (sparks, fire), one for dust. */
class Cloud {
  readonly points: THREE.Points;
  private bits: Bit[] = [];
  private pos: Float32Array; private col: Float32Array; private size: Float32Array;
  constructor(private max: number, light: boolean) {
    const g = new THREE.BufferGeometry();
    this.pos = new Float32Array(max * 3); this.col = new Float32Array(max * 4); this.size = new Float32Array(max);
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3)); g.setAttribute('c', new THREE.BufferAttribute(this.col, 4)); g.setAttribute('s', new THREE.BufferAttribute(this.size, 1));
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: light ? THREE.AdditiveBlending : THREE.NormalBlending, uniforms: { k: { value: 600 } },
      vertexShader: 'attribute vec4 c; attribute float s; varying vec4 v; uniform float k; void main(){ v=c; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=min(s*k/max(.5,-p.z), 420.); }',
      fragmentShader: `varying vec4 v; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=${light ? 'pow(max(0.,1.-d),1.6)' : 'smoothstep(1.,.35,d)'}; if(a*v.a<.01) discard; gl_FragColor=vec4(v.rgb,a*v.a);\n#include <colorspace_fragment>\n}`,
    }));
    this.points.frustumCulled = false; this.points.renderOrder = light ? 6 : 5;
  }
  add(b: Partial<Bit> & { x: number; y: number; z: number }, c: number): void {
    if (this.bits.length >= this.max) this.bits.shift();
    this.bits.push({ vx: 0, vy: 0, vz: 0, size: 0.3, grow: 0, life: 0.6, age: 0, g0: 0, drag: 2, r: ((c >> 16) & 255) / 255, g: ((c >> 8) & 255) / 255, b: (c & 255) / 255, ...b });
  }
  tick(dt: number, k: number): void {
    (this.points.material as THREE.ShaderMaterial).uniforms.k!.value = k;
    this.bits = this.bits.filter((b) => (b.age += dt) < b.life);
    this.bits.forEach((b, i) => {
      const f = Math.exp(-b.drag * dt); b.vx *= f; b.vz *= f; b.vy = b.vy * f - b.g0 * dt; b.x += b.vx * dt; b.y = Math.max(0.05, b.y + b.vy * dt); b.z += b.vz * dt;
      const t = b.age / b.life; this.pos.set([b.x, b.y, b.z], i * 3); this.col.set([b.r, b.g, b.b, Math.min(1, t * 8) * (1 - t)], i * 4); this.size[i] = b.size + b.grow * t;
    });
    const g = this.points.geometry; g.setDrawRange(0, this.bits.length);
    for (const n of ['position', 'c', 's']) g.attributes[n]!.needsUpdate = true;
  }
}

export class Effects {
  readonly group = new THREE.Group();
  readonly light = new Cloud(900, true);
  readonly dust = new Cloud(700, false);
  private rings: { m: THREE.Mesh; t: number; dur: number; size: number }[] = [];
  private arcs: { m: THREE.Mesh; t: number; on: boolean }[] = [];
  private zones = new Map<number, THREE.Mesh>();
  private zoneG = { circle: new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), line: new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2).translate(0, 0, 0.5) };
  constructor() {
    this.group.add(this.light.points, this.dust.points);
    const arc = new THREE.RingGeometry(0.62, 1, 30, 1, 0, 2.5);
    for (let i = 0; i < 5; i++) {
      const m = new THREE.Mesh(arc, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { t: { value: 0 }, c: { value: new THREE.Color(1, 1, 1) } }, vertexShader: 'varying vec2 p; void main(){ p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 p; uniform float t; uniform vec3 c; void main(){ float a=atan(p.y,p.x)/2.5, r=(length(p)-.62)/.38; float head=t*1.9; float k=smoothstep(head-.75,head,a)*step(a,head)*(1.-smoothstep(.45,1.,t)); gl_FragColor=vec4(c, k*pow(r,1.6)*.95); }' }));
      m.visible = false; m.renderOrder = 7; this.group.add(m); this.arcs.push({ m, t: 0, on: false });
    }
  }
  slash(x: number, y: number, z: number, yaw: number, n: number, size: number, c: number): void {
    const a = this.arcs.find((q) => !q.on) ?? this.arcs[0]!;
    a.on = true; a.t = 0; a.m.visible = true; a.m.position.set(x, y, z); a.m.scale.set(size, size, 1);
    // The arc starts at one side and ends at the other. The third blow goes from the top to the ground.
    a.m.rotation.set(0, 0, 0); a.m.rotation.order = 'YXZ';
    if (n === 3) { a.m.rotation.set(0, yaw - Math.PI / 2, 0); a.m.scale.set(size, -size, 1); a.m.rotation.z = 0; a.m.scale.set(size, size, 1); a.m.rotation.set(0, yaw + Math.PI / 2, 0.35); }
    else { a.m.rotation.set(Math.PI / 2 - (n === 1 ? 0.12 : -0.12), yaw, -1.25 + Math.PI / 2); if (n === 2) a.m.scale.set(-size, size, 1); }
    ((a.m.material as THREE.ShaderMaterial).uniforms.c!.value as THREE.Color).set(c);
  }
  wave(x: number, z: number, size: number, c: number, dur = 0.45): void {
    const m = new THREE.Mesh(this.zoneG.circle, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { t: { value: 0 }, c: { value: new THREE.Color(c) } }, vertexShader: 'varying vec2 p; void main(){ p=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 p; uniform float t; uniform vec3 c; void main(){ float d=length(p); float k=smoothstep(t-.3,t,d)*smoothstep(t+.02,t,d)*(1.-t); gl_FragColor=vec4(c,k*1.4); }' }));
    m.position.set(x, 0.12, z); m.scale.setScalar(size); m.renderOrder = 4; this.group.add(m); this.rings.push({ m, t: 0, dur, size });
  }
  spark(x: number, y: number, z: number, n: number, c: number, v = 7): void { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, e = Math.random() * 2 - 0.5, q = v * (0.4 + Math.random() * 0.8); this.light.add({ x, y, z, vx: Math.cos(a) * q, vz: Math.sin(a) * q, vy: e * q * 0.7 + 1, size: 0.1 + Math.random() * 0.16, life: 0.25 + Math.random() * 0.35, g0: 14, drag: 2.5 }, c); } }
  flash(x: number, y: number, z: number, size: number, c: number): void { this.light.add({ x, y, z, size, grow: size, life: 0.13, drag: 0 }, c); }
  puff(x: number, y: number, z: number, n: number, c: number, size = 0.8, v = 2.4): void { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, q = v * Math.random(); this.dust.add({ x: x + Math.cos(a) * 0.3, y: y + Math.random() * 0.4, z: z + Math.sin(a) * 0.3, vx: Math.cos(a) * q, vz: Math.sin(a) * q, vy: 0.4 + Math.random() * 1.4, size: size * (0.6 + Math.random() * 0.7), grow: size * 1.3, life: 0.6 + Math.random() * 0.7, drag: 2.4 }, c); } }
  fire(x: number, y: number, z: number, size = 0.4): void { this.light.add({ x: x + (Math.random() - 0.5) * size * 0.5, y, z: z + (Math.random() - 0.5) * size * 0.5, vy: 1.6 + Math.random(), size: size * (0.7 + Math.random() * 0.6), grow: -size * 0.6, life: 0.35 + Math.random() * 0.3, drag: 0.5 }, Math.random() < 0.5 ? 0xff7a1c : 0xffc040); }
  boom(x: number, z: number, size: number): void {
    this.flash(x, 1.2, z, size * 1.5, 0xffd080); this.wave(x, z, size * 1.15, 0xffa040, 0.5);
    for (let i = 0; i < 8 * size; i++) { const a = Math.random() * 6.28, q = size * (0.6 + Math.random() * 1.6); this.light.add({ x, y: 0.7, z, vx: Math.cos(a) * q, vz: Math.sin(a) * q, vy: Math.random() * 6, size: size * 0.28, grow: -size * 0.15, life: 0.35 + Math.random() * 0.4, drag: 3 }, Math.random() < 0.5 ? 0xff6a14 : 0xffb63a); }
    this.puff(x, 0.6, z, 9, 0x4a4038, size * 0.4, size * 1.1); this.spark(x, 1, z, 14, 0xffd070, 10);
  }
  dangers(list: Danger[]): void {
    const seen = new Set<number>();
    for (const d of list) {
      seen.add(d.id);
      let m = this.zones.get(d.id);
      if (!m) {
        const line = d.shape === 'line';
        m = new THREE.Mesh(this.zoneG[d.shape], new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: 0 }, own: { value: d.side === 0 ? 1 : 0 } }, vertexShader: 'varying vec2 p; varying vec2 q; void main(){ p=position.xz; q=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
          fragmentShader: line ? 'varying vec2 p; uniform float t; void main(){ float x=abs(p.x)*2., z=p.y; float e=max(smoothstep(.86,.95,x),max(smoothstep(.975,.99,z),smoothstep(.02,.005,z))); float f=step(z,t)*.42+.13; float ch=step(.5,fract(z*7.-x*.6-t*3.))*.12; gl_FragColor=vec4(1.,.16+.3*t,.05,clamp(max(e*.9,f+ch),0.,1.)); }' : 'varying vec2 p; uniform float t; void main(){ float d=length(p); if(d>1.) discard; float e=smoothstep(.9,.95,d); float f=step(d,t)*.42+.13; gl_FragColor=vec4(1.,.16+.3*t,.05,max(e*.9,f)); }' }));
        m.renderOrder = 3; m.position.set(d.x, 0.07 + (d.id % 7) * 0.004, d.z);
        if (line) { m.rotation.y = d.yaw; m.scale.set(d.r * 2, 1, d.len); } else m.scale.setScalar(d.r);
        this.zones.set(d.id, m); this.group.add(m);
      }
      (m.material as THREE.ShaderMaterial).uniforms.t!.value = Math.min(1, d.t / d.dur);
    }
    for (const [id, m] of this.zones) if (!seen.has(id)) { m.removeFromParent(); (m.material as THREE.Material).dispose(); this.zones.delete(id); }
  }
  tick(dt: number, pxPerMeter: number): void {
    this.light.tick(dt, pxPerMeter); this.dust.tick(dt, pxPerMeter);
    for (const a of this.arcs) if (a.on) { a.t += dt / 0.27; (a.m.material as THREE.ShaderMaterial).uniforms.t!.value = a.t; if (a.t >= 1) { a.on = false; a.m.visible = false; } }
    for (const r of this.rings) { r.t += dt / r.dur; (r.m.material as THREE.ShaderMaterial).uniforms.t!.value = r.t; if (r.t >= 1) { r.m.removeFromParent(); (r.m.material as THREE.Material).dispose(); } }
    this.rings = this.rings.filter((r) => r.t < 1);
  }
}
