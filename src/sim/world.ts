import { foreverLevel, foreverWave, threeBoons, type Boon, type BoonId } from './forever';
import { clamp, dist, lerp, Rng, turn, turnTo } from './math';
import { BOSSES, FURY_TIME, GATE_HW, GRAVITY, HORSE_ACC, JUMP, LIVES, RUN, TRAMPLE_SPEED, UNITS, WALL_H } from './tuning';
import type {
  Act, ArmyStats, Ballista, Box, Chest, Danger, Ev, EventKind, Gate, HeroStats, Horse, Input, Kind, Loot, Mission, MoveName,
  Order, Pot, Ram, Shot, Side, Unit, Wave,
} from './types';

export interface Setup { hero: HeroStats; army: ArmyStats; hard?: boolean; seed?: number }
export interface Goal { text: string; x: number; z: number; show: boolean }
export type Phase = 'play' | 'won' | 'lost';

const HALF = 1.2;
const MOUNTED: ReadonlySet<Kind> = new Set<Kind>(['rider', 'horseman']);
const RANGED: ReadonlySet<Kind> = new Set<Kind>(['archer', 'bow']);
const HEAVY: ReadonlySet<Kind> = new Set<Kind>(['brute', 'elephant', 'siege', 'boss', 'king', 'eagle']);

export class World {
  readonly m: Mission;
  readonly hard: boolean;
  readonly rng: Rng;
  readonly stats: HeroStats;
  readonly army: ArmyStats;
  t = 0;
  phase: Phase = 'play';
  phaseT = 0;
  units: Unit[] = [];
  byId = new Map<number, Unit>();
  shots: Shot[] = [];
  dangers: Danger[] = [];
  loot: Loot[] = [];
  chests: Chest[] = [];
  pots: Pot[] = [];
  gates: Gate[] = [];
  boxes: Box[] = [];
  ballistas: Ballista[] = [];
  events: Ev[] = [];
  ram: Ram | null = null;
  hero: Unit;
  horse: Horse;
  king: Unit | null = null;
  boss: Unit | null = null;
  bound: { x: number; z0: number; z1: number };
  flag: { x: number; z: number; up: number } | null = null;

  order: Order = 'follow';
  hold = { x: 0, z: 0, yaw: 0 };
  combo = 0;
  comboT = 0;
  private buffer = 0;
  private struck = false;
  blockT = 9;
  guard: number;
  guardBroken = 0;
  furyMeter = 0;
  furyT = 0;
  invuln = 0;
  pilums: number;
  pilumT = 0;
  mounted = false;
  at: Ballista | null = null;
  lives: number;
  respawnT = 0;
  sinceHurt = 99;
  check = { x: 0, z: 0 };
  gold = 0;
  kills = 0;
  dodgeCool = 0;
  lastInput = { x: 0, z: 0 };

  /** Raid: the number of broken gates. */
  broken = 0;
  bossIn = false;
  flagStage = false;
  wave = -1;
  waveT = 3.5;
  waveOn = false;
  /** Endless: the gifts that the player can choose from now, and what this reign took. The battle waits for the choice. */
  offer: Boon[] | null = null;
  taken: Partial<Record<BoonId, number>> = {};
  private empire: string;

  private nextId = 1;
  private hpScale = 1;
  private dmgScale = 1;
  private seed: number;
  private attackers = 0;

  constructor(m: Mission, s: Setup) {
    this.m = m;
    this.hard = !!s.hard;
    this.rng = new Rng(s.seed ?? 7);
    this.stats = { ...s.hero };
    this.army = { ...s.army };
    this.empire = m.empire;
    this.seed = s.seed ?? 7;
    this.grow(m.level);
    this.lives = this.hard ? LIVES - 1 : LIVES;
    this.guard = s.hero.guard;
    this.pilums = s.hero.pilums;
    const last = m.rings[m.rings.length - 1]!;
    const first = m.rings[0]!;
    this.bound = { x: 58, z0: first.z0 - 92, z1: first.z1 + 8 };

    const own: Side = m.type === 'raid' ? 1 : 0;
    m.rings.forEach((r, i) => {
      const T = HALF;
      this.boxes.push(
        { x0: -r.hw - T, x1: -GATE_HW, z0: r.z0 - T, z1: r.z0 + T, h: WALL_H },
        { x0: GATE_HW, x1: r.hw + T, z0: r.z0 - T, z1: r.z0 + T, h: WALL_H },
        { x0: -r.hw - T, x1: -r.hw + T, z0: r.z0 - T, z1: r.z1 + T, h: WALL_H },
        { x0: r.hw - T, x1: r.hw + T, z0: r.z0 - T, z1: r.z1 + T, h: WALL_H },
        { x0: -r.hw - T, x1: r.hw + T, z0: r.z1 - T, z1: r.z1 + T, h: WALL_H },
      );
      const hp = r.gateHp;
      this.gates.push({ ring: i, z: r.z0, hp, maxHp: hp, side: own, shake: 0, box: { x0: -GATE_HW, x1: GATE_HW, z0: r.z0 - 0.6, z1: r.z0 + 0.6, h: WALL_H } });
    });
    this.boxes.push({ x0: -10, x1: 10, z0: last.z1 - 12, z1: last.z1, h: 12 });
    for (const b of m.barricades) this.boxes.push({ x0: b.x - b.hw, x1: b.x + b.hw, z0: b.z - 0.5, z1: b.z + 0.5, h: 1.3, low: true });
    this.chests = m.chests.map((c) => ({ ...c, open: false, gold: 30 + m.level * 10 }));
    this.pots = m.pots.map((p) => ({ ...p, alive: true }));

    const start = m.type === 'raid' ? { x: 0, z: first.z0 - 76 } : { x: 0, z: first.z0 - 10 };
    const yaw = m.type === 'raid' ? 0 : Math.PI;
    this.check = { ...start };
    this.hero = this.spawn('hero', 0, start.x, start.z);
    this.hero.hp = this.hero.maxHp = s.hero.maxHp;
    this.hero.dmg = s.hero.dmg;
    this.hero.yaw = yaw;
    this.horse = { x: start.x, z: start.z + (m.type === 'raid' ? 5 : -5), yaw, speed: 0, y: 0, vy: 0, state: 'free', stuck: 0 };
    this.muster(s.army.legion, 'legion');
    this.muster(s.army.archers, 'archer');
    this.muster(s.army.riders, 'rider');

    if (m.type === 'raid') {
      for (const g of m.groups) this.group(g.kinds, g.x, g.z, true);
      m.rings.forEach((r) => {
        for (let i = 0; i < m.wallBows; i++) {
          const side = i % 2 ? 1 : -1, x = side * (GATE_HW + 3 + Math.floor(i / 2) * 6);
          if (Math.abs(x) > r.hw - 2) continue;
          const u = this.spawn('bow', 1, x, r.z0);
          u.post = true; u.y = WALL_H; u.asleep = false;
        }
      });
      if (m.ram) this.ram = { x: -7, z: first.z0 - 62, ring: 0, t: 0, moving: false, hit: 0 };
    } else {
      this.king = this.spawn(m.type === 'endless' ? 'eagle' : 'king', 0, 0, last.z1 - 17);
      this.king.yaw = Math.PI;
      this.ballistas = [-1, 1].map((d) => ({ x: d * 12, z: first.z0 - 5, yaw: Math.PI, pitch: 0.05, cool: 0 }));
    }
  }

  // ---------------------------------------------------------------- helpers

  private grow(level: number): void {
    this.hpScale = (1 + 0.15 * (level - 1)) * (this.hard ? 1.25 : 1);
    this.dmgScale = (1 + 0.09 * (level - 1)) * (this.hard ? 1.25 : 1);
  }

  ev(k: EventKind, x = this.hero.x, z = this.hero.z, y = 1, n = 0, s = ''): void { this.events.push({ k, x, y, z, n, s }); }

  spawn(kind: Kind, side: Side, x: number, z: number): Unit {
    const b = UNITS[kind];
    const foe = side === 1, lv = (1 + 0.12 * (this.army.level - 1)) * this.drill;
    const own = kind === 'legion' || kind === 'archer' || kind === 'rider';
    const hp = b.hp * (foe ? this.hpScale : own ? lv : kind === 'king' ? 1 + 0.12 * (this.m.level - 1) : 1);
    const u: Unit = {
      id: this.nextId++, kind, side, x, z, y: 0, vx: 0, vz: 0, vy: 0, kx: 0, kz: 0, yaw: foe ? Math.PI : 0, r: b.r, hp, maxHp: hp,
      speed: b.speed * (foe || own ? this.rng.range(0.93, 1.07) : 1), dmg: b.dmg * (foe ? this.dmgScale : own ? lv : 1), reach: b.reach,
      act: 'idle', at: 0, dur: 0, cool: this.rng.range(0, b.cool), think: this.rng.next() * 0.25, target: -1, asleep: false, post: false, flash: 0,
      blocking: false, slide: 0, slideDir: 1, trampled: 0, gallop: 0, burn: 0, cold: 0, slot: 0, gone: false, empire: this.empire, move: null, boss: null, phase2: false, summons: 0, tx: 0, tz: 0,
    };
    this.units.push(u);
    this.byId.set(u.id, u);
    return u;
  }

  private group(kinds: Partial<Record<Kind, number>>, x: number, z: number, asleep: boolean): void {
    let i = 0;
    for (const [k, n] of Object.entries(kinds) as [Kind, number][]) for (let j = 0; j < n; j++, i++) {
      const a = i * 2.4, d = 1.1 * Math.sqrt(i + 0.3);
      const u = this.spawn(k, 1, x + Math.cos(a) * d * 1.3, z + Math.sin(a) * d * 1.3);
      u.asleep = asleep;
      u.yaw = Math.PI + this.rng.range(-0.8, 0.8);
    }
  }

  private muster(n: number, kind: Kind): void {
    for (let i = 0; i < n; i++) {
      const slot = this.freeSlot();
      const p = this.slotPos(slot);
      const u = this.spawn(kind, 0, p.x, p.z);
      u.slot = slot;
      u.yaw = this.hero.yaw;
      this.unstick(u);
    }
  }

  private freeSlot(): number {
    const used = new Set(this.units.filter((u) => u.side === 0 && !u.gone && u.act !== 'dead' && u.slot > 0).map((u) => u.slot));
    let s = 1;
    while (used.has(s)) s++;
    return s;
  }

  /** The place of a soldier: two wings beside the hero, so that the camera sees him, or a tight block in front for the shield wall. */
  private slotPos(slot: number): { x: number; z: number } {
    const i = slot - 1, wall = this.order === 'wall';
    const c = wall ? this.hold : { x: this.hero.x, z: this.hero.z, yaw: this.formYaw };
    const wing = i % 2 ? 1 : -1, n = Math.floor(i / 2);
    const side = wall ? ((i % 6) - 2.5) * 1.05 : wing * (2.9 + (n % 3) * 1.7), back = wall ? -2.2 + Math.floor(i / 6) * 1.15 : 0.6 + Math.floor(n / 3) * 1.9;
    const s = Math.sin(c.yaw), k = Math.cos(c.yaw);
    return { x: c.x - k * side - s * back, z: c.z + s * side - k * back };
  }
  private formYaw = 0;

