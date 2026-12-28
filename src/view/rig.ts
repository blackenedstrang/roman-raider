import * as THREE from 'three';
import { clamp } from '../sim/math';
import { EL, elephantGeometry, ELEPHANT_BONES, H, HORSE_BONES, horseGeometry, type HorseLook } from './beasts';
import type { Level } from './build';
import { paint, type Paint } from './material';
import type { Look } from './look';
import { manBones } from './body';
import { B, manGeometry } from './men';

/** A figure with bones. It is one mesh with one draw call. */
class Figure {
  readonly root = new THREE.Group();
  readonly bones: THREE.Bone[];
  readonly rest: THREE.Vector3[];
  readonly want: Float32Array;
  readonly mat: Paint;
  mesh: THREE.SkinnedMesh;
  constructor(g: THREE.BufferGeometry, bones: { p: number; at: [number, number, number] }[], size: number) {
    this.bones = bones.map(() => new THREE.Bone());
    bones.forEach((b, i) => {
      const up = b.p >= 0 ? bones[b.p]!.at : [0, 0, 0] as const;
      this.bones[i]!.position.set(b.at[0] - up[0], b.at[1] - up[1], b.at[2] - up[2]);
      if (b.p >= 0) this.bones[b.p]!.add(this.bones[i]!);
    });
    this.rest = this.bones.map((b) => b.position.clone());
    this.want = new Float32Array(bones.length * 3);
    this.mat = paint();
    this.mesh = new THREE.SkinnedMesh(g, this.mat);
    this.mesh.add(this.bones[0]!);
    this.mesh.updateMatrixWorld(true);
    this.mesh.bind(new THREE.Skeleton(this.bones));
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
    this.mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, size * 0.5, 0), size);
    this.root.add(this.mesh);
  }
  set(b: number, x: number, y = 0, z = 0): void { this.want[b * 3] = x; this.want[b * 3 + 1] = y; this.want[b * 3 + 2] = z; }
  /** Bends all bones toward the pose. A high rate makes a snappy move. */
  blend(dt: number, rate: number): void {
    const f = 1 - Math.exp(-rate * dt);
    for (let i = 0; i < this.bones.length; i++) {
      const r = this.bones[i]!.rotation;
      r.set(r.x + (this.want[i * 3]! - r.x) * f, r.y + (this.want[i * 3 + 1]! - r.y) * f, r.z + (this.want[i * 3 + 2]! - r.z) * f);
    }
  }
  dispose(): void { this.mesh.skeleton.dispose(); this.mat.dispose(); this.root.removeFromParent(); }
}

export type ManAct = 'stand' | 'run' | 'swing1' | 'swing2' | 'swing3' | 'wind' | 'chop' | 'throw' | 'aim' | 'loose' | 'block' | 'roll' | 'hit' | 'down' | 'dead' | 'cheer' | 'roar' | 'spin' | 'leap' | 'sit' | 'show' | 'kneel';
export interface ManPose { act: ManAct; t: number; dur: number; speed: number; step: number; mounted: boolean; guard: boolean; big: boolean }

const ease = (x: number): number => { const t = clamp(x, 0, 1); return t * t * (3 - 2 * t); };

export class Man extends Figure {
  private time = Math.random() * 9;
  private lookNow: Look;
  constructor(look: Look, private level: Level = 0) { super(manGeometry(look, level), manBones(look.wide), 2.6); this.lookNow = look; }
  dress(l: Look): void { if (l !== this.lookNow) { this.lookNow = l; this.mesh.geometry = manGeometry(l, this.level); } }
  /** Fewer triangles for people who are far away. */
  detail(l: Level): void { if (l !== this.level) { this.level = l; this.mesh.geometry = manGeometry(this.lookNow, l); } }
  /** Makes the figure for a level now, so that a later change needs no time. */
  prepare(l: Level): void { manGeometry(this.lookNow, l); }

