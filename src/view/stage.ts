import * as THREE from 'three';
import { clamp, dist, lerp, turn } from '../sim/math';
import { WALL_H } from '../sim/tuning';
import type { Ev, Unit } from '../sim/types';
import type { World } from '../sim/world';
import type { HorseLook } from './beasts';
import type { Level } from './build';
import { buildCastle, flagMaterial, type CastleView } from './castle';
import { ARCHER, BEAST, BOSS_HORSE, BOSS_LOOK, CASTLE, FLAG, foeHorse, foeLook, kingLook, LEGION, OUR_HORSE, RIDER } from './empires';
import { Effects } from './fx';
import type { Look } from './look';
import { fine, paint } from './material';
import { Elephant, Man, Steed, type ManAct, type ManPose } from './rig';
import { buildScenery } from './scenery';
import { AIR, type Air } from './themes';
import { lootGeometry, makeBallista, makeCatapult, makeChest, makeEagle, makePot, makeRam, shotGeometry } from './things';

export interface HeroDress { look: Look; horse: HorseLook }
interface Actor { u: Unit; root: THREE.Group; man: Man | null; steed: Steed | null; elephant: Elephant | null; engine: { group: THREE.Group; arm: THREE.Object3D } | null; step: number; px: number; pz: number; speed: number; scale: number; level: Level }
const POWER_COLOR = { none: 0xe8f4ff, fire: 0xff8a20, ice: 0x70d8ff, lightning: 0xb0a0ff };
const ALLY = new THREE.Color(0x4fd06a), FOE = new THREE.Color(0xf0432f);

/** Draws the world. It reads the rules and never changes them. */
export class Stage {
  readonly renderer: THREE.WebGLRenderer;
  readonly camera = new THREE.PerspectiveCamera(58, 1, 0.1, 900);
  yaw = 0; pitch = 0.3; zoom = 1;
  shakeOn = true;
  private scene = new THREE.Scene();
  private sun = new THREE.DirectionalLight();
  private hemi = new THREE.HemisphereLight();
  private env: THREE.WebGLRenderTarget | null = null;
  private world: World | null = null;
  private air: Air = AIR.forest;
  private actors = new Map<number, Actor>();
  private freeHorse: Steed | null = null;
  private horseStep = 0;
  private castle: CastleView | null = null;
  private scenery: ReturnType<typeof buildScenery> | null = null;
  fx = new Effects();
  private dress: HeroDress;
  private loot: Record<'coin' | 'gem' | 'bread', THREE.InstancedMesh>;
  private shots: Record<'arrow' | 'pilum' | 'bolt' | 'boulder', THREE.InstancedMesh>;
  private bars: THREE.InstancedMesh;
  private barData: THREE.InstancedBufferAttribute;
  private things = new THREE.Group();
  private chests: ReturnType<typeof makeChest>[] = [];
  private pots: THREE.Object3D[] = [];
  private ram: ReturnType<typeof makeRam> | null = null;
  private ballistas: ReturnType<typeof makeBallista>[] = [];
  private beacon: THREE.Mesh;
  private shake = 0;
  private time = 0;
  private look = new THREE.Vector3();
  private eye = new THREE.Vector3();
  private fresh = true;
  private slow = 0;
  /** Soldiers whose finer figure is not made yet. */
  private soon: Actor[] = [];
  /** A slow device draws simpler figures. */
  private plain = false;
  private ratio = 1;
  tier: number;
  private kingAge = 0;