  zone(x: number, z: number): number {
    let n = 0;
    for (const r of this.m.rings) if (Math.abs(x) < r.hw && z > r.z0 && z < r.z1) n++;
    return n;
  }
  private open(g: Gate, side: Side): boolean { return g.hp <= 0 || g.side === side; }
  private linked(a: number, b: number, side: Side): boolean {
    for (let i = Math.min(a, b); i < Math.max(a, b); i++) if (!this.open(this.gates[i]!, side)) return false;
    return true;
  }
  alive(u: Unit | undefined): u is Unit { return !!u && !u.gone && u.act !== 'dead' && u.hp > 0; }
  foes(side: Side): Unit[] { return this.units.filter((u) => u.side !== side && this.alive(u)); }
  allies(): Unit[] { return this.units.filter((u) => u.side === 0 && u !== this.hero && u !== this.king && this.alive(u)); }

  private set(u: Unit, act: Act, dur = 0): void { u.act = act; u.at = 0; u.dur = dur; }

  goal(): Goal {
    const g = (text: string, x = 0, z = 0, show = true): Goal => ({ text, x, z, show });
    if (this.phase !== 'play') return g('', 0, 0, false);
    if (this.m.type === 'raid') {
      if (this.flagStage) return g('Raise your flag!', this.flag!.x, this.flag!.z);
      if (this.boss && this.alive(this.boss)) return g(`Defeat ${this.boss.boss!.name}!`, this.boss.x, this.boss.z);
      const gate = this.gates[this.broken];
      if (gate) return g(this.ram ? 'Guard the ram and break the gate!' : 'Break the gate!', 0, gate.z - 2);
      const left = this.units.filter((u) => u.side === 1 && this.alive(u) && !u.post && this.zone(u.x, u.z) === this.m.rings.length);
      const n = left[0];
      return g(`Beat the guards! ${left.length} left`, n?.x ?? 0, n?.z ?? 0, !!n);
    }
    const left = this.units.filter((u) => u.side === 1 && this.alive(u));
    if (!this.waveOn) return g(this.wave < 0 ? 'Get ready! They are coming!' : 'Get ready for the next wave!', 0, this.gates[0]!.z - 20, false);
    let near: Unit | undefined, best = 1e9;
    for (const u of left) { const d = dist(u.x, u.z, 0, this.gates[0]!.z); if (d < best) { best = d; near = u; } }
    return g(this.m.type === 'endless' ? `Wave ${this.wave + 1}: ${left.length} enemies left` : `Protect the king! ${left.length} enemies left`, near?.x ?? 0, near?.z ?? 0, !!near);
  }

  useHint(): 'mount' | 'dismount' | 'whistle' | 'ballista' | 'leave' {
    if (this.at) return 'leave';
    if (this.mounted) return 'dismount';
    if (this.ballistas.some((b) => dist(b.x, b.z, this.hero.x, this.hero.z) < 3.2)) return 'ballista';
    return dist(this.horse.x, this.horse.z, this.hero.x, this.hero.z) < 3.4 && !this.walled(this.horse, this.hero) ? 'mount' : 'whistle';
  }

  // ---------------------------------------------------------------- one step

  step(dt: number, i: Input): void {
    if (this.offer) return;
    this.t += dt;
    if (this.phase !== 'play') this.phaseT += dt;
    this.stepHero(dt, i);
    this.stepHorse(dt);
    this.attackers = 0;
    for (const u of this.units) if (u.side === 1 && u.target === this.hero.id && (u.act === 'windup' || u.act === 'strike') && !RANGED.has(u.kind)) this.attackers++;
    for (const u of this.units) {
      u.flash = Math.max(0, u.flash - dt);
      u.trampled = Math.max(0, u.trampled - dt);
      u.cold = Math.max(0, u.cold - dt);
      if (u.burn > 0 && this.alive(u)) {
        u.burn = Math.max(0, u.burn - dt);
        u.hp -= this.stats.dmg * 0.35 * dt;
        if (u.hp <= 0) this.die(u, this.hero, 0, 0, 0);
      }
      if (u === this.hero) continue;
      u.at += dt;
      if (u.act === 'dead') { if (u.at > 2.4) u.gone = true; if (!u.post && u.y > 0) u.y = Math.max(0, u.y - 12 * dt); }
      else this.stepUnit(u, dt);
      this.slideKnock(u, dt);
    }
    this.separate();
    for (const u of this.units) if (!u.post && u.act !== 'dead') this.collide(u);
    this.stepShots(dt);
    this.stepDangers(dt);
    this.stepLoot(dt);
    this.stepRam(dt);
    for (const g of this.gates) g.shake = Math.max(0, g.shake - dt);
    if (this.phase === 'play') this.stepMission(dt);
    if (this.units.some((u) => u.gone)) {
      for (const u of this.units) if (u.gone) this.byId.delete(u.id);
      this.units = this.units.filter((u) => !u.gone);
    }
  }

  private slideKnock(u: Unit, dt: number): void {
    if (u.post) return;
    u.x += u.kx * dt; u.z += u.kz * dt;
    const f = Math.exp(-7 * dt);
    u.kx *= f; u.kz *= f;
  }

  // ---------------------------------------------------------------- hero

  private stepHero(dt: number, i: Input): void {
    const h = this.hero;
    h.at += dt;
    this.invuln = Math.max(0, this.invuln - dt);
    this.dodgeCool = Math.max(0, this.dodgeCool - dt);
    this.buffer = i.attack ? 0.28 : Math.max(0, this.buffer - dt);
    this.comboT = Math.max(0, this.comboT - dt);
    this.sinceHurt += dt;
    if (this.furyT > 0) { this.furyT -= dt; if (this.furyT <= 0) { this.furyT = 0; this.ev('furyend'); } }
    if (this.pilums < this.stats.pilums) { this.pilumT += dt; if (this.pilumT > 3.6) { this.pilumT = 0; this.pilums++; } } else this.pilumT = 0;
    this.guardBroken = Math.max(0, this.guardBroken - dt);
    if (!h.blocking) this.guard = Math.min(this.stats.guard, this.guard + dt * 22);
    for (const b of this.ballistas) b.cool = Math.max(0, b.cool - dt);

    if (h.act === 'dead') {
      this.respawnT -= dt;
      if (this.respawnT <= 0 && this.phase === 'play') { if (this.lives > 0) this.respawn(); else this.finish('lost'); }
      return;
    }
    if (this.sinceHurt > 7 && h.hp < h.maxHp * 0.5) h.hp = Math.min(h.maxHp * 0.5, h.hp + 6 * dt);
    if (this.phase !== 'play') { h.vx = h.vz = 0; h.blocking = false; if (h.act !== 'cheer') this.set(h, 'cheer'); this.slideKnock(h, dt); return; }

    if (i.order) this.command(i.order);
    const s = Math.sin(i.camYaw), k = Math.cos(i.camYaw);
    let mx = i.mx, my = i.my;
    const len = Math.hypot(mx, my);
    if (len > 1) { mx /= len; my /= len; }
    const wx = s * my - k * mx, wz = k * my + s * mx, push = Math.min(1, len);
    this.lastInput = { x: wx, z: wz };

    if (this.at) { this.onBallista(i); return; }
    if (i.fury && this.furyMeter >= 100 && this.furyT <= 0) this.startFury();
    const stunned = (h.act === 'down' || h.act === 'stagger') && h.at < h.dur;
    if (!stunned && i.use) { this.use(); if (this.at) return; }

    // Shield
    const wasBlocking = h.blocking;
    const free = !stunned && h.act !== 'roll';
    h.blocking = i.shield && free && this.guardBroken <= 0 && h.act !== 'windup' && h.act !== 'throw';
    this.blockT = h.blocking ? (wasBlocking ? this.blockT + dt : 0) : 9;

    // Jump and roll
    if (i.dodge && free && this.dodgeCool <= 0) {
      if (this.mounted) { if (h.y <= 0.01) { h.vy = JUMP; h.y = 0.02; this.dodgeCool = 0.3; this.ev('jump'); } }
      else {
        const go = push > 0.2;
        const a = go ? Math.atan2(wx, wz) : h.yaw;
        h.yaw = a;
        this.set(h, 'roll', 0.46);
        h.kx = Math.sin(a) * 16; h.kz = Math.cos(a) * 16;
        this.invuln = Math.max(this.invuln, 0.42);
        this.dodgeCool = 0.75;
        this.buffer = 0;
        this.ev('roll');
      }
    }
    if (this.mounted) { h.vy -= GRAVITY * dt; h.y += h.vy * dt; if (h.y <= 0) { if (h.vy < -4) this.ev('land'); h.y = 0; h.vy = 0; } }

    const swinging = h.act === 'windup' || h.act === 'throw';
    if (i.pilum && free && !swinging && this.pilums > 0) this.throwPilum(i.camYaw);
    if (this.buffer > 0 && free && (!swinging || h.at > h.dur * 0.72)) this.startSwing(wx, wz, push);

    if (h.act === 'windup') {
      const heavy = this.combo === 3, when = heavy ? 0.2 : 0.12;
      if (!this.struck && h.at >= when) { this.struck = true; this.heroStrike(heavy); }
      if (h.at >= h.dur) { this.set(h, 'idle'); this.comboT = 0.45; }
    } else if (h.act === 'throw') {
      if (!this.struck && h.at >= 0.16) { this.struck = true; this.releasePilum(); }
      if (h.at >= h.dur) this.set(h, 'idle');
    } else if ((h.act === 'roll' || h.act === 'stagger' || h.act === 'down') && h.at >= h.dur) this.set(h, 'idle');

    if (this.mounted) this.ride(dt, wx, wz, push);
    else {
      const busy = (h.act as Act) === 'windup' || (h.act as Act) === 'throw';
      const slow = h.act === 'roll' || stunned ? 0 : busy ? 0.3 : h.blocking ? 0.45 : 1;
      const v = RUN * (this.furyT > 0 ? 1.2 : 1) * slow;
      h.vx = lerp(h.vx, wx * v, 1 - Math.exp(-14 * dt));
      h.vz = lerp(h.vz, wz * v, 1 - Math.exp(-14 * dt));
      h.x += h.vx * dt; h.z += h.vz * dt;
      if (!stunned && !busy && h.act !== 'roll') {
        if (h.blocking) h.yaw = turnTo(h.yaw, this.blockYaw(i.camYaw), 14 * dt);
        else if (push > 0.1) h.yaw = turnTo(h.yaw, Math.atan2(wx, wz), 12 * dt);
        const moving = Math.hypot(h.vx, h.vz) > 0.6;
        if (moving && h.act !== 'move') this.set(h, 'move'); else if (!moving && h.act !== 'idle') this.set(h, 'idle');
      }
      this.slideKnock(h, dt);
    }
    if (Math.hypot(h.vx, h.vz) > 1) this.formYaw = turnTo(this.formYaw, Math.atan2(h.vx, h.vz), 2 * dt);
  }

  private blockYaw(cam: number): number {
    const n = this.nearest(this.hero, 7, (u) => !u.post);
    return n ? Math.atan2(n.x - this.hero.x, n.z - this.hero.z) : cam;
  }

  private nearest(from: Unit, range: number, ok: (u: Unit) => boolean = () => true): Unit | null {
    let best: Unit | null = null, bd = range;
    for (const u of this.units) {
      if (u.side === from.side || !this.alive(u) || !ok(u)) continue;
      const d = dist(u.x, u.z, from.x, from.z) - u.r;
      if (d < bd) { bd = d; best = u; }
    }
    return best;
  }