  pose(p: ManPose, dt: number): void {
    this.time += dt;
    const T = this.time, s = Math.sin(p.step), c = Math.cos(p.step), run = clamp(p.speed / 6, 0, 1.15), breath = Math.sin(T * 2.1) * 0.02;
    const armed = this.lookNow.shield !== 'none' && this.lookNow.weapon !== 'bow';
    let rate = 16, hipY = 0, lean = 0, roll = 0, tilt = 0;
    // Legs and body when walking or standing.
    if (p.mounted) {
      const bob = Math.sin(p.step * 2) * 0.05 * run;
      hipY = bob;
      this.set(B.hips, 0); this.set(B.torso, 0.06 + run * 0.16 + breath, 0, 0); this.set(B.head, -0.05 - run * 0.1);
      this.set(B.legL, -1.12, 0, 0.62); this.set(B.legR, -1.12, 0, -0.62); this.set(B.shinL, 1.05, 0, -0.2); this.set(B.shinR, 1.05, 0, 0.2);
    } else {
      const a = 0.95 * run;
      hipY = -0.03 * run + Math.abs(c) * 0.075 * run;
      this.set(B.hips, 0.05 * run, s * 0.16 * run, 0);
      this.set(B.torso, 0.03 + 0.17 * run + breath, -s * 0.3 * run, 0);
      this.set(B.head, -0.12 * run - breath, s * 0.16 * run, 0);
      this.set(B.legL, -s * a - 0.06, 0, 0.05); this.set(B.legR, s * a - 0.06, 0, -0.05);
      this.set(B.shinL, 0.12 + run * (0.35 + 0.95 * Math.max(0, c)), 0, 0); this.set(B.shinR, 0.12 + run * (0.35 + 0.95 * Math.max(0, -c)), 0, 0);
      if (run < 0.05) { this.set(B.legL, -0.12, 0.15, 0.1); this.set(B.legR, 0.1, -0.2, -0.12); this.set(B.shinL, 0.1); this.set(B.shinR, 0.12); }
    }
    // Arms at rest.
    this.set(B.armR, p.mounted ? -0.35 : s * 0.75 * run - 0.12, 0, -0.18); this.set(B.foreR, -0.55 - 0.45 * run);
    this.set(B.armL, armed ? -0.42 - s * 0.22 * run : p.mounted ? -0.5 : -s * 0.75 * run - 0.1, armed ? 0.1 : 0, armed ? 0.22 : 0.16); this.set(B.foreL, armed ? -0.85 : -0.45 - 0.4 * run);
    this.set(B.weapon, 0.3 - 0.35 * run);
    const flap = 0.12 + run * 0.62 + Math.sin(T * 5.5) * 0.06 * (0.4 + run);
    this.set(B.cape, flap * (p.mounted ? 1.2 : 0.75)); this.set(B.cape2, flap * 0.12 + Math.sin(T * 6.5 + 1) * 0.14 * (0.3 + run));

    const k = p.t / Math.max(0.01, p.dur);
    switch (p.act) {
      case 'swing1': case 'swing2': {
        rate = 34;
        const d = p.act === 'swing1' ? 1 : -1, w = ease(k * 3.4), h = ease((k - 0.24) * 3.4);
        const turn = d * (-0.75 * w + 1.75 * h);
        this.set(B.torso, 0.12, turn * 0.8, 0);
        this.set(B.head, 0, -turn * 0.5);
        this.set(B.armR, -1.45, d * (-0.95 * w + 1.9 * h) * 0.9, -0.35 * (1 - h)); this.set(B.foreR, -0.35 - 0.5 * w + 0.65 * h); this.set(B.weapon, 1.25, 0, 0);
        if (!p.mounted) { this.set(B.legL, -0.5, 0, 0.1); this.set(B.legR, 0.5, 0, -0.1); this.set(B.shinL, 0.55); this.set(B.shinR, 0.35); hipY = -0.08; }
        break;
      }
      case 'swing3': case 'chop': {
        rate = 34;
        const w = ease(k * (p.act === 'chop' ? 5 : 3)), h = ease((k - (p.act === 'chop' ? 0.1 : 0.32)) * 6);
        this.set(B.torso, -0.35 * w + 1.0 * h, -0.25 * w + 0.4 * h, 0);
        this.set(B.head, 0.1 * w - 0.4 * h);
        this.set(B.armR, -2.85 * w + 2.05 * h, 0.15, -0.1); this.set(B.foreR, -0.95 * w + 0.7 * h); this.set(B.weapon, -0.2 * w + 1.15 * h);
        if (p.big || !armed) { this.set(B.armL, -2.7 * w + 1.95 * h, -0.2, 0.1); this.set(B.foreL, -0.95 * w + 0.7 * h); }
        if (!p.mounted) { this.set(B.legL, -0.75 * h - 0.2, 0, 0.1); this.set(B.legR, 0.6 * h, 0, -0.1); this.set(B.shinL, 0.8 * h); this.set(B.shinR, 0.5 * h); hipY = 0.12 * w * (1 - h) - 0.2 * h; }
        break;
      }
      case 'wind': {
        // The blow is on its way: the arm goes up, so the player sees it.
        rate = 14;
        const w = ease(k * 1.4);
        this.set(B.torso, -0.12 * w, -0.65 * w, 0); this.set(B.head, 0, 0.5 * w);
        this.set(B.armR, -2.3 * w, -0.35 * w, -0.35); this.set(B.foreR, -1.25 * w); this.set(B.weapon, 0.35);
        if (p.big) { this.set(B.torso, -0.38 * w, 0, 0); this.set(B.armR, -2.95 * w, 0.2, -0.1); this.set(B.armL, -2.85 * w, -0.2, 0.1); this.set(B.foreL, -0.8 * w); this.set(B.foreR, -0.8 * w); }
        break;
      }
      case 'kneel': rate = 7; hipY = -0.42; this.set(B.hips, 0); this.set(B.legL, -1.5, 0, 0.1); this.set(B.shinL, 1.5); this.set(B.legR, 0.1, 0, -0.08); this.set(B.shinR, 1.5); this.set(B.torso, 0.3 + breath); this.set(B.head, 0.42); this.set(B.armR, -0.55, 0, -0.15); this.set(B.foreR, -0.8); this.set(B.weapon, 1.1); this.set(B.armL, -0.4, 0, 0.3); this.set(B.foreL, -0.8); break;
      case 'show': rate = 8; this.set(B.armR, -0.75, -0.1, -0.5); this.set(B.foreR, -0.95); this.set(B.weapon, 0.12 + Math.sin(T * 1.3) * 0.08); this.set(B.torso, breath, 0.18, 0); break;
      case 'throw': {
        rate = 26;
        const w = ease(k * 3), h = ease((k - 0.33) * 5);
        this.set(B.torso, -0.15 * w + 0.5 * h, -0.8 * w + 1.4 * h, 0); this.set(B.head, 0, 0.6 * w - 1.0 * h);
        this.set(B.armR, -2.6 * w + 1.3 * h, -0.3 * w, -0.2); this.set(B.foreR, -1.4 * w + 1.3 * h); break;
      }
      case 'aim': case 'loose': {
        rate = 12;
        const w = p.act === 'aim' ? ease(k * 1.6) : 1;
        this.set(B.torso, 0, -1.0 * w, 0); this.set(B.head, 0, 0.95 * w);
        this.set(B.armL, -1.5 * w, 0.95 * w, 0.1); this.set(B.foreL, -0.06); this.set(B.shield, 1.5 * w, 0, 0);
        this.set(B.armR, -1.45 * w, p.act === 'aim' ? 0.5 * w : -0.2, 0); this.set(B.foreR, p.act === 'aim' ? -2.1 * w : -0.6); break;
      }
      case 'block':
        rate = 24;
        this.set(B.torso, 0.22, 0.42, 0); this.set(B.head, -0.1, -0.35);
        this.set(B.armL, -1.12, -0.35, 0.1); this.set(B.foreL, -0.75);
        this.set(B.armR, 0.35, 0, -0.35); this.set(B.foreR, -1.25);
        if (!p.mounted && run < 0.3) { this.set(B.legL, -0.55, 0, 0.1); this.set(B.legR, 0.42, 0, -0.12); this.set(B.shinL, 0.75); this.set(B.shinR, 0.5); hipY = -0.14; }
        break;
      case 'roll':
        rate = 30; roll = k * Math.PI * 2; hipY = -0.42 * Math.sin(Math.min(1, k) * Math.PI);
        this.set(B.torso, 1.1); this.set(B.head, 0.7); this.set(B.legL, -1.9); this.set(B.legR, -1.9); this.set(B.shinL, 2.1); this.set(B.shinR, 2.1); this.set(B.armL, -1.1); this.set(B.armR, -1.1); this.set(B.cape, 0); this.set(B.cape2, 0); break;
      case 'hit': rate = 28; this.set(B.torso, -0.45, 0.35, 0); this.set(B.head, -0.35); this.set(B.armR, 0.5, 0, -0.8); this.set(B.armL, 0.3, 0, 0.8); this.set(B.legR, 0.4); lean = -0.1; break;
      case 'down': case 'dead': {
        rate = 22;
        const f = ease(p.t * 4.2), up = p.act === 'down' ? ease((p.t - p.dur + 0.32) * 3.4) : 0;
        tilt = -1.5 * f * (1 - up); hipY = (0.42 * Math.sin(clamp(p.t * 4.2, 0, 1) * Math.PI)) - 0.1 * f * (1 - up);
        this.set(B.armL, -0.5, 0, 1.3); this.set(B.armR, -0.4, 0, -1.4); this.set(B.legL, -0.35, 0, 0.25); this.set(B.legR, -0.12, 0, -0.3); this.set(B.shinL, 0.7); this.set(B.shinR, 0.3); this.set(B.torso, -0.1); this.set(B.head, 0.2, 0.4); break;
      }
      case 'cheer': { const u = Math.sin(T * 9); this.set(B.armR, -2.8 + u * 0.22, 0, -0.2); this.set(B.foreR, -0.2); this.set(B.weapon, -1.25); this.set(B.armL, armed ? -1.6 : -2.7 - u * 0.2, 0, 0.3); this.set(B.foreL, -0.3); hipY = p.mounted ? 0 : Math.max(0, u) * 0.12; this.set(B.head, -0.25); break; }
      case 'roar': rate = 12; this.set(B.torso, -0.35); this.set(B.head, -0.45 + Math.sin(T * 40) * 0.03); this.set(B.armR, -0.7, 0, -1.4); this.set(B.armL, -0.7, 0, 1.4); this.set(B.foreL, -0.9); this.set(B.foreR, -0.9); break;
      case 'spin': rate = 26; this.set(B.torso, 0.25); this.set(B.armR, -1.4, 0, -1.2); this.set(B.foreR, -0.1); this.set(B.weapon, 1.4); this.set(B.armL, -1.2, 0, 1.2); this.root.userData.spin = ease((k - 0.55) * 2.3) * Math.PI * 4; break;
      case 'leap': this.set(B.armR, -2.9); this.set(B.foreR, -0.5); this.set(B.armL, -2.6); this.set(B.legL, -1.2); this.set(B.legR, 0.4); this.set(B.shinL, 1.5); this.set(B.shinR, 1.2); this.set(B.torso, k > 0.8 ? 0.7 : -0.2); break;
      case 'sit': hipY = -0.38; this.set(B.hips, 0); this.set(B.legL, -1.5, 0, 0.18); this.set(B.legR, -1.5, 0, -0.18); this.set(B.shinL, 1.5); this.set(B.shinR, 1.5); this.set(B.torso, 0.08 + breath * 2); this.set(B.armL, -0.6, 0, 0.3); this.set(B.foreL, -0.9); this.set(B.armR, -0.6, 0, -0.3); this.set(B.foreR, -0.9); break;
      default: break;
    }
    if (p.act !== 'spin') this.root.userData.spin = 0;
    // The shield stays upright when the arm bends.
    if (armed) this.set(B.shield, -(this.want[B.armL * 3]! + this.want[B.foreL * 3]!) * 0.9, 0, -0.1);
    // The feet stay almost flat on the ground.
    for (const [foot, leg, shin] of [[B.footL, B.legL, B.shinL], [B.footR, B.legR, B.shinR]] as const) { const tip = this.want[B.hips * 3]! + this.want[leg * 3]! + this.want[shin * 3]!; this.set(foot, p.act === 'dead' || p.act === 'down' ? 0.5 : clamp(-tip * (run > 0.05 ? 0.72 : 1), -0.55, 0.6), 0, -this.want[leg * 3 + 2]! * 0.8); }
    this.blend(dt, rate);
    const hips = this.bones[0]!;
    hips.position.y = this.rest[0]!.y + hipY;
    this.mesh.rotation.set(tilt + lean, this.root.userData.spin as number, 0);
    if (p.act === 'roll') { hips.rotation.x = roll; } else if (hips.rotation.x > 1) hips.rotation.x = 0;
    this.mesh.position.y = p.act === 'dead' && p.t > 1.6 ? -(p.t - 1.6) * 0.9 : 0;
  }
}

