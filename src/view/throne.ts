import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ball, Builder, cone, cube, disc, ring, rod } from './build';
import { flagMaterial } from './castle';
import { kingLook, LEGION } from './empires';
import { Effects } from './fx';
import type { Look } from './look';
import { paint } from './material';
import { Man, type ManAct } from './rig';
import type { HeroDress } from './stage';

export type Shot = 'wide' | 'king' | 'hero' | 'crown' | 'hail';
const GOLD = { metal: 0.9, rough: 0.3 };
/** Where the camera stands, and where it looks. */
const SHOTS: Record<Shot, [THREE.Vector3Tuple, THREE.Vector3Tuple]> = {
  wide: [[1.7, 3.3, 5.6], [0, 1.15, -2.6]], king: [[1.35, 2, -1.9], [0, 1.85, -5]], hero: [[-1.1, 1.75, -2.2], [0.05, 1.25, 0.8]],
  crown: [[2.7, 1.75, -1.1], [0, 1.2, -2.95]], hail: [[-0.9, 1.5, 0.6], [0.25, 1.95, -4]],
};
interface Role { man: Man; act: ManAct; t: number }

/** The throne room for the story. It draws with the renderer of the game. */
export class Throne {
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(40, 1, 0.1, 80);
  private fx = new Effects();
  private flag = flagMaterial(0xa8171c, 0xf2c14a, true);
  private king: Role; private hero: Role; private men: Role[] = [];
  private shot: Shot = 'wide'; private shotT = 0; private time = 0; private crowned = false; private party = false; private armed = false;
  private kingLook: Look = kingLook(0); private heroLook: Look;

