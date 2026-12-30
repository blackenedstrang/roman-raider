import { clamp } from '../sim/math';
import { noInput, type Input, type Order } from '../sim/types';

export type Button = 'attack' | 'shield' | 'dodge' | 'pilum' | 'fury' | 'use' | 'order';
const KEYS: Record<string, Button> = { KeyJ: 'attack', KeyK: 'shield', ShiftLeft: 'shield', Space: 'dodge', KeyF: 'pilum', KeyR: 'fury', KeyE: 'use', KeyQ: 'order' };

/** Reads fingers, mouse, and keys. It works for an iPad and for a PC at the same time. */
export class Controls {
  readonly stick = { x: 0, y: 0, on: false, bx: 0, by: 0 };
  private held = new Set<string>();
  private tapped = new Set<Button>();
  private down = new Set<Button>();
  private stickId = -1; private lookId = -1; private lx = 0; private ly = 0;
  /** Until this time a large move of the mouse is a jump: the browser reports some that no hand made when it locks the mouse. */
  private jumps = 0;
  dx = 0; dy = 0;
  /** Seconds since the player turned the camera. */
  idle = 9;
  touch = matchMedia('(pointer: coarse)').matches;
  sens = 1;
  active = false;
  order: Order = 'follow';
  onPause: () => void = () => undefined;

  constructor(private pad: HTMLElement) {
    pad.addEventListener('pointerdown', (e) => this.start(e));
    pad.addEventListener('pointermove', (e) => this.move(e));
    for (const n of ['pointerup', 'pointercancel'] as const) pad.addEventListener(n, (e) => this.end(e));
    pad.addEventListener('contextmenu', (e) => e.preventDefault());
    addEventListener('keydown', (e) => this.key(e, true));
    addEventListener('keyup', (e) => this.key(e, false));
    addEventListener('blur', () => this.clear());
    document.addEventListener('mousemove', (e) => { if (document.pointerLockElement === pad && !this.jump(e, e.movementX, e.movementY)) this.turn(e.movementX, e.movementY, 0.0026); });
    // The mouse has its own events: a pointer event comes only for the first button that goes down.
    pad.addEventListener('mousedown', (e) => { e.preventDefault(); if (this.active) this.mouse(e.button, true); });
    document.addEventListener('mouseup', (e) => this.mouse(e.button, false));
    document.addEventListener('pointerlockerror', () => { this.jumps = 0; });
    let had = false;
    document.addEventListener('pointerlockchange', (e) => { const on = document.pointerLockElement === pad; this.jumps = on ? e.timeStamp + 1000 : 0; if (had && !on && this.active) this.onPause(); had = on; });
  }
  private setTouch(t: boolean): void { this.touch = t; }
  private mouse(b: number, on: boolean): void { const k: Button | null = b === 0 ? 'attack' : b === 2 ? 'shield' : b === 1 ? 'pilum' : null; if (k) { if (on) this.press(k); else this.release(k); } }
  private jump(e: Event, x: number, y: number): boolean { return e.timeStamp < this.jumps && Math.hypot(x, y) > 100; }
  private turn(x: number, y: number, k: number): void { this.dx += x * k * this.sens; this.dy += y * k * this.sens; this.idle = 0; }