  private startSwing(wx: number, wz: number, push: number): void {
    const h = this.hero;
    this.buffer = 0;
    this.struck = false;
    this.combo = (h.act === 'windup' || this.comboT > 0) && this.combo < 3 ? this.combo + 1 : 1;
    this.set(h, 'windup', this.combo === 3 ? 0.56 : 0.37);
    h.blocking = false;
    this.ev('swing', h.x, h.z, 1.2, this.combo);
    if (this.mounted) return;
    const want = push > 0.25 ? Math.atan2(wx, wz) : h.yaw;
    let best: Unit | null = null, score = 5.2;
    for (const u of this.units) {
      if (u.side === 0 || u.post || !this.alive(u)) continue;
      const d = dist(u.x, u.z, h.x, h.z) - u.r;
      if (d > 4.2) continue;
      const sc = d + Math.abs(turn(want, Math.atan2(u.x - h.x, u.z - h.z))) * 1.1;
      if (sc < score) { score = sc; best = u; }
    }
    if (best) {
      h.yaw = Math.atan2(best.x - h.x, best.z - h.z);
      const gap = dist(best.x, best.z, h.x, h.z) - best.r - 1.5;
      const v = clamp(gap, 0, 2.2) * 7;
      h.kx = Math.sin(h.yaw) * v; h.kz = Math.cos(h.yaw) * v;
    } else {
      h.yaw = want;
      h.kx = Math.sin(h.yaw) * 4; h.kz = Math.cos(h.yaw) * 4;
    }
  }

  private heroStrike(heavy: boolean): void {
    const h = this.hero, fury = this.furyT > 0;
    const reach = (this.mounted ? 3.5 : heavy ? 3.1 : 2.7) * (fury ? 1.35 : 1);
    const speed = this.mounted ? this.horse.speed : 0;
    const dmg = this.stats.dmg * (heavy ? 1.8 : this.combo === 2 ? 1.1 : 1) * (this.mounted ? 1.15 + speed * 0.05 : 1) * (fury ? 2 : 1);
    const cos = this.mounted ? -0.5 : heavy ? -0.2 : 0.1;
    let any = false;
    const struck: Unit[] = [];
    for (const u of this.units) {
      if (u.side === 0 || u.post || !this.alive(u)) continue;
      const dx = u.x - h.x, dz = u.z - h.z, d = Math.hypot(dx, dz);
      if (d - u.r > reach || this.walled(h, u)) continue;
      if (d > 0.8 + u.r && (dx * Math.sin(h.yaw) + dz * Math.cos(h.yaw)) / d < cos) continue;
      any = true;
      if (this.hurt(u, dmg, h.x, h.z, { heavy: heavy || fury || speed > 9, knock: heavy ? 9 : 3.5, by: h })) struck.push(u);
    }
    if (this.stats.power) this.magic(struck, dmg);
    for (const g of this.gates) {
      if (g.side === 0 || g.hp <= 0 || Math.abs(h.x) > GATE_HW + 1.5) continue;
      if (Math.abs(h.z - g.z) < reach + 1 && turnedTo(h, 0, g.z)) { any = true; this.hitGate(g, dmg * 0.6); }
    }
    for (const p of this.pots) if (p.alive && dist(p.x, p.z, h.x, h.z) < reach + 0.4) this.burst(p);
    if (any) this.ev(heavy ? 'heavy' : 'hit', h.x + Math.sin(h.yaw) * 1.6, h.z + Math.cos(h.yaw) * 1.6, 1.3, this.combo);
  }

  /** The power of a magic sword works on each enemy that the blow hit. */
  private magic(struck: Unit[], dmg: number): void {
    const p = this.stats.power;
    for (const u of struck) {
      if (p === 'fire') u.burn = 3;
      else if (p === 'ice') u.cold = u.kind === 'boss' ? 1.2 : 2.6;
    }
    const from = struck[0];
    if (p !== 'lightning' || !from) return;
    const zone = this.zone(from.x, from.z);
    let last = from, left = 3;
    for (const u of this.units) {
      if (left === 0) break;
      if (u.side === 0 || struck.includes(u) || !this.alive(u) || dist(u.x, u.z, from.x, from.z) > 8 || (!u.post && !this.linked(zone, this.zone(u.x, u.z), 0))) continue;
      this.events.push({ k: 'zap', x: last.x, y: last.y + centre(last), z: last.z, n: u.id, s: `${u.x},${u.y + centre(u)},${u.z}` });
      this.hurt(u, dmg * 0.5, last.x, last.z, { heavy: false, knock: 2, by: this.hero, shot: true });
      last = u; left--;
    }
  }

  /** Did the enemies break a gate of the player? The soldiers repair it after the wave, but the star is lost. */
  gateFell = false;
  hitGate(g: Gate, dmg: number): void {
    if (g.hp <= 0) return;
    g.hp -= dmg; g.shake = 0.25;
    this.ev('gatehit', 0, g.z, 2, dmg);
    if (g.hp > 0) return;
    g.hp = 0;
    if (g.side === 0) this.gateFell = true;
    this.ev('gatebreak', 0, g.z, 2.5, g.ring);
    if (this.m.type !== 'raid') return;
    this.broken = Math.max(this.broken, g.ring + 1);
    this.check = { x: 0, z: g.z - 5 };
    for (const u of this.units) if (u.side === 1 && this.zone(u.x, u.z) === g.ring + 1) { u.asleep = u.asleep && dist(u.x, u.z, 0, g.z) > 24; }
    this.reinforce(0.5, 0, g.z - 26);
  }

  /** Brings back a part of the lost soldiers. */
  private recruit(kind: Kind, x: number, z: number): void { const slot = this.freeSlot(); this.spawn(kind, 0, x, z).slot = slot; }
  private reinforce(part: number, x: number, z: number): void {
    let n = 0;
    for (const [kind, want] of [['legion', this.army.legion], ['archer', this.army.archers], ['rider', this.army.riders]] as [Kind, number][]) {
      const have = this.units.filter((u) => u.side === 0 && u.kind === kind && this.alive(u)).length;
      const add = Math.ceil((want - have) * part);
      for (let i = 0; i < add; i++, n++) {
        this.recruit(kind, x + ((n % 6) - 2.5) * 1.7, z - Math.floor(n / 6) * 1.8);
      }
    }
    for (const u of this.allies()) u.hp = Math.min(u.maxHp, u.hp + u.maxHp * 0.5);
    if (n) this.ev('reinforce', x, z, 1, n);
  }

  private throwPilum(camYaw: number): void {
    const h = this.hero;
    this.pilums--;
    this.struck = false;
    this.set(h, 'throw', 0.4);
    h.blocking = false;
    this.aimYaw = camYaw;
    this.aim = null;
    let score = 0.55;
    for (const u of this.units) {
      if (u.side === 0 || !this.alive(u)) continue;
      const d = dist(u.x, u.z, h.x, h.z);
      if (d > 38 || (!u.post && !this.linked(this.zone(h.x, h.z), this.zone(u.x, u.z), 0))) continue;
      const sc = Math.abs(turn(camYaw, Math.atan2(u.x - h.x, u.z - h.z))) + d * 0.006 - (u.post ? 0.06 : 0);
      if (sc < score) { score = sc; this.aim = u; }
    }
    if (!this.mounted) h.yaw = this.aim ? Math.atan2(this.aim.x - h.x, this.aim.z - h.z) : camYaw;
  }
  private aimYaw = 0;
  private aim: Unit | null = null;

  private releasePilum(): void {
    const h = this.hero, y = 1.7 + h.y + (this.mounted ? 1 : 0), dmg = this.stats.pilumDmg * (this.furyT > 0 ? 2 : 1);
    let tx = h.x + Math.sin(this.aimYaw) * 26, tz = h.z + Math.cos(this.aimYaw) * 26, ty = 0.5;
    if (this.aim && this.alive(this.aim)) { const u = this.aim, d = dist(u.x, u.z, h.x, h.z), T = d / 36; tx = u.x + u.vx * T; tz = u.z + u.vz * T; ty = u.y + centre(u); }
    this.shoot('pilum', 0, h.x, y, h.z, tx, ty, tz, 36, dmg, 2);
    this.ev('throw', h.x, h.z, y);
  }

  shoot(kind: Shot['kind'], side: Side, x: number, y: number, z: number, tx: number, ty: number, tz: number, v: number, dmg: number, pierce = 1): void {
    const d = Math.max(1, dist(x, z, tx, tz)), T = d / v;
    this.shots.push({ id: this.nextId++, side, kind, x, y, z, vx: (tx - x) / T, vz: (tz - z) / T, vy: (ty - y) / T + 0.5 * 9.8 * T, dmg, life: 5, age: 0, stuck: false, hits: [], pierce });
  }

  private startFury(): void {
    const h = this.hero;
    this.furyMeter = 0;
    this.furyT = FURY_TIME;
    h.hp = Math.min(h.maxHp, h.hp + h.maxHp * 0.25);
    this.ev('fury');
    for (const u of this.units) if (u.side === 1 && !u.post && this.alive(u) && dist(u.x, u.z, h.x, h.z) < 7 + u.r) this.hurt(u, this.stats.dmg * 1.6, h.x, h.z, { heavy: true, knock: 13, by: h });
  }

  private use(): void {
    const h = this.hero;
    const hint = this.useHint();
    if (hint === 'ballista') {
      this.at = this.ballistas.find((b) => dist(b.x, b.z, h.x, h.z) < 3.2)!;
      h.x = this.at.x; h.z = this.at.z + 1.6; h.vx = h.vz = 0; h.blocking = false;
      this.set(h, 'idle');
    } else if (hint === 'dismount') this.dismount();
    else if (hint === 'mount') {
      this.mounted = true;
      h.x = this.horse.x; h.z = this.horse.z; h.yaw = this.horse.yaw; h.r = 0.8; h.vy = 0;
      this.horse.state = 'ridden'; this.horse.speed = 0;
      this.set(h, 'idle');
      this.ev('mount');
    } else if (this.horse.state === 'free') { this.horse.state = 'coming'; this.horse.stuck = 0; this.ev('whistle'); }
  }

  dismount(): void {
    if (!this.mounted) return;
    const h = this.hero;
    this.mounted = false;
    Object.assign(this.horse, { x: h.x, z: h.z, yaw: h.yaw, speed: 0, state: 'free', y: 0, vy: 0 });
    h.y = 0; h.vy = 0; h.r = UNITS.hero.r; h.vx = h.vz = 0;
    Object.assign(h, this.beside(h.r, 1.5, [Math.PI / 2, -Math.PI / 2, Math.PI, 0]));
    this.ev('dismount');
  }

  /** A free place next to the hero, on the same side of walls and closed gates. */
  private beside(r: number, gap: number, angles: number[]): { x: number; z: number } {
    const h = this.hero;
    for (const a of angles) {
      const q = { x: h.x + Math.sin(h.yaw + a) * gap, z: h.z + Math.cos(h.yaw + a) * gap, r, y: 0 };
      if (this.walled(h, q)) continue;
      this.pushOut(q, 0);
      if (!this.walled(h, q)) return { x: q.x, z: q.z };
    }
    return { x: h.x, z: h.z };
  }