  constructor(host: HTMLElement, dress: HeroDress, tier = 1) {
    this.dress = dress; this.tier = tier; if (tier === 0) this.simple();
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.02;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.ratio = Math.min(devicePixelRatio, tier > 0 ? 1.75 : 1);
    host.append(this.renderer.domElement);
    this.sun.castShadow = true;
    const s = this.sun.shadow; s.mapSize.set(tier > 0 ? 2048 : 1024, tier > 0 ? 2048 : 1024); s.bias = -0.0006; s.normalBias = 0.035;
    Object.assign(s.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 140 });
    const inst = (g: THREE.BufferGeometry, n: number) => { const m = new THREE.InstancedMesh(g, paint(), n); m.count = 0; m.frustumCulled = false; m.castShadow = true; return m; };
    this.loot = { coin: inst(lootGeometry('coin'), 260), gem: inst(lootGeometry('gem'), 60), bread: inst(lootGeometry('bread'), 40) };
    this.shots = { arrow: inst(shotGeometry('arrow'), 200), pilum: inst(shotGeometry('pilum'), 40), bolt: inst(shotGeometry('bolt'), 30), boulder: inst(shotGeometry('boulder'), 12) };
    // Health bars: small plates that always look to the camera.
    this.barData = new THREE.InstancedBufferAttribute(new Float32Array(120 * 4), 4);
    const bg = new THREE.PlaneGeometry(1, 1); bg.setAttribute('d', this.barData);
    this.bars = new THREE.InstancedMesh(bg, new THREE.ShaderMaterial({ transparent: true, depthTest: false, vertexShader: 'attribute vec4 d; varying vec2 q; varying vec4 v; void main(){ q=uv; v=d; vec4 p=viewMatrix*vec4(instanceMatrix[3].xyz,1.); p.xy+=position.xy*vec2(instanceMatrix[0].x,.13); gl_Position=projectionMatrix*p; }', fragmentShader: 'varying vec2 q; varying vec4 v; void main(){ vec2 e=vec2(.03,.18); float b=step(q.x,e.x)+step(1.-e.x,q.x)+step(q.y,e.y)+step(1.-e.y,q.y); vec3 c=q.x<v.a?v.rgb*(.8+.5*q.y):vec3(.1); gl_FragColor=vec4(b>0.?vec3(.05):c,.88);\n#include <colorspace_fragment>\n}' }), 120);
    this.bars.count = 0; this.bars.frustumCulled = false; this.bars.renderOrder = 9;
    // A pillar of light shows the way.
    const cyl = new THREE.CylinderGeometry(1, 1, 1, 20, 1, true); cyl.translate(0, 0.5, 0);
    this.beacon = new THREE.Mesh(cyl, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { t: { value: 0 } }, vertexShader: 'varying vec2 q; void main(){ q=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 q; uniform float t; void main(){ float a=pow(1.-q.y,2.2)*(.42+.22*sin(q.y*26.-t*6.)); gl_FragColor=vec4(1.,.78,.25,a); }' }));
    this.beacon.renderOrder = 2;
    this.resize();
    addEventListener('resize', () => this.resize());
  }

  resize(): void {
    const el = this.renderer.domElement.parentElement!, w = el.clientWidth || innerWidth, h = el.clientHeight || innerHeight;
    this.renderer.setPixelRatio(this.ratio); this.renderer.setSize(w, h);
    this.camera.aspect = w / h; this.camera.fov = w > h ? 56 : 74; this.camera.updateProjectionMatrix();
  }

  load(w: World, dress: HeroDress): void {
    this.dress = dress; this.kingAge = w.m.king; this.slashColor = POWER_COLOR[w.stats.power ?? 'none'];
    for (const a of this.actors.values()) { a.man?.dispose(); a.steed?.dispose(); a.elephant?.dispose(); }
    this.actors.clear(); this.soon = []; this.freeHorse?.dispose();
    this.scene.traverse((o) => { const m = o as THREE.Mesh; if ((m.isMesh || (o as THREE.Points).isPoints) && !Object.values(this.loot).includes(m as never) && !Object.values(this.shots).includes(m as never) && m !== this.bars && m !== this.beacon) { m.geometry.dispose(); (Array.isArray(m.material) ? m.material : [m.material]).forEach((q) => { const map = (q as THREE.MeshStandardMaterial).map; if (map && map.image && (map.image as HTMLCanvasElement).width > 900) map.dispose(); q.dispose(); }); } });
    this.world = w;
    const a = (this.air = AIR[w.m.theme]);
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(a.fog, a.near, a.far);
    this.scene.background = new THREE.Color(a.fog);
    this.sun.color.set(a.sun); this.sun.intensity = a.sunPower; this.hemi.color.set(a.sky); this.hemi.groundColor.set(a.soil); this.hemi.intensity = a.hemi;
    this.scene.add(this.sun, this.sun.target, this.hemi);
    this.scenery = buildScenery(w, a, this.tier);
    this.scene.add(this.scenery.group);
    this.env?.dispose();
    this.env = this.makeEnv(a);
    this.scene.environment = this.env.texture; this.scene.environmentIntensity = a.stars ? 0.5 : 0.7;
    this.castle = buildCastle(w, w.m.type === 'raid' ? CASTLE[w.m.empire] ?? a.style : 'rome', w.m.type !== 'raid', w.m.type === 'raid' ? FLAG[w.m.empire] : undefined);
    this.scene.add(this.castle.group);
    this.fx = new Effects();
    this.things = new THREE.Group();
    this.scene.add(this.fx.group, this.things, ...Object.values(this.loot), ...Object.values(this.shots), this.bars, this.beacon);
    this.chests = w.chests.map((c) => { const m = makeChest(); m.group.position.set(c.x, 0, c.z); m.group.rotation.y = c.x > 0 ? -Math.PI / 2 : Math.PI / 2; this.things.add(m.group); return m; });
    this.pots = w.pots.map((p) => { const m = makePot(); m.position.set(p.x, 0, p.z); this.things.add(m); return m; });
    this.ram = w.ram ? makeRam() : null; if (this.ram) this.things.add(this.ram.group);
    this.ballistas = w.ballistas.map((b) => { const m = makeBallista(); m.group.position.set(b.x, 0, b.z); this.things.add(m.group); return m; });
    this.freeHorse = new Steed(dress.horse, this.plain ? 1 : 0); this.scene.add(this.freeHorse.root);
    this.yaw = w.hero.yaw; this.pitch = 0.28; this.fresh = true; this.shake = 0;
    this.sync(0.016); while (this.soon.length) this.prepare();
    this.renderer.compile(this.scene, this.camera);
  }

  /** The sky as a light source, so that armor shines. */
  private makeEnv(a: Air): THREE.WebGLRenderTarget {
    const s = new THREE.Scene(), g = new THREE.SphereGeometry(10, 24, 16), p = g.attributes.position!, c = new Float32Array(p.count * 3), top = new THREE.Color(a.top), low = new THREE.Color(a.low), soil = new THREE.Color(a.soil), q = new THREE.Color();
    for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 10; if (y > 0) q.copy(low).lerp(top, Math.pow(y, 0.6)); else q.copy(soil).multiplyScalar(0.6); c.set([q.r, q.g, q.b], i * 3); }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    s.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(1.5, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(a.sun).multiplyScalar(14) })); lamp.position.set(...a.sunAt).normalize().multiplyScalar(8); s.add(lamp);
    const m = new THREE.PMREMGenerator(this.renderer), t = m.fromScene(s, 0.02); m.dispose();
    s.traverse((o) => { const q = o as THREE.Mesh; if (q.isMesh) { q.geometry.dispose(); (q.material as THREE.Material).dispose(); } });
    return t;
  }

  private actor(u: Unit): Actor {
    let a = this.actors.get(u.id);
    if (a) return a;
    const e = u.empire, root = new THREE.Group(), level = this.star(u) ? (this.plain ? 1 : 0) : 2;
    a = { u, root, level, man: null, steed: null, elephant: null, engine: null, step: Math.random() * 6, px: u.x, pz: u.z, speed: 0, scale: 1 };
    if (level === 2) this.soon.push(a);
    const foe = u.side === 1;
    if (u.kind === 'elephant' || u.boss?.body === 'elephant') {
      const [c, t, d] = BEAST[e] ?? BEAST.Carthage!; a.elephant = new Elephant(c, t, d, level); root.add(a.elephant.root);
      a.man = new Man(u.boss ? BOSS_LOOK[u.boss.id] ?? foeLook(e, 'spear', 0) : foeLook(e, 'spear', u.id), level); a.man.root.position.set(0, 3.6, -0.1); a.elephant.bones[0]!.add(a.man.root); a.man.root.position.set(0, 1.35, -0.1);
      a.scale = u.boss ? u.boss.scale : 1;
    } else if (u.kind === 'siege') { a.engine = makeCatapult(0x6a2020); a.engine.group.rotation.y = Math.PI; root.add(a.engine.group); a.man = new Man(foeLook(e, 'sword', u.id), level); a.man.root.position.set(2.1, 0, 0.6); root.add(a.man.root); }
    else if (u.kind === 'eagle') root.add(makeEagle());
    else {
      const l = u.kind === 'hero' ? this.dress.look : u.kind === 'king' ? kingLook(this.kingAge) : u.kind === 'legion' ? LEGION : u.kind === 'archer' ? ARCHER : u.kind === 'rider' ? RIDER : u.boss ? BOSS_LOOK[u.boss.id] ?? foeLook(e, 'brute', 0) : foeLook(e, u.kind, u.id);
      a.man = new Man(l, level);
      root.add(a.man.root);
      if (u.kind === 'rider' || u.kind === 'horseman' || u.boss?.body === 'rider') { a.steed = new Steed(foe ? (u.boss && BOSS_HORSE[u.boss.id]) || foeHorse(e) : OUR_HORSE, level); root.add(a.steed.root); }
      a.scale = u.boss ? u.boss.scale : u.kind === 'brute' ? 1.3 : u.kind === 'king' ? 1.08 : 1;
    }
    root.scale.setScalar(a.scale);
    root.position.set(u.x, u.y, u.z); root.rotation.y = u.yaw;
    this.scene.add(root);
    this.actors.set(u.id, a);
    return a;
  }

  /** From now on this device draws simpler figures and surfaces. */
  private simple(): void { this.plain = true; fine.value = 0; this.freeHorse?.detail(1); }
  /** The hero, the king, and the chiefs always have all their details. */
  private star(u: Unit): boolean { return u.kind === 'hero' || u.kind === 'king' || !!u.boss; }
  /** Soldiers near the camera have more details. Only one soldier changes in each picture, because a new figure needs some time. */
  private detail(): void {
    for (const a of this.actors.values()) {
      const d = dist(a.u.x, a.u.z, this.eye.x, this.eye.z) / (a.elephant ? 2 : 1), want: Level = this.star(a.u) ? (this.plain ? 1 : 0) : !this.plain && d < (a.level === 2 ? 12 : 15) ? 1 : 2;
      if (want === a.level) continue;
      a.level = want; for (const f of [a.man, a.steed, a.elephant]) f?.detail(want);
      return;
    }
    this.prepare();
  }
  private prepare(): void { const a = this.soon.shift(); if (a && !this.plain) for (const f of [a.man, a.steed, a.elephant]) f?.prepare(1); }

  private poseOf(u: Unit, a: Actor): ManPose {
    const w = this.world!, p: ManPose = { act: 'stand', t: u.at, dur: Math.max(0.01, u.dur), speed: a.speed, step: a.step, mounted: !!a.steed, guard: false, big: u.kind === 'brute' || !!u.boss };
    const to = (act: ManAct, t = u.at, dur = p.dur) => { p.act = act; p.t = t; p.dur = dur; };
    if (u === w.hero) {
      p.mounted = w.mounted;
      if (w.at) { to('block'); return p; }
      if (u.act === 'windup') to(w.combo === 3 ? 'swing3' : w.combo === 2 ? 'swing2' : 'swing1');
      else if (u.act === 'throw' || u.act === 'roll' || u.act === 'down' || u.act === 'dead' || u.act === 'cheer') to(u.act);
      else if (u.act === 'stagger') to('hit');
      else if (u.blocking) to('block');
      else if (w.furyT > 7.3) to('roar');
      return p;
    }
    const bow = u.kind === 'archer' || u.kind === 'bow';
    switch (u.act) {
      case 'windup': to(bow ? 'aim' : 'wind'); break;
      case 'recover': if (bow) to('loose'); else if (u.boss && u.at > 0.55) to('hit', 0.2); else if (u.at < 0.5) to(p.big ? 'chop' : u.id % 2 ? 'swing1' : 'swing2', u.at + 0.1, 0.5); break;
      case 'special': {
        const k = u.at / u.dur;
        if (u.move === 'slam') to('wind'); else if (u.move === 'spin') { if (k < 0.5) to('wind'); else to('spin', (k - 0.5) * 2, 1); }
        else if (u.move === 'leap') to(k < 0.25 ? 'wind' : 'leap'); else if (u.move === 'charge') { if (u.at < u.dur - 0.55) to('roar'); } else to('roar'); break;
      }
      case 'stagger': to('hit'); break;
      case 'down': case 'dead': case 'cheer': to(u.act); break;
      default: if (u.kind === 'shield' || (u.kind === 'legion' && w.order === 'wall' && a.speed < 1)) p.act = 'block'; if (u.kind === 'king' && this.kingAge === 2 && a.speed < 0.3) p.act = 'sit';
    }
    return p;
  }

  private sync(dt: number): void {
    const fx = this.fx, w = this.world!, h = w.hero, live = new Set<number>();
    for (const u of w.units) {
      live.add(u.id);
      const a = this.actor(u), moved = Math.hypot(u.x - a.px, u.z - a.pz);
      const v = dt > 0 ? Math.min(30, moved / dt) : 0;
      a.speed = lerp(a.speed, v, 1 - Math.exp(-14 * dt)); a.px = u.x; a.pz = u.z;
      const horse = !!a.steed || (u === h && w.mounted);
      a.step += moved * (u.kind === 'elephant' || a.elephant ? 1.1 : horse ? 0.85 : 2.15 / a.scale);
      a.root.position.set(u.x, u.y, u.z); a.root.rotation.y = u.yaw;
      const near = dist(u.x, u.z, h.x, h.z) < 75;
      a.root.visible = near || u.kind === 'elephant';
      if (!near && !a.elephant) continue;
      const flash = Math.min(1, u.flash * 7) * (u.boss || a.elephant ? 0.3 : 0.8), fury = u === h && w.furyT > 0;
      for (const f of [a.man, a.steed, a.elephant]) if (f) { const c = f.mat.flash.value; if (fury) c.set(1, 0.62, 0.12, 0.4 + 0.2 * Math.sin(this.time * 14)); else if (u.cold > 0 && flash < 0.1) c.set(0.25, 0.7, 1, 0.45); else if (u === h && w.invuln > 0.4 && u.act !== 'roll') c.set(0.6, 0.8, 1, 0.3 + 0.3 * Math.sin(this.time * 26)); else c.set(1, u.side === 0 ? 0.1 : 0.85, u.side === 0 ? 0.05 : 0.75, flash); }
      if (u.burn > 0 && Math.random() < dt * 16) fx.fire(u.x, u.y + 0.8 + Math.random(), u.z, 0.5);
      if (a.man) {
        const p = this.poseOf(u, a);
        if (a.elephant) p.mounted = false;
        if (u.kind === 'siege') { p.speed = a.speed; p.mounted = false; }
        a.man.pose(p, dt);
        if (a.steed) a.man.root.position.y = 0.62;
        else if (u === h) a.man.root.position.y = w.mounted ? 0.62 : 0;
      }
      if (a.steed) a.steed.pose(a.speed, a.step, 0, dt, u.act === 'dead' ? u.at : 0);
      if (a.elephant) { const k = u.at / Math.max(0.01, u.dur), sp = u.act === 'special', act = u.act === 'windup' || (sp && (u.move === 'slam' || u.move === 'spin' || u.move === 'leap')) ? 'stomp' : sp && u.move === 'charge' ? 'charge' : sp ? 'roar' : 'walk'; a.elephant.pose(a.speed, a.step, act, k, dt, u.act === 'dead' ? u.at : 0); }
      if (a.engine) { const k = u.act === 'recover' ? Math.min(1, u.at * 9) * (1 - clamp((u.at - 0.35) * 2.2, 0, 1)) : 0; a.engine.arm.rotation.x = -1.15 + k * 1.5; if (u.act === 'dead') { a.engine.group.rotation.z = Math.min(0.5, u.at); a.engine.group.position.y = -u.at * 0.8; } }
    }
    for (const [id, a] of this.actors) if (!live.has(id)) { if (a.u.kind !== 'boss') this.fx.puff(a.u.x, 0.4, a.u.z, 5, 0xd8cfc0, 0.6); a.man?.dispose(); a.steed?.dispose(); a.elephant?.dispose(); a.root.removeFromParent(); this.actors.delete(id); }

    // The horse of the hero.
    const o = w.horse, f = this.freeHorse!;
    f.root.position.set(o.x, w.mounted ? h.y : 0, o.z); f.root.rotation.y = o.yaw;
    this.horseStep += o.speed * dt * 0.85;
    f.pose(o.speed, this.horseStep, w.mounted ? h.y : 0, dt);
    f.mat.flash.value.set(1, 0.62, 0.12, w.mounted && w.furyT > 0 ? 0.35 : 0);
  }

  /** The dress of the hero changed (shop). */
  redress(d: HeroDress): void { this.dress = d; const a = this.world && this.actors.get(this.world.hero.id); a?.man?.dress(d.look); this.freeHorse?.dress(d.horse); }

  /** Sparks, dust, and shaking for the things that happened in the last step. */
  react(e: Ev): void {
    const fx = this.fx, w = this.world!, h = w.hero, dust = new THREE.Color(this.air.path).lerp(new THREE.Color(0xffffff), 0.25).getHex(), near = dist(e.x, e.z, h.x, h.z);
    const kick = (n: number) => { this.shake = Math.min(1.2, Math.max(this.shake, n * clamp(1.4 - near / 26, 0, 1))); };
    switch (e.k) {
      case 'swing':
        if (e.x === h.x && e.z === h.z) { const y = 1.25 + h.y + (w.mounted ? 1 : 0); fx.slash(h.x, y, h.z, h.yaw, e.n || 1, w.mounted ? 3.3 : e.n === 3 ? 2.9 : 2.5, w.furyT > 0 ? 0xffa030 : this.slashColor); }
        else fx.slash(e.x, e.y, e.z, this.closest(e.x, e.z), 1, e.n === 3 ? 3.4 : 2.4, 0xff9a80);
        break;
      case 'hit': if (e.s === 'n') { fx.spark(e.x, e.y, e.z, 7, 0xffe0a0); fx.flash(e.x, e.y, e.z, 0.9, 0xfff0c0); } else kick(0.12); break;
      case 'heavy': kick(0.34); fx.flash(e.x, e.y, e.z, 2, 0xffd890); fx.puff(e.x, 0.2, e.z, 5, dust, 0.5); break;
      case 'block': fx.spark(e.x, e.y, e.z, 10, 0xffd070, 5); fx.flash(e.x, e.y, e.z, 0.8, 0xffffff); if (near < 2) kick(0.15); break;
      case 'parry': fx.spark(e.x, e.y, e.z, 26, 0xa8e0ff, 10); fx.flash(e.x, e.y, e.z, 3, 0xc0ecff); fx.wave(e.x, e.z, 3.4, 0x90d8ff); kick(0.3); break;
      case 'guardbreak': fx.spark(e.x, 1.2, e.z, 16, 0xffa060, 8); break;
      case 'hurt': kick(0.32); fx.flash(e.x, 1.2, e.z, 1.1, 0xff5030); break;
      case 'kill': fx.puff(e.x, e.y * 0.6, e.z, 6, dust, 0.6); if (e.n === 1) fx.spark(e.x, e.y, e.z, 8, 0xffc850, 5); break;
      case 'bossdown': kick(1); fx.boom(e.x, e.z, 4); fx.spark(e.x, 2, e.z, 60, 0xffd24a, 13); break;
      case 'boom': kick(0.8); fx.boom(e.x, e.z, e.n > 3 ? e.n : 1.8); break;
      case 'slam': kick(e.s === 'arrows' ? 0.16 : 0.6); if (e.n > 0) { fx.wave(e.x, e.z, e.n * 1.25, e.s === 'arrows' ? 0xffc080 : 0xffe0b0, 0.4); fx.puff(e.x, 0.2, e.z, Math.round(e.n * 3.4), dust, e.s === 'arrows' ? 0.5 : 0.95, e.n * 1.7); if (e.s === 'arrows') for (let i = 0; i < 7; i++) fx.light.add({ x: e.x + (Math.random() - 0.5) * 4, y: 6 + Math.random() * 3, z: e.z + (Math.random() - 0.5) * 4, vy: -40, size: 0.3, life: 0.2, drag: 0 }, 0xffd8a0); } break;
      case 'zap': { const [x, y, z] = e.s.split(',').map(Number) as [number, number, number]; for (let i = 0; i <= 14; i++) { const k = i / 14, j = i % 14 ? 0.35 : 0; fx.light.add({ x: lerp(e.x, x, k) + (Math.random() - 0.5) * j, y: lerp(e.y, y, k) + (Math.random() - 0.5) * j, z: lerp(e.z, z, k) + (Math.random() - 0.5) * j, size: 0.5, life: 0.22, drag: 0 }, 0x9fd4ff); } fx.flash(x, y, z, 1.6, 0xc0e4ff); break; }
      case 'gatehit': fx.puff((Math.random() - 0.5) * 5, 1.5, e.z - Math.sign(e.z - h.z || 1) * 0.8, 3, 0xb09070, 0.5); fx.spark((Math.random() - 0.5) * 4, 1.8, e.z - 0.8, 4, 0xffd090, 4); if (e.n > 30) kick(0.45); break;
      case 'gatebreak': kick(1.1); for (let i = -1; i <= 1; i++) fx.puff(i * 2.4, 1.5, e.z, 12, 0xa08868, 1.5, 6); fx.spark(0, 2.5, e.z, 40, 0xffc070, 11); break;
      case 'trample': kick(0.22); fx.puff(e.x, 0.3, e.z, 6, dust, 0.7); fx.spark(e.x, 1, e.z, 8, 0xffe0a0); break;
      case 'roll': fx.puff(e.x, 0.1, e.z, 5, dust, 0.45); break;
      case 'land': fx.puff(e.x, 0.1, e.z, 9, dust, 0.7); kick(0.12); break;
      case 'mount': fx.puff(e.x, 0.1, e.z, 6, dust, 0.5); break;
      case 'coin': fx.spark(e.x, e.y, e.z, 4, 0xffd24a, 3); break;
      case 'gem': fx.spark(e.x, e.y, e.z, 9, 0xff6a90, 4); break;
      case 'bread': fx.spark(e.x, e.y, e.z, 12, 0x90ff90, 3); fx.wave(h.x, h.z, 2.2, 0x80ff90); break;
      case 'chest': fx.spark(e.x, 1, e.z, 40, 0xffd24a, 9); fx.flash(e.x, 1, e.z, 4, 0xffe090); break;
      case 'fury': kick(0.8); fx.boom(h.x, h.z, 5); fx.wave(h.x, h.z, 9, 0xffa020, 0.6); break;
      case 'boon': kick(0.3); fx.wave(h.x, h.z, 8, 0xffd24a, 0.8); fx.spark(h.x, 1.2, h.z, 50, 0xffd24a, 9); fx.flash(h.x, 1.5, h.z, 3, 0xffe8a0); break;
      case 'order': fx.wave(h.x, h.z, 7, e.s === 'charge' ? 0xff6040 : e.s === 'wall' ? 0x60a0ff : 0x70e080, 0.6); break;
      case 'respawn': fx.wave(h.x, h.z, 6, 0x90d0ff, 0.7); fx.spark(h.x, 1, h.z, 30, 0xb0e0ff, 7); break;
      case 'bossin': kick(0.7); fx.puff(e.x, 0.3, e.z, 16, dust, 1.3, 5); break;
      case 'roar': if (!e.n) { kick(0.6); fx.wave(e.x, e.z, 9, 0xff5030, 0.6); } break;
      case 'bolt': fx.flash(e.x, e.y, e.z, 1, 0xffe0a0); fx.puff(e.x, 0.3, e.z, 4, dust, 0.5); break;
      case 'won': for (let i = 0; i < 5; i++) fx.spark(h.x + (Math.random() - 0.5) * 8, 4 + Math.random() * 3, h.z + (Math.random() - 0.5) * 8, 30, [0xffd24a, 0xff6040, 0x60c0ff][i % 3]!, 9); break;
      default: break;
    }
  }
  private slashColor = POWER_COLOR.none;
  private closest(x: number, z: number): number { let b = 9, y = 0; for (const u of this.world!.units) { const d = dist(u.x, u.z, x, z); if (d < b) { b = d; y = u.yaw; } } return y; }

  render(dt: number): void {
    const w = this.world; if (!w) return;
    this.time += dt;
    const h = w.hero, fx = this.fx, t = this.time;
    this.sync(dt);
    // Things.
    w.chests.forEach((c, i) => { const l = this.chests[i]!.lid; l.rotation.x = lerp(l.rotation.x, c.open ? -1.9 : 0, 1 - Math.exp(-8 * dt)); if (!c.open && Math.random() < dt * 5) fx.light.add({ x: c.x + (Math.random() - 0.5) * 1.4, y: 0.7 + Math.random() * 0.8, z: c.z + (Math.random() - 0.5) * 1.4, vy: 0.5, size: 0.22, life: 0.7 }, 0xffe080); });
    w.pots.forEach((p, i) => { this.pots[i]!.visible = p.alive; if (p.alive && Math.random() < dt * 14 && dist(p.x, p.z, h.x, h.z) < 40) fx.fire(p.x, 1.4, p.z, 0.3); });
    if (this.ram && w.ram) { this.ram.group.position.set(w.ram.x, 0, w.ram.z); this.ram.group.visible = dist(w.ram.x, w.ram.z, this.camera.position.x, this.camera.position.z) > 3.4; this.ram.beam.position.z = w.ram.hit > 0 ? 1.5 * (w.ram.hit / 0.35) : w.ram.moving ? 0 : -clamp(w.ram.t / 1.7, 0, 1) * 1.1; if (w.ram.moving && Math.random() < dt * 8) fx.puff(w.ram.x + 1.2, 0.1, w.ram.z - 1.7, 1, 0xc0a888, 0.5); }
    w.ballistas.forEach((b, i) => { this.ballistas[i]!.head.rotation.set(-b.pitch, b.yaw, 0, 'YXZ'); });
    this.castle!.tick(t);
    w.gates.forEach((g, i) => {
      const v = this.castle!.gates[i]!, own = g.side === 0;
      const pass = own && g.hp > 0 ? w.units.some((u) => u.side === 0 && u.act !== 'dead' && Math.abs(u.x) < 5 && Math.abs(u.z - g.z) < 6) && !w.units.some((u) => u.side === 1 && u.act !== 'dead' && Math.abs(u.x) < 6 && Math.abs(u.z - g.z) < 6) : false;
      if (g.hp <= 0) v.fall = Math.min(1, v.fall + dt * 2.6); else v.fall = 0;
      v.leaves.forEach((l, j) => { const s = j ? -1 : 1; l.rotation.y = lerp(l.rotation.y, pass ? s * 1.35 : (g.shake > 0 ? Math.sin(t * 70) * 0.02 : 0) + (g.hp > 0 ? s * 0.035 * (1 - g.hp / g.maxHp) : 0), 1 - Math.exp(-10 * dt)); l.rotation.x = v.fall * v.fall * 1.5; l.position.y = v.fall * 0.12; });
    });
    // The flag of the winner.
    const c = this.castle!;
    if (w.flag) { const up = w.flag.up; if (up > 0.5 && !c.pole.userData.ours) { c.pole.userData.ours = true; c.cloth.material = flagMaterial(0xa8171c, 0xf2c14a, true); c.flags.push(c.cloth.material as THREE.ShaderMaterial); } c.cloth.position.y = up < 0.5 ? 6.7 - up * 2 * 5 : 1.7 + (up - 0.5) * 2 * 5; }
    for (const p of c.flames) if (Math.random() < dt * 9 && dist(p.x, p.z, h.x, h.z) < 45) fx.fire(p.x, p.y, p.z, 0.42);
    // Trails of the horse and of fury.
    if (w.mounted && w.horse.speed > 7 && h.y < 0.1 && Math.random() < dt * 22) fx.puff(h.x - Math.sin(h.yaw) * 1.1, 0.1, h.z - Math.cos(h.yaw) * 1.1, 1, this.air.path, 0.55);
    if (w.furyT > 0) for (let i = 0; i < 2; i++) fx.fire(h.x + (Math.random() - 0.5) * 0.8, 0.4 + Math.random() * 1.5 + (w.mounted ? 0.8 : 0), h.z + (Math.random() - 0.5) * 0.8, 0.55);
    this.weather(dt);
    fx.dangers(w.dangers);
    this.instances();
    // The way.
    const g = w.goal(), b = this.beacon, far = dist(g.x, g.z, h.x, h.z);
    b.visible = g.show && far > 9 && !(w.boss && w.alive(w.boss)) && (w.m.type === 'raid' || far > 30); b.position.set(g.x, 0, g.z); b.scale.set(1.1, 16, 1.1); (b.material as THREE.ShaderMaterial).uniforms.t!.value = t;

    this.moveCamera(dt); this.detail();
    this.scenery!.tick(t, this.camera.position);
    const s = this.air.sunAt, n = Math.hypot(...s), cx = h.x + Math.sin(this.yaw) * 9, cz = h.z + Math.cos(this.yaw) * 9;
    this.sun.target.position.set(Math.round(cx * 4) / 4, 0, Math.round(cz * 4) / 4);
    this.sun.position.copy(this.sun.target.position).add(new THREE.Vector3(s[0], s[1], s[2]).multiplyScalar(70 / n));
    fx.tick(dt, (this.renderer.domElement.height * 0.5) / Math.tan((this.camera.fov * Math.PI) / 360));
    this.renderer.render(this.scene, this.camera);
    // A slow device gets fewer pixels, and then simpler figures.
    this.slow = lerp(this.slow, dt, 0.02);
    if (this.slow > 1 / 38 && this.ratio > 0.75 && this.time > 3) { this.ratio = Math.max(0.75, this.ratio - 0.25); this.slow = 0.016; this.resize(); if (this.ratio <= 1 && !this.plain) this.simple(); }
  }

  private weather(dt: number): void {
    const k = this.air.weather, h = this.world!.hero; if (k === 'none') return;
    const n = { snow: 70, sand: 26, ember: 26, leaf: 5, fly: 5 }[k] * dt;
    for (let i = Math.floor(n + Math.random()); i > 0; i--) {
      const x = h.x + Math.sin(this.yaw) * 8 + (Math.random() - 0.5) * 38, z = h.z + Math.cos(this.yaw) * 8 + (Math.random() - 0.5) * 38;
      if (k === 'snow') this.fx.dust.add({ x, y: 9, z, vx: 1.2, vz: 0.4, vy: -2.6, size: 0.11, life: 3.4, drag: 0 }, 0xffffff);
      else if (k === 'sand') this.fx.dust.add({ x, y: 0.4 + Math.random() * 2, z, vx: 8, vy: 0, size: 1.7, grow: 1, life: 1.5, drag: 0.2, r: 0.93, g: 0.77, b: 0.5 }, 0xeac684);
      else if (k === 'ember') this.fx.light.add({ x, y: Math.random() * 2, z, vx: 0.8, vy: 1.6 + Math.random(), size: 0.13, life: 3, drag: 0 }, 0xff7020);
      else if (k === 'leaf') this.fx.dust.add({ x, y: 7, z, vx: 1.6, vz: 0.8, vy: -1.3, size: 0.17, life: 4.5, drag: 0 }, Math.random() < 0.5 ? 0x9ac050 : 0xd8b040);
      else this.fx.light.add({ x, y: 0.5 + Math.random() * 2, z, vx: Math.random() - 0.5, vy: 0.3, vz: Math.random() - 0.5, size: 0.17, life: 2.6, drag: 0 }, this.air.stars ? 0xd8ff70 : 0xfff0b0);
    }
  }

  private instances(): void {
    const w = this.world!, M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3(1, 1, 1), n = { coin: 0, gem: 0, bread: 0 }, s = { arrow: 0, pilum: 0, bolt: 0, boulder: 0 };
    for (const l of w.loot) { const m = this.loot[l.kind]; if (n[l.kind] >= m.instanceMatrix.count) continue; const k = l.kind === 'coin' && l.value >= 5 ? 1.35 : 1; m.setMatrixAt(n[l.kind]++, M.compose(P.set(l.x, l.y + 0.12 * Math.sin(this.time * 3 + l.id), l.z), Q.setFromEuler(E.set(0, this.time * 3.4 + l.id, 0)), S.setScalar(k * (l.age > 55 ? (60 - l.age) / 5 : 1)))); }
    S.setScalar(1);
    for (const q of w.shots) { const m = this.shots[q.kind]; if (s[q.kind] >= m.instanceMatrix.count) continue; m.setMatrixAt(s[q.kind]++, M.compose(P.set(q.x, q.y, q.z), Q.setFromEuler(E.set(-Math.atan2(q.vy, Math.hypot(q.vx, q.vz)), Math.atan2(q.vx, q.vz), 0, 'YXZ')), S)); if (!q.stuck && q.side === 0 && q.kind !== 'arrow' && Math.random() < 0.7) this.fx.light.add({ x: q.x, y: q.y, z: q.z, size: 0.3, life: 0.2 }, q.kind === 'bolt' ? 0xffc060 : 0xfff0c0); if (q.kind === 'boulder') this.fx.fire(q.x, q.y, q.z, 0.9); }
    E.order = 'XYZ';
    for (const k of ['coin', 'gem', 'bread'] as const) { this.loot[k].count = n[k]; this.loot[k].instanceMatrix.needsUpdate = true; }
    for (const k of ['arrow', 'pilum', 'bolt', 'boulder'] as const) { this.shots[k].count = s[k]; this.shots[k].instanceMatrix.needsUpdate = true; }
    let i = 0;
    for (const u of w.units) {
      if (i >= 120 || u.hp <= 0 || u.hp >= u.maxHp * (u.side === 0 && u !== w.king ? 0.6 : 0.99) || u === w.hero || u.boss || u.act === 'dead') continue;
      const wide = u.kind === 'elephant' ? 2.4 : u.kind === 'brute' || u.kind === 'king' || u.kind === 'siege' ? 1.5 : 0.95, y = u.kind === 'elephant' ? 6.4 : u.kind === 'siege' ? 4.6 : u.kind === 'horseman' || u.kind === 'rider' ? 3.1 : u.kind === 'brute' ? 3 : u.kind === 'eagle' ? 6 : 2.4, c = u.side === 0 ? ALLY : FOE;
      this.bars.setMatrixAt(i, M.makeScale(wide, 1, 1).setPosition(u.x, u.y + y, u.z)); this.barData.setXYZW(i++, c.r, c.g, c.b, clamp(u.hp / u.maxHp, 0, 1));
    }
    this.bars.count = i; this.bars.instanceMatrix.needsUpdate = true; this.barData.needsUpdate = true;
  }

  private moveCamera(dt: number): void {
    const w = this.world!, h = w.hero, boss = w.boss && w.alive(w.boss) ? w.boss : null;
    const back = (w.at ? 4.4 : w.mounted ? 8.6 : 6.4) * this.zoom * (boss && boss.boss!.body !== 'man' ? 1.25 : 1), up = (w.at ? 2.5 : w.mounted ? 2.7 : 1.95) + (boss ? 0.25 : 0), side = w.at ? 0 : 0.55;
    const tx = h.x - Math.cos(this.yaw) * side, tz = h.z + Math.sin(this.yaw) * side, ty = up + h.y * 0.6;
    const c = Math.cos(this.pitch), dx = -Math.sin(this.yaw) * c, dy = Math.sin(this.pitch), dz = -Math.cos(this.yaw) * c;
    let d = back;
    for (let q = 0.6; q < back; q += 0.3) { const x = tx + dx * q, y = ty + dy * q, z = tz + dz * q; if (y < 0.35 || this.solid(x, y, z)) { d = Math.max(1.6, q - 0.45); break; } }
    const f = this.fresh ? 1 : 1 - Math.exp(-16 * dt);
    this.look.set(lerp(this.look.x, tx, f), lerp(this.look.y, ty, f * 0.7 + (this.fresh ? 0.3 : 0)), lerp(this.look.z, tz, f));
    this.dist = this.fresh || d < this.dist ? d : lerp(this.dist, d, 1 - Math.exp(-4 * dt));
    this.fresh = false;
    this.eye.set(this.look.x + dx * this.dist, this.look.y + dy * this.dist, this.look.z + dz * this.dist);
    this.camera.position.copy(this.eye);
    if (this.shakeOn && this.shake > 0.01) { const s = this.shake * this.shake * 0.5; this.camera.position.x += (Math.random() - 0.5) * s; this.camera.position.y += (Math.random() - 0.5) * s; this.camera.position.z += (Math.random() - 0.5) * s; }
    this.shake *= Math.exp(-6 * dt);
    // Nobody stands between the eye and the hero.
    for (const a of this.actors.values()) if (a.u !== h && !a.elephant && dist(a.u.x, a.u.z, this.eye.x, this.eye.z) < 1.9) a.root.visible = false;
    this.camera.lookAt(this.look.x - dx, this.look.y - dy * 0.55 + 0.1, this.look.z - dz);
  }
  private dist = 6;
  private solid(x: number, y: number, z: number): boolean {
    const w = this.world!;
    for (const b of w.boxes) if (!b.low && y < b.h + 0.5 && x > b.x0 - 0.45 && x < b.x1 + 0.45 && z > b.z0 - 0.45 && z < b.z1 + 0.45) return true;
    for (const g of w.gates) if (Math.abs(z - g.z) < 1.8 && ((g.hp > 0 && y < WALL_H && Math.abs(x) < 4) || (y > WALL_H - 0.8 && y < WALL_H + 2.6 && Math.abs(x) < 5))) return true;
    return false;
  }

  /** The camera slowly turns behind the hero when nobody turns it. */
  follow(dt: number, rate: number): void {
    const w = this.world!, h = w.hero, sp = Math.hypot(h.vx, h.vz);
    if (sp < 2 || w.at) return;
    const off = turn(this.yaw, Math.atan2(h.vx, h.vz));
    if (Math.abs(off) > 2.5) return;
    this.yaw += off * (1 - Math.exp(-rate * dt)) * Math.min(1, sp / 7);
  }

  /** Where a point of the world is on the screen, in parts of the width and height. */
  project(x: number, y: number, z: number): { x: number; y: number; front: boolean } { const v = new THREE.Vector3(x, y, z).project(this.camera); return { x: v.x * 0.5 + 0.5, y: 0.5 - v.y * 0.5, front: v.z < 1 }; }
}
