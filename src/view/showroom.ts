import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { lerp } from '../sim/math';
import type { Item, Slot } from '../sim/gear';
import { horseGeometry } from './beasts';
import { ball, Builder, cone, disc, ring, rod } from './build';
import { flagMaterial } from './castle';
import { Effects } from './fx';
import { paint } from './material';
import { B, manGeometry } from './men';
import { Man, Steed, type ManAct } from './rig';
import type { HeroDress } from './stage';
import { dressOf } from './wardrobe';

const GOLD = { metal: 0.9, rough: 0.3 };
/** The room of the armory: the hero stands on a stone and shows what he wears. It draws with the renderer of the game. */
export class Showroom {
  yaw = 0.35;
  private spin = 0;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
  private man: Man; private horse: Steed;
  private stand = new THREE.Group();
  private fx = new Effects();
  private flag = flagMaterial(0xa8171c, 0xf2c14a, true);
  private ride = 0; private mode: Slot | 'army' = 'weapon'; private act: ManAct = 'stand'; private actT = 9;
  private time = 0;
  private pictures = new Map<string, string>();
  private photo = new THREE.Scene(); private lens = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 50);

  constructor(private renderer: THREE.WebGLRenderer, dress: HeroDress) {
    const pm = new THREE.PMREMGenerator(renderer), env = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose();
    const s = this.scene; s.environment = env; s.environmentIntensity = 0.45; s.background = new THREE.Color(0x1c0b08); s.fog = new THREE.Fog(0x1c0b08, 9, 26);
    const key = new THREE.SpotLight(0xffe2b4, 260, 30, 0.6, 0.6); key.position.set(3.5, 7.5, 6); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.0008; key.shadow.normalBias = 0.03;
    const back = new THREE.PointLight(0xff8a3a, 60, 16); back.position.set(-3.5, 3.4, -3); const fill = new THREE.PointLight(0x7a9aff, 18, 14); fill.position.set(-4, 2.2, 4);
    s.add(key, key.target, back, fill); key.target.position.set(0, 1, 0);
    const b = new Builder();
    b.add(disc(48), 0x6a5a48, [0, -0.1, 0], [0, 0, 0], [14, 0.2, 14], { rough: 0.8 });
    b.add(disc(40), 0xd8ccb4, [0, 0.1, 0], [0, 0, 0], [2.3, 0.2, 2.3], { rough: 0.5 }); b.add(ring(0.02), 0xe0ac3c, [0, 0.2, 0], [Math.PI / 2, 0, 0], [2.16, 2.16, 1], GOLD);
    for (const x of [-4.6, -1.55, 1.55, 4.6]) {
      b.add(rod(0.86, 20), 0xe4d8c0, [x, 2.4, -4.4], [0, 0, 0], [0.42, 4.8, 0.42], { rough: 0.6 }); b.add(disc(20), 0xe0ac3c, [x, 0.25, -4.4], [0, 0, 0], [0.56, 0.3, 0.56], GOLD); b.add(disc(20), 0xe0ac3c, [x, 4.75, -4.4], [0, 0, 0], [0.55, 0.25, 0.55], GOLD);
      b.add(cone(6), 0x4a2c18, [x, 2.5, -3.75], [Math.PI, 0, 0], [0.12, 0.6, 0.12]); b.add(ball(6, 5), 0xffa030, [x, 2.86, -3.75], [0, 0, 0], [0.11, 0.18, 0.11], { glow: 3 });
    }
    const room = new THREE.Mesh(b.build(true), paint()); room.receiveShadow = true; room.castShadow = true; s.add(room);
    for (const x of [-3.05, 0, 3.05]) { const g = new THREE.PlaneGeometry(1.9, 3.1, 10, 6); g.translate(0.95, 0, 0); const m = new THREE.Mesh(g, this.flag); m.position.set(x - 0.95, 2.7, -4.6); s.add(m); }
    this.man = new Man(dress.look); this.horse = new Steed(dress.horse); this.stand.position.y = 0.2; this.stand.add(this.man.root, this.horse.root); s.add(this.stand, this.fx.group);
    // The small pictures of the shop have their own light.
    this.photo.environment = env; this.photo.environmentIntensity = 0.75; const l = new THREE.DirectionalLight(0xfff0d8, 2.6); l.position.set(2, 3, 5); this.photo.add(l, new THREE.HemisphereLight(0xffffff, 0x8a7050, 1));
  }

  dress(d: HeroDress): void { this.man.dress(d.look); this.horse.dress(d.horse); }
  /** Which part of the hero the player looks at. */
  focus(m: Slot | 'army'): void { if (m === this.mode) return; this.mode = m; this.spin = 0; }
  /** The hero likes the new thing. */
  cheer(slot: Slot): void { this.act = slot === 'weapon' ? 'swing3' : slot === 'shield' ? 'block' : 'cheer'; this.actT = 0; this.fx.spark(0, 1.4, 0.4, 40, 0xffd24a, 6); this.fx.wave(0, 0, 2.6, 0xffc050, 0.6); }
  turn(dx: number): void { this.yaw += dx; this.spin = dx * 12; }

  /** `side` is the part of the width that the page covers on the right. */
  render(dt: number, side: number): void {
    this.time += dt; this.actT += dt;
    this.spin *= Math.exp(-3 * dt); this.yaw += this.spin * dt;
    const on = this.mode === 'horse' || this.mode === 'barding', goal = this.mode === 'cape' ? Math.PI + 0.5 : on ? 1.05 : 0.3;
    if (this.mode !== this.seen) { this.seen = this.mode; this.aim = goal; }
    if (this.aim !== null) { this.yaw = lerp(this.yaw, this.aim, 1 - Math.exp(-6 * dt)); if (Math.abs(this.yaw - this.aim) < 0.02 || Math.abs(this.spin) > 0.01) this.aim = null; }
    this.ride = lerp(this.ride, on ? 1 : 0, 1 - Math.exp(-6 * dt));
    this.horse.root.visible = on; this.man.root.position.y = on ? 0.62 : 0; this.stand.rotation.y = this.yaw;
    if (on) this.horse.pose(0, 0, 0, dt);
    const len = this.act === 'cheer' ? 1.2 : this.act === 'block' ? 0.9 : 0.6;
    this.man.pose({ act: this.actT < len ? this.act : this.mode === 'weapon' ? 'show' : 'stand', t: this.actT, dur: len, speed: 0, step: 0, mounted: on, guard: false, big: false }, dt);
    if (Math.random() < dt * 40) this.fx.fire([-4.6, -1.55, 1.55, 4.6][Math.floor(Math.random() * 4)]!, 2.85, -3.7, 0.4);
    this.flag.uniforms.t!.value = this.time;
    const el = this.renderer.domElement, w = el.clientWidth, h = el.clientHeight, near = this.mode === 'helmet' ? 0.62 : this.mode === 'army' ? 1.15 : 1;
    const view = Math.max(0.3, (1 - side) * (w / h)), back = Math.max(5.2, 4.4 / view) * lerp(near, 1.62, this.ride);
    this.camera.aspect = w / h; this.camera.setViewOffset(w, h, (w * side) / 2, 0, w, h);
    this.camera.position.set(0, lerp(this.mode === 'helmet' ? 1.95 : 1.55, 2.2, this.ride), back); this.camera.lookAt(0, lerp(this.mode === 'helmet' ? 1.75 : 1.2, 1.45, this.ride), 0); this.camera.updateProjectionMatrix();
    this.fx.tick(dt, (el.height * 0.5) / Math.tan((this.camera.fov * Math.PI) / 360));
    this.renderer.render(this.scene, this.camera);
  }
  private seen: string = ''; private aim: number | null = null;

  /** Takes a small picture of a thing: only the weapon, only the helmet, or the whole horse. */
  picture(i: Item): string {
    let url = this.pictures.get(i.id);
    if (url) return url;
    const d = dressOf({}, [], i), horse = i.slot === 'horse' || i.slot === 'barding';
    const whole = horse ? horseGeometry(d.horse, 1) : manGeometry(d.look, 1), bones = PARTS[i.slot];
    const g = bones ? part(whole, bones) : whole.clone(), m = new THREE.Mesh(g, paint()), turn = new THREE.Group(), tilt = new THREE.Group();
    const [yaw, roll] = i.slot === 'weapon' ? [Math.PI / 2, 0.72] : i.slot === 'cape' ? [Math.PI + 0.45, 0] : horse ? [1.05, 0] : [0.42, 0];
    turn.rotation.y = yaw; tilt.rotation.z = roll; turn.add(m); tilt.add(turn); this.photo.add(tilt);
    tilt.updateMatrixWorld(true);
    const box = bounds(g, m.matrixWorld), c = box.getCenter(new THREE.Vector3()), z = box.getSize(new THREE.Vector3()), r = Math.max(z.x, z.y) * 0.54;
    Object.assign(this.lens, { left: -r, right: r, top: r, bottom: -r }); this.lens.position.set(c.x, c.y, 20); this.lens.lookAt(c.x, c.y, 0); this.lens.updateProjectionMatrix();
    const re = this.renderer, old = re.getSize(new THREE.Vector2()), ratio = re.getPixelRatio(), N = 144;
    re.setPixelRatio(1); re.setSize(N, N, false); this.photo.background = new THREE.Color(0x6a4a30); re.render(this.photo, this.lens);
    const can = document.createElement('canvas'); can.width = can.height = N; can.getContext('2d')!.drawImage(re.domElement, 0, 0); url = can.toDataURL('image/png');
    re.setPixelRatio(ratio); re.setSize(old.x, old.y);
    tilt.removeFromParent(); g.dispose(); (m.material as THREE.Material).dispose();
    this.pictures.set(i.id, url);
    return url;
  }
}
const PARTS: Partial<Record<Slot, number[]>> = { weapon: [B.weapon], helmet: [B.head], armor: [B.torso, B.armL, B.armR, B.hips], shield: [B.shield], cape: [B.cape, B.cape2, B.torso, B.head, B.armL, B.armR] };
/** The triangles of a figure that belong to some of its bones. */
function part(g: THREE.BufferGeometry, bones: number[]): THREE.BufferGeometry {
  const q = new THREE.BufferGeometry(), skin = g.attributes.skinIndex!, old = g.index!, list: number[] = [];
  for (const k of ['position', 'normal', 'color', 'mr', 'uv'] as const) q.setAttribute(k, g.attributes[k]!.clone());
  for (let i = 0; i < old.count; i += 3) if (bones.includes(skin.getX(old.getX(i)))) list.push(old.getX(i), old.getX(i + 1), old.getX(i + 2));
  q.setIndex(list);
  return q;
}
function bounds(g: THREE.BufferGeometry, m: THREE.Matrix4): THREE.Box3 {
  const b = new THREE.Box3(), v = new THREE.Vector3(), p = g.attributes.position!, i = g.index!;
  for (let k = 0; k < i.count; k++) b.expandByPoint(v.fromBufferAttribute(p, i.getX(k)).applyMatrix4(m));
  return b;
}