  private onBallista(i: Input): void {
    const b = this.at!, h = this.hero;
    b.yaw = b.yaw + clamp(turn(b.yaw, i.camYaw), -0.12, 0.12);
    b.pitch = clamp(i.camPitch, -0.12, 0.45);
    h.yaw = b.yaw;
    h.x = b.x - Math.sin(b.yaw) * 1.7; h.z = b.z - Math.cos(b.yaw) * 1.7;
    h.vx = h.vz = 0;
    if ((i.attack || this.buffer > 0) && b.cool <= 0) {
      b.cool = 0.75; this.buffer = 0;
      const v = 58, c = Math.cos(b.pitch);
      this.shots.push({ id: this.nextId++, side: 0, kind: 'bolt', x: b.x, y: 1.7, z: b.z, vx: Math.sin(b.yaw) * v * c, vz: Math.cos(b.yaw) * v * c, vy: Math.sin(b.pitch) * v + 2, dmg: 70 + this.stats.dmg * 1.5, life: 4, age: 0, stuck: false, hits: [], pierce: 5 });
      this.ev('bolt', b.x, b.z, 1.6);
    }
    if (i.use || i.dodge) { this.at = null; }
  }

  private ride(dt: number, wx: number, wz: number, push: number): void {
    const h = this.hero, o = this.horse;
    const want = push > 0.12 ? Math.atan2(wx, wz) : h.yaw;
    const off = Math.abs(turn(h.yaw, want));
    const top = this.stats.horseSpeed * (this.furyT > 0 ? 1.15 : 1) * push * (off > 1.9 ? 0.25 : off > 1 ? 0.6 : 1) * (h.blocking ? 0.6 : 1);
    o.speed = top > o.speed ? Math.min(top, o.speed + HORSE_ACC * dt) : Math.max(top, o.speed - 20 * dt);
    if (push > 0.12) h.yaw = turnTo(h.yaw, want, (o.speed > 8 ? 2.9 : 4.6) * dt);
    h.vx = Math.sin(h.yaw) * o.speed; h.vz = Math.cos(h.yaw) * o.speed;
    const px = h.x, pz = h.z;
    h.x += h.vx * dt; h.z += h.vz * dt;
    this.slideKnock(h, dt);
    this.collide(h);
    // A wall stops the horse.
    const moved = dist(px, pz, h.x, h.z) / Math.max(dt, 1e-4);
    if (moved < o.speed * 0.5) o.speed = Math.max(moved, 0);
    if (h.act !== 'windup' && h.act !== 'throw') { const a: Act = o.speed > 0.5 ? 'move' : 'idle'; if (h.act !== a) this.set(h, a); }
    Object.assign(o, { x: h.x, z: h.z, yaw: h.yaw, y: h.y });
    if (o.speed < TRAMPLE_SPEED || h.y > 1.6) return;
    for (const u of this.units) {
      if (u.side === 0 || u.post || u.trampled > 0 || !this.alive(u)) continue;
      const dx = u.x - h.x, dz = u.z - h.z;
      if (Math.hypot(dx, dz) > u.r + 1.4) continue;
      u.trampled = 0.9;
      if (u.kind === 'spear' && u.act !== 'down' && Math.cos(turn(u.yaw, Math.atan2(-dx, -dz))) > 0.4 && this.furyT <= 0) {
        this.hurt(h, u.dmg * 0.8, u.x, u.z, { heavy: false, knock: 0, by: u });
        o.speed *= 0.45;
      }
      this.hurt(u, 14 + o.speed * 1.3 + this.stats.dmg * 0.4 + this.stats.trample, h.x, h.z, { heavy: true, knock: 11, by: h, trample: true });
      this.ev('trample', u.x, u.z, 0.8);
      if (HEAVY.has(u.kind)) o.speed *= 0.4;
    }
  }

  private stepHorse(dt: number): void {
    const o = this.horse, h = this.hero;
    if (o.state !== 'coming') return;
    const d = dist(o.x, o.z, h.x, h.z);
    if (d < 2.6 && !this.walled(o, h)) { o.state = 'free'; o.speed = 0; return; }
    const w = this.way(o.x, o.z, h.x, h.z, 0);
    o.speed = Math.min(d < 7 ? 8 : 17, o.speed + 24 * dt);
    o.yaw = turnTo(o.yaw, Math.atan2(w.x - o.x, w.z - o.z), 7 * dt);
    const p = { x: o.x + Math.sin(o.yaw) * o.speed * dt, z: o.z + Math.cos(o.yaw) * o.speed * dt, r: 0.8, y: 1.4 };
    this.pushOut(p, 0);
    o.stuck = dist(p.x, p.z, o.x, o.z) < o.speed * dt * 0.4 ? o.stuck + dt : Math.max(0, o.stuck - dt);
    o.x = p.x; o.z = p.z;
    if (o.stuck > 1.2) {
      // The horse found no way. It comes out from behind the hero.
      Object.assign(o, this.beside(0.8, 2.2, [Math.PI, Math.PI / 2, -Math.PI / 2, 0]), { state: 'free', speed: 0, stuck: 0 });
    }
  }

  command(o: Order): void {
    this.order = o;
    this.hold = { x: this.hero.x, z: this.hero.z, yaw: this.formYaw };
    this.ev('order', this.hero.x, this.hero.z, 2, 0, o);
  }

  private respawn(): void {
    const h = this.hero;
    h.x = this.check.x; h.z = this.check.z; h.kx = h.kz = h.vx = h.vz = 0; h.y = 0;
    h.hp = h.maxHp;
    this.set(h, 'idle');
    this.invuln = 3;
    this.guard = this.stats.guard;
    this.pilums = this.stats.pilums;
    Object.assign(this.horse, { x: h.x + 2.5, z: h.z, state: 'free', speed: 0 });
    for (const u of this.units) if (u.side === 1 && !u.post && dist(u.x, u.z, h.x, h.z) < 8) { const a = Math.atan2(u.x - h.x, u.z - h.z); u.kx = Math.sin(a) * 22; u.kz = Math.cos(a) * 22; }
    this.reinforce(0.5, h.x, h.z - 6);
    this.ev('respawn');
  }

  // ---------------------------------------------------------------- damage

  hurt(u: Unit, amount: number, fx: number, fz: number, o: { heavy: boolean; knock: number; by: Unit | null; shot?: boolean; trample?: boolean }): boolean {
    if (!this.alive(u)) return false;
    const h = this.hero, by = o.by;
    const ax = fx - u.x, az = fz - u.z, al = Math.hypot(ax, az) || 1;
    const facing = (ax * Math.sin(u.yaw) + az * Math.cos(u.yaw)) / al;
    u.asleep = false;
    if (u === h) {
      if (this.phase !== 'play' || this.invuln > 0 || this.furyT > 0) return false;
      if (h.blocking && (facing > 0.1 || this.mounted)) {
        if (this.blockT < 0.24 && by && !o.shot) {
          this.ev('parry', h.x + Math.sin(h.yaw), h.z + Math.cos(h.yaw), 1.4);
          this.furyMeter = Math.min(100, this.furyMeter + 14 * this.stats.furyGain);
          if (by.kind !== 'elephant' && by.kind !== 'siege') { this.set(by, 'stagger', by.kind === 'boss' ? 1.1 : 1.5); by.move = null; by.cool = Math.max(by.cool, 1); }
          return false;
        }
        this.guard -= amount * (o.heavy ? 1.6 : 1);
        this.ev('block', h.x + Math.sin(h.yaw) * 0.7, h.z + Math.cos(h.yaw) * 0.7, 1.3);
        if (this.guard > 0) { h.kx -= (ax / al) * 3; h.kz -= (az / al) * 3; return false; }
        this.guard = 0; this.guardBroken = 2.5; h.blocking = false;
        this.ev('guardbreak');
        amount *= 0.5;
      }
      h.hp -= amount;
      h.flash = 0.18;
      this.sinceHurt = 0;
      this.invuln = 0.35;
      h.kx -= (ax / al) * o.knock * 0.6; h.kz -= (az / al) * o.knock * 0.6;
      this.ev('hurt', h.x, h.z, 1.2, amount);
      if (o.heavy && h.hp > 0) {
        this.dismount();
        this.set(h, 'down', 0.75);
        this.invuln = 1.2;
      }
      if (h.hp <= 0) {
        h.hp = 0;
        this.at = null;
        this.dismount();
        this.set(h, 'dead');
        h.blocking = false;
        this.lives--;
        this.respawnT = 2.4;
        this.ev('down', h.x, h.z, 1, this.lives);
      }
      return true;
    }
    if (u.side === 0) {
      if (u.kind === 'king' || u.kind === 'eagle') amount *= 0.8;
      else if (this.order === 'wall') amount *= o.shot ? 0.15 : 0.45;
      else if (this.order === 'follow') amount *= 0.75;
    }
    if (u.kind === 'shield' && u.act !== 'windup' && u.act !== 'recover' && u.act !== 'stagger' && u.act !== 'down' && facing > 0.25 && !o.trample) {
      if (o.heavy) { this.set(u, 'stagger', 1.3); this.ev('guardbreak', u.x, u.z, 1.2); amount *= 0.6; }
      else {
        u.kx -= (ax / al) * 2; u.kz -= (az / al) * 2;
        this.ev('block', u.x + Math.sin(u.yaw) * 0.6, u.z + Math.cos(u.yaw) * 0.6, 1.2);
        return false;
      }
    }
    if (u.kind === 'boss' && (u.act === 'recover' || u.act === 'stagger')) amount *= 1.5;
    u.hp -= amount;
    u.flash = 0.14;
    if (by === h) {
      this.ev('hit', u.x, u.z, centre(u) + u.y, amount, 'n');
      if (this.furyT <= 0) this.furyMeter = Math.min(100, this.furyMeter + (o.trample ? 1.3 : 2) * this.stats.furyGain);
    }
    // One enemy that sees the fight wakes the others of his group.
    if (u.side === 1) for (const v of this.units) if (v.asleep && dist(v.x, v.z, u.x, u.z) < 9) v.asleep = false;
    if (u.hp <= 0) { this.die(u, by, ax / al, az / al, o.knock); return true; }
    if (u.kind === 'eagle' || u.post) return true;
    if (!HEAVY.has(u.kind)) {
      u.kx -= (ax / al) * o.knock; u.kz -= (az / al) * o.knock;
      if (o.heavy && !MOUNTED.has(u.kind)) this.set(u, 'down', 1.25);
      else if (by === h || o.heavy) this.set(u, 'stagger', 0.38);
    } else if (u.kind === 'brute' && o.heavy && u.act !== 'windup') this.set(u, 'stagger', 0.5);
    return true;
  }

  private die(u: Unit, by: Unit | null, ax: number, az: number, knock: number): void {
    u.hp = 0;
    this.set(u, 'dead');
    u.kx = -ax * (knock + 3); u.kz = -az * (knock + 3);
    this.ev(u.kind === 'boss' ? 'bossdown' : 'kill', u.x, u.z, 1 + u.y, u.side, u.kind);
    if (u.side === 0) { if (u === this.king) this.finish('lost'); return; }
    this.kills++;
    if (by === this.hero && this.furyT <= 0) this.furyMeter = Math.min(100, this.furyMeter + 5 * this.stats.furyGain);
    let left = Math.round(UNITS[u.kind].gold * (1 + 0.18 * (this.m.level - 1)));
    while (left > 0) {
      const v = left >= 40 ? 20 : left >= 10 ? 5 : Math.min(left, 2);
      this.drop(v >= 20 ? 'gem' : 'coin', v, u.x, u.y + 1, u.z);
      left -= v;
    }
    if (this.rng.chance(u.kind === 'brute' || u.kind === 'elephant' ? 1 : 0.13)) this.drop('bread', 25, u.x, u.y + 1, u.z);
  }

