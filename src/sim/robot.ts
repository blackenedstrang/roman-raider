import { dist } from './math';
import { noInput, type Input } from './types';
import type { World } from './world';

/** Plays the game for the tests: it goes to the goal, fights what is near, and leaves the red circles. */
export class Robot {
  private hold = 0;
  private stuck = 0;
  private side = 1;
  private lx = 0;
  private lz = 0;
  think(w: World, dt: number): Input {
    const i = noInput(), h = w.hero;
    if (w.phase !== 'play' || !w.alive(h)) return i;
    this.hold -= dt;
    if (w.t < 0.05) i.order = 'charge';
    if (w.furyMeter >= 100) i.fury = true;
    const go = (x: number, z: number, direct = false) => {
      const p = direct ? { x, z } : w.way(h.x, h.z, x, z, 0);
      let a = Math.atan2(p.x - h.x, p.z - h.z);
      if (dist(this.lx, this.lz, h.x, h.z) < 1.2 * dt) this.stuck += dt; else this.stuck = Math.max(0, this.stuck - dt * 0.5);
      if (this.stuck > 0.5) { a += this.side * 1.5; if (this.stuck > 1.3) { this.stuck = 0; this.side = -this.side; } }
      // With a camera that looks to +x: forward is +x and right is +z.
      i.camYaw = Math.PI / 2; i.my = Math.sin(a); i.mx = Math.cos(a);
    };
    i.camYaw = Math.PI / 2;
    const bad = w.dangers.find((d) => d.side === 1 && w.inDanger(d, h.x, h.z, 0.6));
    if (bad) {
      const s = Math.sin(bad.yaw), k = Math.cos(bad.yaw);
      let ax = h.x - bad.x, az = h.z - bad.z;
      if (bad.shape === 'line') { const c = ax * k - az * s >= 0 ? 1 : -1; ax = k * c; az = -s * c; }
      go(h.x + ax * 4 + 0.01, h.z + az * 4, true);
      if (bad.dur - bad.t < 0.4) i.dodge = true;
      this.lx = h.x; this.lz = h.z;
      return i;
    }
    let near = null, bd = 1e9;
    for (const u of w.units) {
      if (u.side === 0 || u.post || !w.alive(u) || w.way(h.x, h.z, u.x, u.z, 0).gate) continue;
      const d = dist(u.x, u.z, h.x, h.z) - u.r;
      if (d < bd) { bd = d; near = u; }
    }
    const g = w.goal();
    if (near && bd < (w.m.type === 'raid' ? 13 : 60)) {
      if (bd > 2) go(near.x, near.z);
      else { i.camYaw = Math.atan2(near.x - h.x, near.z - h.z); i.my = 0.3; }
      if (bd < 2.6) i.attack = this.pulse();
      else if (bd > 6 && w.pilums > 0 && !w.mounted) { i.camYaw = Math.atan2(near.x - h.x, near.z - h.z); i.my = 1; i.mx = 0; i.pilum = true; }
      if (near.act === 'windup' && near.at > near.dur - 0.2 && bd < near.reach + 0.6) { i.shield = true; i.attack = false; }
    } else if (g.show) {
      if (dist(g.x, g.z, h.x, h.z) > 1.4) go(g.x, g.z);
      const gate = w.gates[w.broken];
      if (gate && gate.side === 1 && Math.abs(h.z - gate.z) < 3.2 && Math.abs(h.x) < 4) { i.camYaw = 0; i.mx = 0; i.my = 0.3; i.attack = this.pulse(); }
    }
    this.lx = h.x; this.lz = h.z;
    return i;
  }
  private pulse(): boolean { if (this.hold > 0) return false; this.hold = 0.12; return true; }
}