export class Steed extends Figure {
  private time = Math.random() * 9;
  private lookNow: HorseLook;
  readonly seat = new THREE.Vector3(0, 1.6, -0.02);
  constructor(l: HorseLook, private level: Level = 0) { super(horseGeometry(l, level), HORSE_BONES, 3); this.lookNow = l; }
  dress(l: HorseLook): void { if (l !== this.lookNow) { this.lookNow = l; this.mesh.geometry = horseGeometry(l, this.level); } }
  detail(l: Level): void { if (l !== this.level) { this.level = l; this.mesh.geometry = horseGeometry(this.lookNow, l); } }
  prepare(l: Level): void { horseGeometry(this.lookNow, l); }
  pose(speed: number, step: number, air: number, dt: number, dead = 0): void {
    this.time += dt;
    const T = this.time, run = clamp(speed / 12, 0, 1.1), s = Math.sin(step), c = Math.cos(step), gallop = clamp((speed - 5) / 5, 0, 1), a = 0.3 * Math.min(1, speed / 2) + 0.55 * run;
    // A walk moves the legs crosswise. A gallop moves the front pair and the back pair.
    const phase = (cross: number, gal: number) => cross * (1 - gallop) + gal * gallop;
    const leg = (up: number, low: number, w: number, back: boolean) => { const q = Math.sin(step + w), lift = Math.max(0, Math.cos(step + w)); this.set(up, -q * a, 0, 0); this.set(low, (back ? 0.12 : 0.05) + lift * a * 1.5, 0, 0); };
    if (air > 0.05) { this.set(H.fl, -1.0); this.set(H.fr, -0.85); this.set(H.fl2, 1.5); this.set(H.fr2, 1.35); this.set(H.bl, 0.7); this.set(H.br, 0.55); this.set(H.bl2, 0.5); this.set(H.br2, 0.6); }
    else { leg(H.fl, H.fl2, 0, false); leg(H.fr, H.fr2, phase(Math.PI, 0.55), false); leg(H.bl, H.bl2, phase(Math.PI, 2.6), true); leg(H.br, H.br2, phase(0, 3.1), true); }
    this.set(H.body, gallop * s * 0.075 - (air > 0.05 ? 0.12 : 0), 0, 0);
    const idle = 1 - Math.min(1, speed);
    this.set(H.neck, 0.12 + gallop * 0.28 - s * 0.09 * gallop + idle * Math.sin(T * 0.8) * 0.06, idle * Math.sin(T * 0.5) * 0.1, 0); this.set(H.head, -0.12 - gallop * 0.2 + idle * Math.sin(T * 0.8 + 1) * 0.06);
    this.set(H.tail, 0.18 + run * 0.95 + Math.sin(T * 4) * 0.08, 0, Math.sin(T * 1.7) * 0.18);
    const w = air > 0.05 ? Math.sin(T * 16) * 0.8 : 0.95 + gallop * -0.5 + Math.sin(T * (2 + gallop * 8)) * (0.08 + gallop * 0.3);
    this.set(H.wingL, 0, 0, w); this.set(H.wingR, 0, 0, -w);
    this.blend(dt, 20);
    this.bones[0]!.position.y = this.rest[0]!.y + gallop * Math.abs(c) * 0.13 + Math.abs(s) * 0.03 * run;
    this.mesh.rotation.z = Math.min(1.45, dead * 5);
    this.mesh.position.y = dead > 1.6 ? -(dead - 1.6) : 0;
  }
}