  drop(kind: Loot['kind'], value: number, x: number, y: number, z: number): void {
    const a = this.rng.range(0, 6.28), v = this.rng.range(1.5, 4.5);
    this.loot.push({ id: this.nextId++, kind, value, x, y, z, vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: this.rng.range(4, 7), age: 0 });
  }

  burst(p: Pot): void {
    if (!p.alive) return;
    p.alive = false;
    this.ev('boom', p.x, p.z, 0.8, 5);
    for (const u of [...this.units]) {
      if (u.post || !this.alive(u) || dist(u.x, u.z, p.x, p.z) > 5 + u.r) continue;
      this.hurt(u, u.side === 1 ? 75 : 10, p.x, p.z, { heavy: u.side === 1, knock: 12, by: u.side === 1 ? this.hero : null });
    }
    for (const q of this.pots) if (q.alive && dist(q.x, q.z, p.x, p.z) < 5) this.burst(q);
  }

  // ---------------------------------------------------------------- soldiers

  /** The next point on the way: straight on, or first through the gate. */
  way(x: number, z: number, tx: number, tz: number, side: Side): { x: number; z: number; gate: Gate | null } {
    const a = this.zone(x, z), b = this.zone(tx, tz);
    if (a === b) {
      // Around the outside of the castle, when the straight way goes through it.
      const r = this.m.rings[a];
      if (r && this.cuts(x, z, tx, tz, r)) {
        const sx = x + tx >= 0 ? 1 : -1, cx = sx * (r.hw + 4);
        const near = Math.abs(x) < r.hw + 2.5 ? { x: cx, z: z < r.z0 ? r.z0 - 4 : z > r.z1 ? r.z1 + 4 : z } : { x: cx, z: tz };
        return { ...near, gate: null };
      }
      return { x: tx, z: tz, gate: null };
    }
    const g = this.gates[a < b ? a : a - 1]!;
    const dir = a < b ? 1 : -1;
    if (!this.open(g, side)) return { x: clamp(x, -2.8, 2.8), z: g.z - dir * 1.9, gate: g };
    if (Math.abs(x) < 2.9 && Math.abs(z - g.z) < 5.5) return { x: clamp(x, -2.4, 2.4), z: g.z + dir * 5, gate: null };
    return { x: clamp(x, -2.4, 2.4), z: g.z - dir * 4.6, gate: null };
  }
  private cuts(x: number, z: number, tx: number, tz: number, r: { hw: number; z0: number; z1: number }): boolean {
    for (let i = 1; i < 8; i++) { const px = lerp(x, tx, i / 8), pz = lerp(z, tz, i / 8); if (Math.abs(px) < r.hw + 1 && pz > r.z0 - 1 && pz < r.z1 + 1) return true; }
    return false;
  }

  private stepUnit(u: Unit, dt: number): void {
    u.cool -= u.cold > 0 ? dt * 0.5 : dt;
    if (u.kind === 'eagle') return;
    if (this.phase !== 'play') {
      u.vx = u.vz = 0;
      const wins = (this.phase === 'won') === (u.side === 0);
      if (wins && u.act !== 'cheer') this.set(u, 'cheer');
      return;
    }
    if (u.act === 'stagger' || u.act === 'down') { u.vx = u.vz = 0; if (u.at < u.dur) return; this.set(u, 'idle'); }
    if (u.asleep) { this.watch(u, dt); return; }
    if (u.kind === 'boss') { this.stepBoss(u, dt); return; }

    u.think -= dt;
    if (u.think <= 0) { u.think = this.rng.range(0.2, 0.4); u.target = this.choose(u); }
    const base = UNITS[u.kind];
    const t = this.byId.get(u.target);
    const target = this.alive(t) ? t : null;

    if (u.act === 'windup') {
      u.vx = u.vz = 0;
      if (target) u.yaw = turnTo(u.yaw, Math.atan2(target.x - u.x, target.z - u.z), 4 * dt);
      // A perfect block changes 'recover' to 'stagger', so the blow comes last.
      if (u.at >= u.dur) { this.set(u, 'recover', RANGED.has(u.kind) ? 0.3 : 0.45); u.cool = base.cool * this.rng.range(0.8, 1.25); this.release(u, target); }
      return;
    }
    if (u.act === 'recover') { u.vx = u.vz = 0; if (u.at < u.dur) return; this.set(u, 'idle'); }

    if (u.kind === 'siege') { this.stepSiege(u, dt); return; }
    if (MOUNTED.has(u.kind)) { this.stepRider(u, target, dt); return; }

    let gx = u.x, gz = u.z, gate: Gate | null = null, stop = 0.4, go = true;
    if (target) {
      const d = dist(u.x, u.z, target.x, target.z), edge = d - target.r - u.r;
      if (RANGED.has(u.kind)) {
        if (d < u.reach && this.sees(u, target)) {
          this.face(u, target.x, target.z, dt);
          if (u.cool <= 0) { this.set(u, 'windup', base.wind); u.vx = u.vz = 0; return; }
          if (u.post) return;
          if (edge < 6 && u.side === 1) { gx = u.x * 2 - target.x; gz = u.z * 2 - target.z; } else go = false;
        } else { gx = target.x; gz = target.z; }
      } else if (edge < u.reach && !this.walled(u, target)) {
        this.face(u, target.x, target.z, dt);
        const turnFree = target !== this.hero || this.attackers < (this.hard ? 4 : 3);
        if (u.cool <= 0 && turnFree) {
          this.set(u, 'windup', base.wind * (u.side === 1 && this.hard ? 0.85 : 1));
          if (u.kind === 'brute' || u.kind === 'elephant') {
            const f = u.kind === 'elephant' ? 0 : 1.9, r = u.kind === 'elephant' ? 5 : 2.5;
            this.danger('slam', 'circle', u.x + Math.sin(u.yaw) * f, u.z + Math.cos(u.yaw) * f, r, base.wind, u.dmg, u);
          }
          if (target === this.hero) this.attackers++;
          u.vx = u.vz = 0;
          return;
        }
        // It waits for its turn, and walks slowly around the hero.
        if (target === this.hero && u.side === 1 && edge < u.reach * 0.9) {
          const a = Math.atan2(u.x - target.x, u.z - target.z) + (u.id % 2 ? 0.5 : -0.5), rr = target.r + u.r + u.reach * 0.95;
          this.walk(u, target.x + Math.sin(a) * rr, target.z + Math.cos(a) * rr, u.speed * 0.35, dt, false);
          this.face(u, target.x, target.z, dt * 2);
          return;
        }
        go = false;
      } else { gx = target.x; gz = target.z; }
    } else {
      const aim = this.errand(u);
      if (!aim) go = false; else { gx = aim.x; gz = aim.z; stop = aim.stop; }
    }
    if (u.post) return;
    if (!go) { this.halt(u, dt); return; }
    const w = this.way(u.x, u.z, gx, gz, u.side);
    gate = w.gate;
    if (gate && Math.abs(u.z - gate.z) < 2.4 + u.r && Math.abs(u.x) < GATE_HW + 1) {
      if (gate.side === u.side) { this.halt(u, dt); return; }
      this.face(u, u.x, gate.z, dt);
      u.vx = u.vz = 0;
      if (u.cool <= 0 && !RANGED.has(u.kind)) { this.set(u, 'windup', base.wind); u.target = -1; }
      else if (u.act !== 'idle') this.set(u, 'idle');
      return;
    }
    if (dist(u.x, u.z, w.x, w.z) < stop) { this.halt(u, dt); return; }
    const hurry = u.side === 0 && !target && dist(u.x, u.z, gx, gz) > 7 ? (this.mounted ? 1.9 : 1.35) : 1;
    this.walk(u, w.x, w.z, u.speed * hurry, dt);
  }

  private halt(u: Unit, dt: number): void {
    u.vx = lerp(u.vx, 0, 1 - Math.exp(-12 * dt)); u.vz = lerp(u.vz, 0, 1 - Math.exp(-12 * dt));
    if (u.act !== 'idle') this.set(u, 'idle');
    if (u.side === 0 && u.target < 0 && u !== this.king) u.yaw = turnTo(u.yaw, this.order === 'wall' ? this.hold.yaw : this.formYaw, 4 * dt);
  }
  private face(u: Unit, x: number, z: number, dt: number): void { u.yaw = turnTo(u.yaw, Math.atan2(x - u.x, z - u.z), 9 * dt); }

  private walk(u: Unit, x: number, z: number, v: number, dt: number, turnBody = true): void {
    let a = Math.atan2(x - u.x, z - u.z);
    if (u.slide > 0) { u.slide -= dt; a += u.slideDir * 1.35; }
    if (u.cold > 0) v *= 0.4;
    const f = 1 - Math.exp(-9 * dt);
    u.vx = lerp(u.vx, Math.sin(a) * v, f); u.vz = lerp(u.vz, Math.cos(a) * v, f);
    u.x += u.vx * dt; u.z += u.vz * dt;
    if (turnBody) u.yaw = turnTo(u.yaw, a, 9 * dt);
    if (u.act !== 'move') this.set(u, 'move');
  }

  /** A guard that has not seen anybody yet. */
  private watch(u: Unit, dt: number): void {
    u.think -= dt;
    if (u.think > 0) return;
    u.think = 0.3;
    const za = this.zone(u.x, u.z);
    for (const v of this.units) {
      if (v.side === u.side || !this.alive(v)) continue;
      if (dist(u.x, u.z, v.x, v.z) < (v === this.hero ? 19 : 14) && this.linked(za, this.zone(v.x, v.z), 0)) {
        for (const w of this.units) if (w.asleep && dist(w.x, w.z, u.x, u.z) < 9) w.asleep = false;
        u.asleep = false;
        return;
      }
    }
  }

  private sees(u: Unit, t: Unit): boolean { return u.post || t.post || this.linked(this.zone(u.x, u.z), this.zone(t.x, t.z), 1) && this.linked(this.zone(u.x, u.z), this.zone(t.x, t.z), 0); }

  private choose(u: Unit): number {
    const ranged = RANGED.has(u.kind), mounted = MOUNTED.has(u.kind);
    let range = u.side === 1 ? (this.m.type === 'raid' ? 34 : mounted ? 45 : 11) : this.order === 'charge' ? 60 : this.order === 'wall' ? 3.4 : 10;
    if (ranged) range = u.side === 0 && this.order === 'charge' ? 45 : u.reach + 1;
    if (u.kind === 'king') range = this.m.king === 2 ? 0 : 9;
    let best = -1, bs = range;
    const za = this.zone(u.x, u.z);
    for (const v of this.units) {
      if (v.side === u.side || !this.alive(v) || (v.post && !ranged)) continue;
      if (v === this.hero && this.phase !== 'play') continue;
      if (v.asleep && this.order !== 'charge') continue;
      let d = dist(u.x, u.z, v.x, v.z);
      if (d > range) continue;
      if (!u.post && !v.post && !this.linked(za, this.zone(v.x, v.z), u.side)) continue;
      if (u.side === 0 && this.order === 'follow' && u.kind !== 'king' && !ranged && dist(v.x, v.z, this.hero.x, this.hero.z) > 15) continue;
      if (u.post && d < 4) continue;
      if (v.kind === 'eagle' || v.kind === 'king') d += 3;
      if (v === this.hero) d *= mounted ? 0.4 : 0.8;
      if (d < bs) { bs = d; best = v.id; }
    }
    return best;
  }