  constructor(private renderer: THREE.WebGLRenderer, dress: HeroDress) {
    const pm = new THREE.PMREMGenerator(renderer), s = this.scene; s.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose();
    s.environmentIntensity = 0.42; s.background = new THREE.Color(0x24100b); s.fog = new THREE.Fog(0x24100b, 12, 34);
    const sun = new THREE.DirectionalLight(0xffe0a8, 2.6); sun.position.set(6, 9, 5); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
    Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 30 });
    const warm = new THREE.PointLight(0xff9a4a, 50, 16); warm.position.set(0, 4.4, -5); const cool = new THREE.PointLight(0x8aa8ff, 26, 18); cool.position.set(-4, 3, 3);
    s.add(sun, sun.target, warm, cool); sun.target.position.set(0, 0.5, -2);
    const b = new Builder();
    b.add(cube(), 0xb8a888, [0, -0.1, 0], [0, 0, 0], [14, 0.2, 22], { rough: 0.45 });
    for (let x = -6; x <= 6; x += 2) for (let z = -8; z <= 8; z += 2) if ((x + z) % 4 === 0) b.add(cube(), 0x9a7a60, [x, -0.005, z], [0, 0, 0], [1.96, 0.03, 1.96], { rough: 0.4 });
    b.add(cube(), 0x8a1418, [0, 0.02, 1.6], [0, 0, 0], [1.9, 0.03, 12], { rough: 0.9 }); for (const x of [-0.9, 0.9]) b.add(cube(), 0xe0ac3c, [x, 0.03, 1.6], [0, 0, 0], [0.07, 0.03, 12], GOLD);
    // Three steps lead to the throne.
    for (let i = 0; i < 3; i++) { b.add(cube(), 0xe4d8c0, [0, 0.1 + i * 0.2, -5.6 - i * 0.24], [0, 0, 0], [5.4 - i * 0.7, 0.2, 3.2 - i * 0.4], { rough: 0.5 }); b.add(cube(), 0x8a1418, [0, 0.21 + i * 0.2, -4.86 - i * 0.4 + 0.42], [0, 0, 0], [1.9, 0.015, 0.8], { rough: 0.9 }); }
    b.add(cube(), 0x7a1518, [0, 0.96, -5.6], [0, 0, 0], [0.96, 0.18, 0.86], { rough: 0.8 }); b.add(cube(), 0xe0ac3c, [0, 0.74, -5.6], [0, 0, 0], [1.1, 0.3, 0.96], GOLD);
    b.add(cube(), 0xe0ac3c, [0, 1.8, -6.08], [-0.06, 0, 0], [1.24, 2.1, 0.16], GOLD); b.add(cube(), 0x7a1518, [0, 1.74, -5.97], [-0.06, 0, 0], [0.94, 1.6, 0.08], { rough: 0.8 });
    b.add(ring(0.12), 0xf2c14a, [0, 3.02, -6.12], [0, 0, 0], [0.42, 0.42, 0.6], GOLD); b.add(ball(12, 8), 0xf2c14a, [0, 3.02, -6.12], [0, 0, 0], [0.22, 0.22, 0.12], GOLD);
    for (const x of [-0.6, 0.6]) { b.add(cube(), 0xe0ac3c, [x, 1.28, -5.55], [0, 0, 0], [0.14, 0.12, 0.9], GOLD); b.add(ball(10, 8), 0xf2c14a, [x, 1.3, -5.06], [0, 0, 0], [0.12, 0.12, 0.12], GOLD); b.add(cone(8), 0xf2c14a, [x, 3.05, -6.1], [0, 0, 0], [0.1, 0.4, 0.1], GOLD); }
    // Walls with high windows, and columns in two rows.
    b.add(cube(), 0x6a4a38, [0, 4, 9], [0, 0, 0], [14, 8, 0.4], { rough: 0.9 }); b.add(cube(), 0x4a2c18, [0, 2.2, 8.76], [0, 0, 0], [3.4, 4.4, 0.1], { rough: 0.7 }); for (const x of [-1.8, 0, 1.8]) b.add(cube(), 0xe0ac3c, [x, 2.3, 8.7], [0, 0, 0], [0.16, 4.6, 0.1], GOLD);
    b.add(cube(), 0x8a6a50, [0, 4, -8.6], [0, 0, 0], [14, 8, 0.4], { rough: 0.9 });
    for (const x of [-7, 7]) { b.add(cube(), 0x8a6a50, [x, 4, 0], [0, 0, 0], [0.4, 8, 18], { rough: 0.9 }); for (const z of [-5.5, -2, 1.5, 5]) b.add(cube(), 0xffe6b0, [x - Math.sign(x) * 0.22, 4.2, z], [0, 0, 0], [0.05, 2.6, 1], { glow: 1.4 }); }
    for (const x of [-4.4, 4.4]) for (const z of [-7.2, -3.75, -0.25, 3.25, 6.75]) {
      b.add(rod(0.86, 18), 0xe8dcc4, [x, 3, z], [0, 0, 0], [0.42, 6, 0.42], { rough: 0.55 }); b.add(disc(18), 0xe0ac3c, [x, 0.14, z], [0, 0, 0], [0.56, 0.28, 0.56], GOLD); b.add(disc(18), 0xe0ac3c, [x, 5.8, z], [0, 0, 0], [0.55, 0.28, 0.55], GOLD);
    }
    for (const [x, z] of FIRES) { b.add(rod(1, 10), 0x4a3424, [x, 0.7, z], [0, 0, 0], [0.07, 1.4, 0.07], GOLD); b.add(cone(10), 0xb8862c, [x, 1.45, z], [Math.PI, 0, 0], [0.34, 0.4, 0.34], GOLD); }
    const room = new THREE.Mesh(b.build(true), paint()); room.receiveShadow = true; room.castShadow = true; s.add(room);
    for (const x of [-4.1, -1.3, 1.5]) { const g = new THREE.PlaneGeometry(2.6, 5, 10, 8); g.translate(1.3, 0, 0); const m = new THREE.Mesh(g, this.flag); m.position.set(x, 4.9, -8.3); s.add(m); }
    this.heroLook = dress.look;
    const role = (l: Look, level: 0 | 1 = 0): Role => { const man = new Man(l, level); s.add(man.root); return { man, act: 'stand', t: Math.random() }; };
    this.king = role(this.kingLook); this.hero = role(this.heroLook); this.king.man.root.scale.setScalar(1.06);
    for (const z of [-2.6, -0.4, 1.8, 4]) for (const x of [-2.5, 2.5]) { if (x > 0 && z < -1) continue; const r = role(LEGION, 1); r.man.root.position.set(x, 0, z); r.man.root.rotation.y = x < 0 ? 1.2 : -1.2; this.men.push(r); }
    s.add(this.fx.group);
  }

  /** Prepares the room for a new scene. */
  cast(age: number, dress: HeroDress): void { this.crowned = this.party = this.armed = false; this.kingLook = age === 2 ? { ...kingLook(2), weapon: 'none' } : kingLook(age); this.heroLook = dress.look; this.dress(); }
  private dress(): void {
    this.king.man.dress(this.crowned ? { ...this.kingLook, helmet: 'none', weapon: 'none' } : this.kingLook); 
    // Before the king the hero has no shield, and the sword comes out only for a cheer.
    const l: Look = { ...this.heroLook, shield: 'none', weapon: this.armed ? this.heroLook.weapon : 'none' };
    this.hero.man.dress(this.crowned ? { ...l, helmet: 'crown', helmetColor: 0xf2c14a } : l);
  }

  show(b: { shot: Shot; kneel?: boolean; cheer?: boolean; crown?: boolean }): void {
    if (b.shot !== this.shot) this.shotT = 0;
    this.shot = b.shot; this.party = b.shot === 'hail';
    const hail = b.shot === 'hail', give = b.shot === 'crown', k = this.king, h = this.hero;
    const act = (r: Role, a: ManAct) => { if (r.act !== a) { r.act = a; r.t = 0; } };
    k.man.root.position.set(hail ? 1.35 : 0, hail ? 0.6 : give ? 0 : 0.6, hail ? -4.9 : give ? -3.55 : -5.42); k.man.root.rotation.y = hail ? -0.5 : 0; act(k, hail || give ? 'stand' : 'sit');
    h.man.root.position.set(0, hail ? 0.6 : 0, hail ? -4.5 : give ? -2.3 : 0.8); h.man.root.rotation.y = hail ? 0 : Math.PI; act(h, b.kneel ? 'kneel' : b.cheer ? 'cheer' : 'stand');
    if (this.armed !== !!b.cheer) { this.armed = !!b.cheer; this.dress(); }
    for (const m of this.men) act(m, b.cheer ? 'cheer' : 'stand');
    if (b.crown && !this.crowned) { this.crowned = true; this.dress(); this.fx.flash(0, 1.6, -2.3, 3.4, 0xffe6a0); this.fx.spark(0, 1.6, -2.3, 70, 0xffd24a, 6); this.fx.wave(0, -2.3, 4, 0xffd070, 0.9); }
  }

  render(dt: number): void {
    this.time += dt; this.shotT += dt;
    for (const [n, r] of [this.king, this.hero, ...this.men].entries()) { r.t += dt; r.man.pose({ act: r.act, t: r.act === 'cheer' ? r.t + n * 0.13 : r.t, dur: 9, speed: 0, step: 0, mounted: false, guard: false, big: false }, dt); }
    for (const [x, z] of FIRES) if (Math.random() < dt * 24) this.fx.fire(x, 1.55, z, 0.42);
    if (this.party && Math.random() < dt * 14) this.fx.spark((Math.random() - 0.5) * 6, 4.4, -4 + Math.random() * 3.5, 5, [0xffd24a, 0xff6a4a, 0xfff0c0][Math.floor(Math.random() * 3)]!, 2.2);
    this.flag.uniforms.t!.value = this.time;
    const el = this.renderer.domElement, w = el.clientWidth, h = el.clientHeight, [p, q] = SHOTS[this.shot], drift = Math.min(1, this.shotT / 9), near = 1 - drift * 0.07, back = w / h < 1.2 ? 1.5 : 1;
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    this.camera.position.set(q[0] + (p[0] - q[0]) * near * back, q[1] + (p[1] - q[1]) * near * back, q[2] + (p[2] - q[2]) * near * back); this.camera.lookAt(...q);
    this.fx.tick(dt, (el.height * 0.5) / Math.tan((this.camera.fov * Math.PI) / 360));
    this.renderer.render(this.scene, this.camera);
  }
}
const FIRES = [[-1.9, -4], [1.9, -4]] as const;