export class Elephant extends Figure {
  private time = Math.random() * 9;
  constructor(private cloth: number, private trim: number, private dark = false, private level: Level = 0) { super(elephantGeometry(cloth, trim, dark, level), ELEPHANT_BONES, 5); }
  detail(l: Level): void { if (l !== this.level) { this.level = l; this.mesh.geometry = elephantGeometry(this.cloth, this.trim, this.dark, l); } }
  prepare(l: Level): void { elephantGeometry(this.cloth, this.trim, this.dark, l); }
  pose(speed: number, step: number, act: 'walk' | 'stomp' | 'charge' | 'roar', k: number, dt: number, dead = 0): void {
    this.time += dt;
    const T = this.time, a = 0.12 + Math.min(1, speed / 4) * 0.32, on = speed > 0.3 ? 1 : 0;
    this.set(EL.fl, -Math.sin(step) * a * on); this.set(EL.br, -Math.sin(step + 0.5) * a * on); this.set(EL.fr, Math.sin(step) * a * on); this.set(EL.bl, Math.sin(step + 0.5) * a * on);
    this.set(EL.body, 0, 0, Math.sin(step) * 0.03 * on);
    this.set(EL.head, 0.03 * Math.sin(T * 1.3), 0.06 * Math.sin(T * 0.7));
    this.set(EL.t1, -0.1 + 0.1 * Math.sin(T * 1.4), 0.12 * Math.sin(T)); this.set(EL.t2, 0.12 * Math.sin(T * 1.4 + 0.8), 0.14 * Math.sin(T + 0.7)); this.set(EL.t3, -0.3 + 0.2 * Math.sin(T * 1.4 + 1.5));
    const flap = 0.25 + 0.25 * Math.sin(T * 2.2); this.set(EL.earL, 0, flap); this.set(EL.earR, 0, -flap);
    this.set(EL.tail, 0.1, 0, 0.3 * Math.sin(T * 2.1));
    let y = 0, rate = 9;
    if (act === 'stomp') { const u = ease(k * 1.5), d = ease((k - 0.86) * 8); rate = 20; this.set(EL.body, -0.48 * u * (1 - d)); this.set(EL.fl, -0.9 * u * (1 - d)); this.set(EL.fr, -1.1 * u * (1 - d)); this.set(EL.t1, -1.6 * u); this.set(EL.t2, -0.8 * u); this.set(EL.t3, -0.7 * u); this.set(EL.bl, 0.45 * u * (1 - d)); this.set(EL.br, 0.45 * u * (1 - d)); y = 0.35 * u * (1 - d); }
    if (act === 'charge') { this.set(EL.head, 0.35); this.set(EL.t1, -0.9); this.set(EL.earL, 0, 0.9); this.set(EL.earR, 0, -0.9); }
    if (act === 'roar') { this.set(EL.head, -0.35); this.set(EL.t1, -1.7); this.set(EL.t2, -0.9); this.set(EL.t3, -0.8); this.set(EL.earL, 0, 0.9); this.set(EL.earR, 0, -0.9); }
    this.blend(dt, rate);
    this.bones[0]!.position.y = this.rest[0]!.y + y + Math.abs(Math.sin(step)) * 0.05 * on;
    this.mesh.rotation.z = Math.min(1.4, dead * 2.4);
    this.mesh.position.y = dead > 1.5 ? -(dead - 1.5) * 1.4 : 0;
  }
}