  /** Where a soldier goes when there is nobody to fight. */
  private errand(u: Unit): { x: number; z: number; stop: number } | null {
    if (u.side === 1) return this.m.type === 'raid' ? null : { x: this.king!.x, z: this.king!.z, stop: 1.8 };
    if (u.kind === 'king') { const z = this.m.rings[this.m.rings.length - 1]!.z1 - 17; return dist(u.x, u.z, 0, z) > 1 ? { x: 0, z, stop: 0.6 } : null; }
    if (this.order === 'charge' && this.m.type === 'raid') {
      const g = this.gates[this.broken];
      if (g && !RANGED.has(u.kind) && dist(this.hero.x, this.hero.z, 0, g.z) < 45) return { x: 0, z: g.z + 4, stop: 0.5 };
    }
    const p = this.slotPos(u.slot);
    return { ...p, stop: 0.5 };
  }

  private release(u: Unit, target: Unit | null): void {
    if (RANGED.has(u.kind)) {
      if (!target) return;
      const d = dist(u.x, u.z, target.x, target.z), T = d / 27, miss = (u.side === 1 ? 0.045 : 0.03) * d;
      const y = u.y + 1.5, sx = u.x + Math.sin(u.yaw) * (u.post ? 1.6 : 0.6), sz = u.z + Math.cos(u.yaw) * (u.post ? 1.6 : 0.6);
      this.shoot('arrow', u.side, sx, y, sz, target.x + target.vx * T * 0.7 + this.rng.range(-miss, miss), target.y + centre(target), target.z + target.vz * T * 0.7 + this.rng.range(-miss, miss), 27, u.dmg);
      this.ev('shoot', u.x, u.z, y);
      return;
    }
    if (target) {
      if (u.kind === 'brute' || u.kind === 'elephant') return; // The danger circle does the damage.
      const d = dist(u.x, u.z, target.x, target.z) - target.r - u.r;
      if (d < u.reach + 0.5 && !this.walled(u, target) && Math.cos(turn(u.yaw, Math.atan2(target.x - u.x, target.z - u.z))) > 0.3) this.hurt(target, u.dmg, u.x, u.z, { heavy: false, knock: u.side === 0 ? 2 : 3, by: u });
      return;
    }
    for (const g of this.gates) if (g.side !== u.side && g.hp > 0 && Math.abs(u.z - g.z) < 3 + u.r + (u.kind === 'elephant' ? 3 : 0)) { this.hitGate(g, u.dmg * (u.side === 0 ? 0.45 : 0.55)); return; }
  }

  private stepRider(u: Unit, target: Unit | null, dt: number): void {
    if (u.gallop > 0) {
      // After a hit the rider goes on, turns, and comes back.
      u.gallop -= dt;
      this.walk(u, u.tx, u.tz, u.speed, dt);
      if (dist(u.x, u.z, u.tx, u.tz) < 2) u.gallop = 0;
      return;
    }
    if (target) {
      const w = this.way(u.x, u.z, target.x, target.z, u.side);
      this.walk(u, w.x, w.z, u.speed, dt);
      if (dist(u.x, u.z, target.x, target.z) - target.r - u.r < u.reach - 0.8 && u.cool <= 0 && !this.walled(u, target)) {
        this.hurt(target, u.dmg, u.x, u.z, { heavy: false, knock: 5, by: u });
        this.ev('swing', u.x, u.z, 2, 0);
        u.cool = UNITS[u.kind].cool;
        const a = Math.atan2(target.x - u.x, target.z - u.z) + this.rng.range(-0.5, 0.5);
        u.tx = target.x + Math.sin(a) * 11; u.tz = target.z + Math.cos(a) * 11;
        u.gallop = 1.5;
      }
      return;
    }
    const e = this.errand(u);
    if (!e) { this.halt(u, dt); return; }
    const w = this.way(u.x, u.z, e.x, e.z, u.side);
    if (w.gate && Math.abs(u.z - w.gate.z) < 3.6) {
      u.vx = u.vz = 0;
      if (u.act !== 'idle') this.set(u, 'idle');
      if (u.cool <= 0 && w.gate.side !== u.side) { this.hitGate(w.gate, u.dmg * 0.4); u.cool = 1.6; }
      return;
    }
    if (dist(u.x, u.z, w.x, w.z) < e.stop + 1) { this.halt(u, dt); return; }
    this.walk(u, w.x, w.z, Math.min(u.speed, 3 + dist(u.x, u.z, w.x, w.z) * 1.2), dt);
  }

  /** The enemy catapult rolls near and throws rocks at the gate, and later at the king. */
  private stepSiege(u: Unit, dt: number): void {
    const g = this.gates[0]!;
    const goalZ = g.z - 42;
    if (u.z < goalZ) { this.walk(u, u.x, goalZ + 1, u.speed, dt); return; }
    this.halt(u, dt);
    this.face(u, 0, g.z, dt);
    if (u.cool > 0) return;
    u.cool = UNITS.siege.cool;
    this.set(u, 'recover', 0.8);
    const tx = this.rng.range(-3, 3), tz = g.hp > 0 ? g.z - 1.5 : this.king!.z - 3;
    this.shoot('boulder', 1, u.x, 3, u.z, tx, 0.4, tz, 22, 0);
    const d = this.danger('boulder', 'circle', tx, tz, 3.6, dist(u.x, u.z, tx, tz) / 22, u.dmg * 0.6, u);
    d.by = u.id;
    this.ev('bolt', u.x, u.z, 3);
  }

  // ---------------------------------------------------------------- bosses

  spawnBoss(id: string, x: number, z: number): Unit {
    const d = BOSSES[id]!;
    const u = this.spawn('boss', 1, x, z);
    u.boss = d;
    const f = this.hard ? 1.25 : 1;
    // In the endless battle the wave makes a chief strong, and not his place in the campaign.
    const endless = this.m.type === 'endless';
    u.hp = u.maxHp = endless ? 1200 * this.hpScale : d.hp * f;
    u.dmg = endless ? 14 * this.dmgScale : d.dmg * f;
    u.speed = d.speed;
    u.r = d.body === 'elephant' ? 2.4 : d.body === 'rider' ? 1.1 : 0.6 * d.scale;
    u.reach = d.body === 'elephant' ? 4.6 : 2 + d.scale * 0.7;
    u.cool = 2.4;
    this.boss = u;
    this.bossIn = true;
    this.ev('bossin', x, z, 2, 0, d.name);
    return u;
  }

  private stepBoss(u: Unit, dt: number): void {
    const d = u.boss!, h = this.hero;
    if (!u.phase2 && u.hp < u.maxHp * 0.5) {
      u.phase2 = true;
      u.speed *= 1.15;
      u.cool = Math.min(u.cool, 0.6);
      this.ev('roar', u.x, u.z, 2);
    }
    const pace = (u.phase2 ? 0.72 : 1) * (this.hard ? 0.85 : 1);
    if (u.act === 'special') {
      if (u.move === 'charge') {
        if (u.at < u.dur - 0.55) { u.vx = u.vz = 0; }
        else { const v = 27; u.vx = Math.sin(u.yaw) * v; u.vz = Math.cos(u.yaw) * v; u.x += u.vx * dt; u.z += u.vz * dt; }
      } else if (u.move === 'leap') {
        const p = clamp((u.at - 0.35) / (u.dur - 0.35), 0, 1);
        if (p > 0) { const left = Math.max(dt, u.dur - u.at + dt); u.x += (u.tx - u.x) * dt / left; u.z += (u.tz - u.z) * dt / left; u.y = Math.sin(p * Math.PI) * 5; }
      }
      if (u.at >= u.dur) { u.y = 0; u.vx = u.vz = 0; this.set(u, 'recover', u.move === 'volley' || u.move === 'summon' ? 0.4 : 1.25 * pace); u.cool = this.rng.range(1.6, 2.6) * pace; u.move = null; }
      return;
    }
    if (u.act === 'recover') { u.vx = u.vz = 0; if (u.at < u.dur) return; this.set(u, 'idle'); }
    u.think -= dt;
    if (u.think <= 0) {
      u.think = 0.5;
      const near = this.nearest(u, 40, (v) => this.linked(this.zone(u.x, u.z), this.zone(v.x, v.z), 1));
      const canHero = this.alive(h) && this.linked(this.zone(u.x, u.z), this.zone(h.x, h.z), 1) && dist(u.x, u.z, h.x, h.z) < 34;
      u.target = canHero && this.rng.chance(0.75) ? h.id : near?.id ?? -1;
    }
    const target = this.byId.get(u.target);
    if (u.act === 'windup') {
      u.vx = u.vz = 0;
      if (u.at >= u.dur) {
        this.set(u, 'recover', 0.5 * pace);
        u.cool = Math.max(u.cool, 0.5);
        for (const v of [...this.units]) {
          if (v.side === 1 || !this.alive(v)) continue;
          const q = dist(u.x, u.z, v.x, v.z) - v.r - u.r;
          if (q < u.reach && !this.walled(u, v) && Math.cos(turn(u.yaw, Math.atan2(v.x - u.x, v.z - u.z))) > 0.2) this.hurt(v, u.dmg, u.x, u.z, { heavy: false, knock: 7, by: u });
        }
        if (!this.alive(target)) for (const g of this.gates) if (g.side === 0 && g.hp > 0 && Math.abs(u.z - g.z) < 4 + u.r) this.hitGate(g, u.dmg * 1.4);
        this.ev('swing', u.x, u.z, 1.6, 3);
      }
      return;
    }
    if (!this.alive(target)) {
      if (this.m.type === 'raid') { this.halt(u, dt); return; }
      const w = this.way(u.x, u.z, this.king!.x, this.king!.z, 1);
      if (w.gate && Math.abs(u.z - w.gate.z) < 3 + u.r) { this.halt(u, dt); this.face(u, u.x, w.gate.z, dt); if (u.cool <= 0) { u.cool = 1.4; this.set(u, 'windup', 0.6); } return; }
      this.walk(u, w.x, w.z, u.speed, dt);
      return;
    }
    const gap = dist(u.x, u.z, target.x, target.z) - target.r - u.r;
    if (u.cool <= 0) { this.startMove(u, target, gap, pace); return; }
    if (gap < u.reach * 0.75 && !this.walled(u, target)) {
      this.face(u, target.x, target.z, dt);
      if (this.rng.chance(dt * 1.6)) this.set(u, 'windup', 0.55 * (this.hard ? 0.85 : 1)); else this.halt(u, dt);
      return;
    }
    const w = this.way(u.x, u.z, target.x, target.z, 1);
    this.walk(u, w.x, w.z, u.speed, dt);
    void d;
  }