  private start(e: PointerEvent): void {
    if (!this.active) return;
    if (e.pointerType === 'mouse') {
      this.setTouch(false);
      if (document.pointerLockElement !== this.pad) { this.jumps = Infinity; try { const p = this.pad.requestPointerLock() as unknown as Promise<void> | undefined; p?.catch?.(() => { this.jumps = 0; }); } catch { /* The browser does not permit it. Then a drag turns the camera. */ this.jumps = 0; } this.lookId = e.pointerId; this.lx = e.clientX; this.ly = e.clientY; }
      return;
    }
    e.preventDefault();
    this.setTouch(true);
    this.pad.setPointerCapture?.(e.pointerId);
    if (e.clientX < innerWidth * 0.42 && this.stickId < 0) { this.stickId = e.pointerId; Object.assign(this.stick, { on: true, bx: e.clientX, by: e.clientY, x: 0, y: 0 }); }
    else if (this.lookId < 0) { this.lookId = e.pointerId; this.lx = e.clientX; this.ly = e.clientY; }
  }
  private move(e: PointerEvent): void {
    if (e.pointerId === this.stickId) {
      const R = 58, x = e.clientX - this.stick.bx, y = e.clientY - this.stick.by, l = Math.hypot(x, y);
      if (l > R * 1.35) { this.stick.bx += (x / l) * (l - R * 1.35); this.stick.by += (y / l) * (l - R * 1.35); }
      const k = l > 6 ? Math.min(1, l / R) / l : 0; this.stick.x = x * k; this.stick.y = -y * k;
    } else if (e.pointerId === this.lookId && document.pointerLockElement !== this.pad) {
      const x = e.clientX - this.lx, y = e.clientY - this.ly, mouse = e.pointerType === 'mouse';
      if (!mouse || !this.jump(e, x, y)) this.turn(x, y, mouse ? 0.004 : 0.0058);
      this.lx = e.clientX; this.ly = e.clientY;
    }
  }
  private end(e: PointerEvent): void {
    if (e.pointerId === this.stickId) { this.stickId = -1; Object.assign(this.stick, { on: false, x: 0, y: 0 }); }
    if (e.pointerId === this.lookId) this.lookId = -1;
  }
  /** A button on the screen. A finger that slides away from it turns the camera. */
  bind(el: HTMLElement, b: Button): void {
    let id = -1, x = 0, y = 0;
    el.addEventListener('pointerdown', (e) => { if (!this.active) return; e.preventDefault(); e.stopPropagation(); this.setTouch(e.pointerType !== 'mouse'); id = e.pointerId; x = e.clientX; y = e.clientY; el.setPointerCapture?.(id); this.press(b); el.classList.add('on'); });
    el.addEventListener('pointermove', (e) => { if (e.pointerId !== id) return; this.turn(e.clientX - x, e.clientY - y, 0.0058); x = e.clientX; y = e.clientY; });
    for (const n of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) el.addEventListener(n, (e) => { if (e.pointerId !== id) return; id = -1; this.release(b); el.classList.remove('on'); });
    el.addEventListener('contextmenu', (e) => e.preventDefault());
  }
  private press(b: Button): void { this.tapped.add(b); this.down.add(b); }
  private release(b: Button): void { this.down.delete(b); }
  private key(e: KeyboardEvent, on: boolean): void {
    if (e.target instanceof HTMLInputElement) return;
    if (on && (e.code === 'Escape' || e.code === 'KeyP') && !e.repeat) { if (this.active && document.pointerLockElement !== this.pad) this.onPause(); return; }
    if (!this.active) { if (!on) { this.held.delete(e.code); const b = KEYS[e.code]; if (b) this.release(b); } return; }
    if (e.code === 'Space' || e.code.startsWith('Arrow') || e.code === 'Tab') e.preventDefault();
    if (on && !e.repeat) { this.setTouch(false); const b = KEYS[e.code]; if (b) this.press(b); if (e.code === 'Digit1') this.want = 'follow'; if (e.code === 'Digit2') this.want = 'charge'; if (e.code === 'Digit3') this.want = 'wall'; }
    if (on) this.held.add(e.code); else { this.held.delete(e.code); const b = KEYS[e.code]; if (b) this.release(b); }
  }
  private want: Order | null = null;
  clear(): void { this.held.clear(); this.down.clear(); this.tapped.clear(); this.stickId = this.lookId = -1; Object.assign(this.stick, { on: false, x: 0, y: 0 }); this.dx = this.dy = 0; }

  read(dt: number, yaw: number, pitch: number): Input {
    const i = noInput(), k = (...c: string[]) => c.some((q) => this.held.has(q));
    this.idle += dt;
    if (k('ArrowLeft')) { this.dx -= 2.4 * dt; this.idle = 0; } if (k('ArrowRight')) { this.dx += 2.4 * dt; this.idle = 0; }
    if (k('ArrowUp')) this.dy -= 1.2 * dt; if (k('ArrowDown')) this.dy += 1.2 * dt;
    i.mx = clamp(this.stick.x + (k('KeyD') ? 1 : 0) - (k('KeyA') ? 1 : 0), -1, 1); i.my = clamp(this.stick.y + (k('KeyW') ? 1 : 0) - (k('KeyS') ? 1 : 0), -1, 1);
    i.camYaw = yaw; i.camPitch = pitch;
    // Hold the attack button to go on with the blows.
    i.attack = this.tapped.has('attack') || this.down.has('attack');
    i.shield = this.down.has('shield'); i.dodge = this.tapped.has('dodge'); i.pilum = this.tapped.has('pilum'); i.fury = this.tapped.has('fury'); i.use = this.tapped.has('use');
    if (this.want) { i.order = this.want; this.want = null; } else if (this.tapped.has('order')) i.order = this.order === 'follow' ? 'charge' : this.order === 'charge' ? 'wall' : 'follow';
    this.tapped.clear();
    return i;
  }
}