  private startMove(u: Unit, t: Unit, gap: number, pace: number): void {
    const d = u.boss!;
    const can = d.moves.filter((m) => (m === 'spin' ? gap < 5 : m === 'slam' ? gap < 7 : m === 'summon' ? u.summons < 2 && u.hp < u.maxHp * (0.8 - u.summons * 0.4) : true));
    const move: MoveName | undefined = can.includes('summon') ? 'summon' : can.length ? this.rng.pick(can) : undefined;
    if (!move) { u.cool = 0.4; return; }
    u.move = move;
    u.vx = u.vz = 0;
    u.yaw = Math.atan2(t.x - u.x, t.z - u.z);
    const big = d.body === 'elephant' ? 1.4 : 1, dmg = u.dmg * 1.35;
    if (move === 'slam') {
      const T = 0.95 * pace; this.set(u, 'special', T);
      const f = Math.min(gap + u.r, 3.4);
      this.danger('slam', 'circle', u.x + Math.sin(u.yaw) * f, u.z + Math.cos(u.yaw) * f, 3.9 * big, T, dmg, u);
    } else if (move === 'spin') {
      const T = 0.9 * pace; this.set(u, 'special', T);
      this.danger('slam', 'circle', u.x, u.z, 5 * big, T, dmg, u);
    } else if (move === 'charge') {
      const T = 0.95 * pace + 0.55; this.set(u, 'special', T);
      this.danger('charge', 'line', u.x, u.z, 1.7 * big, T - 0.42, dmg, u, u.yaw, 16);
    } else if (move === 'leap') {
      const T = 1.25 * pace + 0.1; this.set(u, 'special', T);
      u.tx = t.x + t.vx * 0.3; u.tz = t.z + t.vz * 0.3;
      this.danger('slam', 'circle', u.tx, u.tz, 4.4 * big, T, dmg, u);
    } else if (move === 'volley') {
      this.set(u, 'special', 1);
      const n = u.phase2 ? 9 : 6;
      for (let i = 0; i < n; i++) {
        const a = this.rng.range(0, 6.28), r = i === 0 ? 0 : this.rng.range(2, 9);
        this.danger('arrows', 'circle', t.x + t.vx * 0.4 + Math.cos(a) * r, t.z + t.vz * 0.4 + Math.sin(a) * r, 2.5, 1.25 + i * 0.12, u.dmg, u);
      }
    } else if (move === 'fire') {
      const T = 1.1 * pace; this.set(u, 'special', T);
      const n = u.phase2 ? 8 : 5;
      for (let i = 0; i < n; i++) this.danger('fire', 'line', u.x, u.z, 1.1, T + (u.phase2 ? (i % 2) * 0.5 : 0), dmg, u, u.yaw + (i / n) * Math.PI * 2, 17);
    } else if (move === 'summon') {
      u.summons++;
      this.set(u, 'special', 1);
      d.guards.forEach((k, i) => {
        for (let j = 0; j < 2; j++) {
          // The guards come next to their chief, on his side of walls and closed gates.
          const a = (i * 2 + j) * 1.7, p = { x: u.x + Math.cos(a) * 5, z: u.z + Math.sin(a) * 5, r: UNITS[k].r, y: 0 };
          if (!this.walled(u, p)) this.pushOut(p, 1);
          const s = this.walled(u, p) ? this.spawn(k, 1, u.x + Math.cos(a) * 0.5, u.z + Math.sin(a) * 0.5) : this.spawn(k, 1, p.x, p.z);
          this.unstick(s);
        }
      });
    }
    this.ev('roar', u.x, u.z, 2, 1, move);
  }

  danger(kind: Danger['kind'], shape: Danger['shape'], x: number, z: number, r: number, dur: number, dmg: number, by: Unit, yaw = 0, len = 0): Danger {
    const d: Danger = { id: this.nextId++, shape, kind, x, z, r, yaw, len, t: 0, dur, dmg, side: by.side, by: by.id };
    this.dangers.push(d);
    return d;
  }

  inDanger(d: Danger, x: number, z: number, pad = 0): boolean {
    if (d.shape === 'circle') return dist(x, z, d.x, d.z) < d.r + pad;
    const dx = x - d.x, dz = z - d.z, s = Math.sin(d.yaw), k = Math.cos(d.yaw), along = dx * s + dz * k, across = Math.abs(dx * k - dz * s);
    return along > -pad && along < d.len + pad && across < d.r + pad;
  }

  private stepDangers(dt: number): void {
    for (const d of this.dangers) {
      d.t += dt;
      const src = this.byId.get(d.by);
      // A boss or brute that is stunned or dead does not finish the blow.
      if (d.kind !== 'boulder' && d.kind !== 'arrows' && (!this.alive(src) || src.act === 'stagger' || src.act === 'down')) { d.t = 1e9; continue; }
      if (d.t < d.dur) continue;
      d.t = 1e9;
      this.ev(d.kind === 'boulder' || d.kind === 'fire' ? 'boom' : 'slam', d.x, d.z, 0.3, d.shape === 'line' ? -1 : d.r, d.kind);
      if (d.shape === 'line' && d.kind === 'fire') for (let i = 1; i < 6; i++) this.ev('boom', d.x + Math.sin(d.yaw) * i * 3, d.z + Math.cos(d.yaw) * i * 3, 0.3, 1.5, 'fire');
      for (const u of [...this.units]) {
        if (u.side === d.side || u.post || !this.alive(u) || (u === this.hero && this.hero.y > 1.2) || !this.inDanger(d, u.x, u.z, u.r * 0.5)) continue;
        const own = u.side === 0 && u !== this.hero ? 0.7 : 1;
        this.hurt(u, d.dmg * own, d.x, d.z, { heavy: d.kind !== 'arrows', knock: 9, by: d.kind === 'arrows' || d.kind === 'boulder' ? null : src ?? null, shot: d.kind === 'arrows' });
      }
      for (const p of this.pots) if (p.alive && this.inDanger(d, p.x, p.z)) this.burst(p);
      if (d.side === 1) for (const g of this.gates) if (g.side === 0 && g.hp > 0 && Math.abs(d.x) < GATE_HW + d.r && Math.abs(d.z - g.z) < d.r + 1.2) this.hitGate(g, d.dmg * (d.kind === 'boulder' ? 1.6 : 1));
    }
    if (this.dangers.some((d) => d.t > 1e8)) this.dangers = this.dangers.filter((d) => d.t < 1e8);
  }

  // ---------------------------------------------------------------- things

  private stepShots(dt: number): void {
    for (const s of this.shots) {
      s.age += dt;
      if (s.stuck) { s.life -= dt; continue; }
      const steps = s.kind === 'arrow' || s.kind === 'boulder' ? 1 : 2, q = dt / steps;
      for (let n = 0; n < steps && !s.stuck; n++) {
        s.x += s.vx * q; s.y += s.vy * q; s.z += s.vz * q;
        s.vy -= 9.8 * q;
        if (s.kind === 'boulder') { if (s.y <= 0.3) s.life = 0; continue; }
        for (const u of this.units) {
          if (u.side === s.side || !this.alive(u) || s.hits.includes(u.id)) continue;
          const tall = u.kind === 'elephant' || u.boss?.body === 'elephant' ? 4.2 : MOUNTED.has(u.kind) || u.boss?.body === 'rider' || (u === this.hero && this.mounted) ? 2.9 : 2 * (u.boss?.scale ?? 1);
          const fat = s.kind === 'arrow' ? 0.2 : 0.5;
          if (s.y < u.y - 0.1 || s.y > u.y + tall + 0.2 || dist(s.x, s.z, u.x, u.z) > u.r + fat) continue;
          s.hits.push(u.id);
          const own = s.kind === 'pilum' || s.kind === 'bolt';
          this.hurt(u, s.dmg, s.x - s.vx, s.z - s.vz, { heavy: s.kind === 'bolt', knock: s.kind === 'arrow' ? 1.5 : 7, by: own ? this.hero : null, shot: true });
          if (own) this.ev('stick', u.x, u.z, s.y, 1);
          if (--s.pierce <= 0) { s.life = 0; s.stuck = true; break; }
        }
        if (s.side === 0 && s.kind !== 'arrow') for (const p of this.pots) if (p.alive && s.y < 1.6 && dist(s.x, s.z, p.x, p.z) < 1) this.burst(p);
        if (!s.stuck && s.y <= 0.05) { s.stuck = true; s.y = 0.05; s.life = Math.min(s.life, 2.5); this.ev('stick', s.x, s.z, 0.1); }
        if (!s.stuck && s.age > 0.12) {
          for (const b of this.boxes) if (s.y < b.h && s.x > b.x0 && s.x < b.x1 && s.z > b.z0 && s.z < b.z1) { s.stuck = true; s.life = Math.min(s.life, 2.5); break; }
          for (const g of this.gates) if (g.hp > 0 && g.side !== s.side && s.y < g.box.h && Math.abs(s.x) < GATE_HW && Math.abs(s.z - g.z) < 0.7) { s.stuck = true; s.life = 0; this.hitGate(g, s.kind === 'arrow' ? 1 : s.dmg * 0.4); }
        }
      }
      s.life -= dt;
    }
    if (this.shots.some((s) => s.life <= 0)) this.shots = this.shots.filter((s) => s.life > 0);
  }

  private stepLoot(dt: number): void {
    const h = this.hero, up = h.act !== 'dead';
    for (const l of this.loot) {
      l.age += dt;
      const d = dist(l.x, l.z, h.x, h.z);
      if (up && l.age > 0.5 && d < (this.mounted ? 7 : 5) && !(l.kind === 'bread' && h.hp >= h.maxHp)) {
        const v = 9 + l.age * 3, dx = (h.x - l.x) / (d || 1), dz = (h.z - l.z) / (d || 1);
        l.x += dx * Math.min(v * dt, d); l.z += dz * Math.min(v * dt, d);
        l.y = lerp(l.y, 1 + h.y, 1 - Math.exp(-6 * dt));
        if (d < 1.1) {
          l.age = 1e9;
          if (l.kind === 'bread') { h.hp = Math.min(h.maxHp, h.hp + l.value); this.ev('bread', l.x, l.z, l.y, l.value); }
          else { this.gold += l.value; this.ev(l.kind, l.x, l.z, l.y, l.value); }
        }
        continue;
      }
      l.vy -= GRAVITY * dt;
      l.x += l.vx * dt; l.y += l.vy * dt; l.z += l.vz * dt;
      if (l.y < 0.35) { l.y = 0.35; l.vy = Math.abs(l.vy) > 2 ? -l.vy * 0.4 : 0; l.vx *= 0.6; l.vz *= 0.6; }
      const p = { x: l.x, z: l.z, r: 0.3, y: 0 };
      this.pushOut(p, 0);
      l.x = p.x; l.z = p.z;
    }
    this.loot = this.loot.filter((l) => l.age < 60);
    if (up) for (const c of this.chests) if (!c.open && dist(c.x, c.z, h.x, h.z) < 2.6) {
      c.open = true;
      this.ev('chest', c.x, c.z, 1);
      for (let g = c.gold; g > 0; g -= 10) this.drop('coin', Math.min(10, g), c.x, 1, c.z);
      this.drop('gem', 20, c.x, 1, c.z);
    }
  }

  private stepRam(dt: number): void {
    const r = this.ram;
    if (!r || this.phase !== 'play') return;
    r.moving = false;
    r.hit = Math.max(0, r.hit - dt);
    const g = this.gates[r.ring];
    if (!g) return;
    if (g.hp <= 0) { r.ring++; r.t = 0; return; }
    const goal = g.z - 5.4;
    if (r.z < goal - 0.05) {
      let own = false, foe = false;
      for (const u of this.units) {
        if (!this.alive(u) || u.post || u.asleep) continue;
        const d = dist(u.x, u.z, r.x, r.z);
        if (u.side === 0 && d < 12) own = true;
        if (u.side === 1 && d < 7) foe = true;
      }
      // It rolls beside the way and turns to the gate at the end.
      if (own && !foe) { r.z = Math.min(goal, r.z + 3.4 * dt); r.x = -7 * clamp((goal - r.z) / 24, 0, 1); r.moving = true; }
      return;
    }
    r.t += dt;
    if (r.t > 1.7) { r.t = 0; r.hit = 0.35; this.hitGate(g, 62); }
  }

  // ---------------------------------------------------------------- bodies

  private separate(): void {
    const list = this.units.filter((u) => !u.post && u.act !== 'dead' && u.act !== 'roll');
    for (let i = 0; i < list.length; i++) {
      const a = list[i]!;
      for (let j = i + 1; j < list.length; j++) {
        const b = list[j]!;
        const dx = b.x - a.x, dz = b.z - a.z, min = a.r + b.r + 0.12;
        if (dx > min || dx < -min || dz > min || dz < -min) continue;
        const d = Math.hypot(dx, dz);
        if (d >= min) continue;
        const nx = d > 0.001 ? dx / d : 1, nz = d > 0.001 ? dz / d : 0, over = min - d;
        const ma = this.mass(a), mb = this.mass(b), wa = mb / (ma + mb);
        a.x -= nx * over * wa; a.z -= nz * over * wa;
        b.x += nx * over * (1 - wa); b.z += nz * over * (1 - wa);
      }
    }
  }
  private mass(u: Unit): number {
    if (u === this.hero) return this.mounted ? 12 : 5;
    return u.kind === 'eagle' ? 1e6 : u.kind === 'boss' || u.kind === 'elephant' || u.kind === 'siege' ? 40 : u.kind === 'king' ? 30 : u.kind === 'brute' ? 5 : u.side === 0 ? 1 : 1.6;
  }

  /** Moves a round body out of walls, closed gates, and fences. Returns true if it touched one. */
  pushOut(p: { x: number; z: number; r: number; y: number }, side: Side): boolean {
    let hit = false;
    const one = (b: Box) => {
      if (b.low && p.y > 0.55) return;
      const cx = clamp(p.x, b.x0, b.x1), cz = clamp(p.z, b.z0, b.z1), dx = p.x - cx, dz = p.z - cz, d2 = dx * dx + dz * dz;
      if (d2 >= p.r * p.r) return;
      hit = true;
      if (d2 > 1e-8) { const d = Math.sqrt(d2), k = (p.r - d) / d; p.x += dx * k; p.z += dz * k; return; }
      const l = p.x - b.x0, r = b.x1 - p.x, f = p.z - b.z0, k = b.z1 - p.z, m = Math.min(l, r, f, k);
      if (m === l) p.x = b.x0 - p.r; else if (m === r) p.x = b.x1 + p.r; else if (m === f) p.z = b.z0 - p.r; else p.z = b.z1 + p.r;
    };
    for (const b of this.boxes) one(b);
    for (const g of this.gates) if (!this.open(g, side)) one(g.box);
    const B = this.bound;
    if (p.x < -B.x || p.x > B.x || p.z < B.z0 || p.z > B.z1) { p.x = clamp(p.x, -B.x, B.x); p.z = clamp(p.z, B.z0, B.z1); hit = true; }
    return hit;
  }

  /** Is there a wall or a closed gate between two bodies? A body in the doorway of a gate is on both sides. */
  walled(a: { x: number; z: number }, b: { x: number; z: number }): boolean {
    const inside = (p: { x: number; z: number }, q: Box) => p.x > q.x0 && p.x < q.x1 && p.z > q.z0 && p.z < q.z1;
    const cut = (q: Box) => {
      let t0 = 0, t1 = 1;
      for (const [p, d, lo, hi] of [[a.x, b.x - a.x, q.x0, q.x1], [a.z, b.z - a.z, q.z0, q.z1]] as const) {
        if (Math.abs(d) < 1e-9) { if (p <= lo || p >= hi) return false; continue; }
        const u = (lo - p) / d, v = (hi - p) / d;
        t0 = Math.max(t0, Math.min(u, v)); t1 = Math.min(t1, Math.max(u, v));
      }
      return t0 < t1;
    };
    return this.boxes.some((q) => !q.low && cut(q)) || this.gates.some((g) => g.hp > 0 && !inside(a, g.box) && !inside(b, g.box) && cut(g.box));
  }

  private collide(u: Unit): void {
    const x = u.x, z = u.z;
    if (!this.pushOut(u, u.side)) return;
    if (u === this.hero || u.slide > 0 || u.act !== 'move') return;
    // The body met a wall. If the way goes on behind it, the soldier walks along it for a moment.
    const nx = u.x - x, nz = u.z - z, n = Math.hypot(nx, nz), v = Math.hypot(u.vx, u.vz);
    if (n < 1e-4 || v < 0.5) return;
    if ((u.vx * nx + u.vz * nz) / (n * v) > -0.75) return;
    u.slide = 0.7;
    u.slideDir = u.id % 2 ? 1 : -1;
  }
  private unstick(u: Unit): void { for (let i = 0; i < 4 && this.pushOut(u, u.side); i++); }

  // ---------------------------------------------------------------- the course of the mission

  private finish(p: 'won' | 'lost'): void {
    if (this.phase !== 'play') return;
    this.phase = p;
    this.phaseT = 0;
    this.dangers = [];
    this.at = null;
    this.ev(p);
  }

  private stepMission(dt: number): void {
    if (this.m.type !== 'raid') { this.stepWaves(dt); return; }
    const last = this.m.rings[this.m.rings.length - 1]!, n = this.m.rings.length;
    if (this.broken < n) return;
    if (!this.bossIn && this.m.boss) {
      const left = this.units.filter((u) => u.side === 1 && this.alive(u) && !u.post && this.zone(u.x, u.z) === n).length;
      if (left <= 1) this.spawnBoss(this.m.boss, 0, last.z1 - 15);
      return;
    }
    if (this.boss && this.alive(this.boss)) return;
    if (!this.flagStage) {
      this.flagStage = true;
      this.flag = { x: 0, z: last.z1 - 17, up: 0 };
      for (const u of this.units) if (u.side === 1 && this.alive(u)) { u.act = 'dead'; u.at = 1.6; this.ev('kill', u.x, u.z, 1 + u.y, 1, 'flee'); }
      this.dangers = [];
      return;
    }
    const f = this.flag!;
    if (this.alive(this.hero) && dist(this.hero.x, this.hero.z, f.x, f.z) < 4.5) {
      if (f.up === 0) this.ev('flag', f.x, f.z, 3);
      f.up += dt / 1.8;
    }
    if (f.up >= 1) this.finish('won');
  }

  private waveAt(n: number): Wave | null { return this.m.type === 'endless' ? foreverWave(n, new Rng(this.seed + n * 7919)) : this.m.waves[n] ?? null; }

  /** Takes one of the offered gifts, and the battle goes on. */
  take(id: BoonId): void {
    if (!this.offer?.some((b) => b.id === id)) return;
    this.offer = null;
    this.taken[id] = (this.taken[id] ?? 0) + 1;
    const h = this.hero, s = this.stats, a = this.army, g = this.gates[0]!, z = g.z + 8;
    const join = (kind: Kind, n: number) => { for (let i = 0; i < n; i++) this.recruit(kind, (i - (n - 1) / 2) * 1.8, z); };
    switch (id) {
      case 'legion': a.legion += 4; join('legion', 4); break;
      case 'archers': a.archers += 3; join('archer', 3); break;
      case 'riders': a.riders += 2; join('rider', 2); break;
      case 'drill': this.drill *= 1.25; for (const u of this.allies()) { u.hp *= 1.25; u.maxHp *= 1.25; u.dmg *= 1.25; } break;
      case 'blade': s.dmg *= 1.18; break;
      case 'heart': s.maxHp *= 1.2; h.maxHp = s.maxHp; h.hp = h.maxHp; break;
      case 'shield': s.guard *= 1.3; this.guard = s.guard; break;
      case 'gate': g.maxHp *= 1.25; g.hp = g.maxHp; break;
      case 'spears': s.pilums += 2; s.pilumDmg *= 1.25; this.pilums = s.pilums; break;
      case 'fury': s.furyGain *= 1.25; this.furyMeter = 100; break;
      case 'hooves': s.trample += 35; break;
      case 'life': this.lives++; break;
      case 'eagle': if (this.king) { this.king.maxHp *= 1.25; this.king.hp = this.king.maxHp; } break;
    }
    this.ev('boon', h.x, h.z, 1);
  }
  private drill = 1;

  private stepWaves(dt: number): void {
    if (!this.waveOn) {
      this.waveT -= dt;
      if (this.waveT > 0) return;
      const w = this.waveAt(this.wave + 1);
      if (!w) { this.finish('won'); return; }
      this.wave++;
      this.waveOn = true;
      if (this.m.type === 'endless') this.grow(foreverLevel(this.wave));
      this.empire = w.empire ?? this.m.empire;
      this.ev('wave', this.hero.x, this.hero.z, 1, this.wave + 1);
      const z = this.bound.z0 + 6;
      let i = 0;
      for (const [k, c] of Object.entries(w.kinds) as [Kind, number][]) {
        const at = k === 'siege' ? 26 : this.rng.range(-22, 22);
        for (let j = 0; j < c; j++, i++) {
          const u = this.spawn(k, 1, k === 'siege' ? at * (j % 2 ? -1 : 1) : clamp(at + ((j % 5) - 2) * 2.2, -46, 46), z + Math.floor(j / 5) * 2.2 + (i % 3));
          u.yaw = 0;
        }
      }
      if (w.boss) this.spawnBoss(w.boss, 0, z + 4);
      return;
    }
    if (this.units.some((u) => u.side === 1 && this.alive(u))) return;
    this.waveOn = false;
    this.boss = null;
    const more = !!this.waveAt(this.wave + 1), endless = this.m.type === 'endless';
    this.waveT = endless ? 5 : more ? 7 : 1.6;
    // A hero who fell with his last life gets no gift, because the reign ends now.
    if (endless && (this.alive(this.hero) || this.lives > 0)) { const gifts = threeBoons(this.taken, this.rng); this.offer = gifts.length ? gifts : null; }
    for (const g of this.gates) g.hp = Math.min(g.maxHp, g.hp + g.maxHp * 0.4);
    if (this.king) this.king.hp = Math.min(this.king.maxHp, this.king.hp + this.king.maxHp * 0.25);
    this.reinforce(0.6, 0, this.gates[0]!.z + 8);
    this.ev('waveclear', this.hero.x, this.hero.z, 1, this.wave + 1);
  }

  /** 1 star for the victory, 1 for no lost life, 1 for all chests (or for a gate that still stands). */
  stars(): number {
    if (this.phase !== 'won') return 0;
    const full = this.lives >= (this.hard ? LIVES - 1 : LIVES);
    const third = this.m.type === 'raid' ? this.chests.every((c) => c.open) : !this.gateFell;
    return 1 + (full ? 1 : 0) + (third ? 1 : 0);
  }
}

/** The height of the middle of the body. */
export const centre = (u: Unit): number => (u.kind === 'elephant' || u.boss?.body === 'elephant' ? 2.4 : MOUNTED.has(u.kind) || u.boss?.body === 'rider' ? 1.9 : 1.15 * (u.boss?.scale ?? 1));
const turnedTo = (h: Unit, x: number, z: number): boolean => Math.cos(turn(h.yaw, Math.atan2(x - h.x, z - h.z))) > -0.1;
