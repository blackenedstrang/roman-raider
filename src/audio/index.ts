/** All sounds are made here with the Web Audio API. There are no sound files. */
type Mood = 'camp' | 'hall' | 'battle' | 'boss' | 'win' | 'off';
const hz = (n: number): number => 440 * Math.pow(2, (n - 69) / 12);

export class Sound {
  private c: AudioContext | null = null;
  private out!: GainNode; private sfx!: GainNode; private mus!: GainNode; private echo!: ConvolverNode; private wet!: GainNode;
  private noise!: AudioBuffer;
  private last = new Map<string, number>();
  private mood: Mood = 'off'; private step = 0; private next = 0; private timer = 0;
  sound = 0.9; music = 0.55;

  /** The browser permits sound only after the first touch. */
  wake(): void {
    if (!this.c) {
      const C = window.AudioContext ?? (window as never as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!C) return;
      const c = (this.c = new C());
      const comp = c.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 5; comp.connect(c.destination);
      this.out = c.createGain(); this.out.connect(comp);
      this.sfx = c.createGain(); this.mus = c.createGain(); this.sfx.connect(this.out); this.mus.connect(this.out);
      this.noise = c.createBuffer(1, c.sampleRate, c.sampleRate);
      const d = this.noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const ir = c.createBuffer(2, c.sampleRate * 1.8, c.sampleRate);
      for (let k = 0; k < 2; k++) { const q = ir.getChannelData(k); for (let i = 0; i < q.length; i++) q[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / q.length, 3.2); }
      this.echo = c.createConvolver(); this.echo.buffer = ir; this.wet = c.createGain(); this.wet.gain.value = 0.22; this.echo.connect(this.wet); this.wet.connect(this.out);
      this.volumes();
      this.timer = window.setInterval(() => this.play(), 60);
    }
    if (this.c.state !== 'running') void this.c.resume().catch(() => undefined);
  }
  volumes(): void { if (this.c) { this.sfx.gain.value = this.sound * 0.8; this.mus.gain.value = this.music * 0.55; } }
  pause(on: boolean): void { if (this.c) void (on ? this.c.suspend() : this.c.resume()).catch(() => undefined); }
  stop(): void { clearInterval(this.timer); void this.c?.close(); this.c = null; }

  private tone(f: number, t: number, len: number, v: number, type: OscillatorType = 'sine', to = f, dest: AudioNode = this.sfx, attack = 0.004, wet = false): void {
    const c = this.c!, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (to !== f) o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + len);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g); g.connect(dest); if (wet) g.connect(this.echo); o.start(t); o.stop(t + len + 0.02);
  }
  private hiss(t: number, len: number, v: number, type: BiquadFilterType, f: number, to = f, q = 1, dest: AudioNode = this.sfx, attack = 0.003): void {
    const c = this.c!, s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise; s.loop = true; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, t); b.frequency.exponentialRampToValueAtTime(Math.max(30, to), t + len);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    s.connect(b); b.connect(g); g.connect(dest); s.start(t, Math.random() * 0.8); s.stop(t + len + 0.02);
  }
  /** A horn or trumpet. */
  private brass(n: number, t: number, len: number, v: number, dest: AudioNode, wet = true): void {
    const c = this.c!, g = c.createGain(), f = c.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 1.2;
    f.frequency.setValueAtTime(hz(n) * 1.5, t); f.frequency.linearRampToValueAtTime(hz(n) * 5.5, t + 0.07); f.frequency.linearRampToValueAtTime(hz(n) * 3, t + len);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.05); g.gain.setValueAtTime(v * 0.8, t + len * 0.7); g.gain.linearRampToValueAtTime(0.0001, t + len);
    for (const d of [-6, 5]) { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(hz(n), t); o.detune.value = d; o.connect(f); o.start(t); o.stop(t + len + 0.03); }
    f.connect(g); g.connect(dest); if (wet) g.connect(this.echo);
  }
  private clang(t: number, v: number, f: number, len: number): void { for (const [m, k] of [[1, 1], [1.48, 0.7], [2.33, 0.55], [3.07, 0.35], [4.6, 0.22]] as const) this.tone(f * m * (0.98 + Math.random() * 0.04), t, len * (1.1 - m * 0.13), v * k * 0.3, 'triangle', f * m, this.sfx, 0.001, true); this.hiss(t, 0.05, v * 0.5, 'highpass', 4500); }
  private drum(t: number, v: number, f: number, dest: AudioNode): void { this.tone(f, t, 0.3, v, 'sine', f * 0.45, dest, 0.002); this.hiss(t, 0.07, v * 0.35, 'lowpass', 900, 200, 1, dest); }

  /** Plays one effect. `far` is 0 near the hero and 1 far away. */
  fx(k: string, far = 0, n = 0): void {
    const c = this.c; if (!c || c.state !== 'running' || this.sound <= 0) return;
    const t = c.currentTime + 0.001, gap = { swing: 0.05, hit: 0.045, kill: 0.07, shoot: 0.05, block: 0.05, coin: 0.035, gatehit: 0.09, slam: 0.07, hoof: 0.05 }[k] ?? 0.03;
    if (t - (this.last.get(k) ?? -9) < gap) return;
    this.last.set(k, t);
    const v = Math.max(0, 1 - far) ** 1.5, r = 0.92 + Math.random() * 0.16; if (v < 0.03) return;
    switch (k) {
      case 'swing': this.hiss(t, n === 3 ? 0.26 : 0.16, 0.3 * v, 'bandpass', 700 * r, 2600, 1.4, this.sfx, 0.04); break;
      case 'hit': this.hiss(t, 0.09, 0.55 * v, 'lowpass', 2400, 300); this.tone(170 * r, t, 0.12, 0.5 * v, 'triangle', 70); if (Math.random() < 0.4) this.clang(t, 0.16 * v, 900 * r, 0.18); break;
      case 'heavy': this.hiss(t, 0.2, 0.8 * v, 'lowpass', 1800, 120); this.tone(120, t, 0.28, 0.9 * v, 'sine', 38); this.clang(t, 0.3 * v, 620, 0.35); break;
      case 'block': this.clang(t, 0.55 * v, 700 * r, 0.3); this.tone(150, t, 0.1, 0.4 * v, 'triangle', 80); break;
      case 'parry': this.clang(t, 0.95, 1250, 0.9); this.tone(1900, t, 0.5, 0.16, 'sine', 2600, this.sfx, 0.002, true); break;
      case 'guardbreak': this.hiss(t, 0.3, 0.6 * v, 'bandpass', 1200, 200, 0.8); this.clang(t, 0.4 * v, 380, 0.4); break;
      case 'hurt': this.tone(210 * r, t, 0.2, 0.5, 'sawtooth', 90); this.hiss(t, 0.12, 0.5, 'lowpass', 900, 200); break;
      case 'kill': this.tone(260 * r, t, 0.3, 0.24 * v, 'sawtooth', 75); this.hiss(t + 0.12, 0.16, 0.3 * v, 'lowpass', 600, 120); break;
      case 'shoot': this.tone(320 * r, t, 0.09, 0.22 * v, 'triangle', 150); this.hiss(t, 0.18, 0.18 * v, 'bandpass', 2600, 900, 2); break;
      case 'throw': this.hiss(t, 0.3, 0.4, 'bandpass', 900, 2400, 2, this.sfx, 0.05); break;
      case 'stick': this.hiss(t, 0.05, 0.4 * v, 'lowpass', 1300); this.tone(240, t, 0.07, 0.3 * v, 'triangle', 120); break;
      case 'bolt': this.tone(90, t, 0.25, 0.8 * v, 'sawtooth', 45); this.hiss(t, 0.35, 0.5 * v, 'bandpass', 500, 2200, 1); this.clang(t, 0.2 * v, 300, 0.2); break;
      case 'boom': this.tone(95, t, 0.8, 1 * v, 'sine', 26); this.hiss(t, 0.8, 0.95 * v, 'lowpass', 1600, 60); break;
      case 'slam': this.tone(85, t, 0.4, 0.9 * v, 'sine', 32); this.hiss(t, 0.3, 0.55 * v, 'lowpass', 700, 80); break;
      case 'coin': this.tone(1245 * (1 + (n % 5) * 0.06), t, 0.07, 0.17, 'square'); this.tone(1661 * (1 + (n % 5) * 0.06), t + 0.05, 0.16, 0.15, 'square'); break;
      case 'gem': [1318, 1661, 1975, 2637].forEach((f, i) => this.tone(f, t + i * 0.055, 0.25, 0.15, 'triangle', f, this.sfx, 0.003, true)); break;
      case 'bread': [523, 659, 784].forEach((f, i) => this.tone(f, t + i * 0.07, 0.22, 0.22, 'triangle')); break;
      case 'chest': [523, 659, 784, 1046, 1318].forEach((f, i) => this.tone(f, t + 0.12 + i * 0.075, 0.4, 0.2, 'triangle', f, this.sfx, 0.004, true)); this.hiss(t, 0.25, 0.3, 'bandpass', 300, 900, 4); break;
      case 'gatehit': this.tone(n > 30 ? 75 : 130, t, n > 30 ? 0.5 : 0.2, (n > 30 ? 1 : 0.4) * v, 'sine', 40); this.hiss(t, 0.14, 0.5 * v, 'lowpass', 1100, 200); break;
      case 'gatebreak': this.tone(80, t, 1.1, 1, 'sine', 25); this.hiss(t, 1, 0.9, 'lowpass', 2400, 90); for (let i = 0; i < 8; i++) this.hiss(t + 0.08 + Math.random() * 0.7, 0.06, 0.6, 'bandpass', 500 + Math.random() * 900, 300, 2); this.horn(t + 0.5); break;
      case 'hoof': this.tone(150 * r, t, 0.06, 0.26, 'triangle', 60); this.hiss(t, 0.05, 0.2, 'lowpass', 900, 200); break;
      case 'whistle': this.tone(1500, t, 0.16, 0.22, 'sine', 2300, this.sfx, 0.02, true); this.tone(2300, t + 0.18, 0.3, 0.22, 'sine', 1700, this.sfx, 0.02, true); break;
      case 'mount': case 'neigh': for (let i = 0; i < 7; i++) this.tone(760 - i * 48 + (i % 2) * 130, t + i * 0.055, 0.075, 0.13, 'sawtooth', 640 - i * 45); break;
      case 'jump': this.hiss(t, 0.25, 0.25, 'bandpass', 400, 1300, 1, this.sfx, 0.06); break;
      case 'land': this.tone(100, t, 0.16, 0.6, 'sine', 45); this.hiss(t, 0.12, 0.35, 'lowpass', 700, 150); break;
      case 'roll': this.hiss(t, 0.28, 0.24, 'bandpass', 500, 900, 0.8, this.sfx, 0.08); break;
      case 'fury': this.tone(60, t, 1.2, 0.9, 'sawtooth', 240); this.hiss(t, 1.1, 0.7, 'bandpass', 300, 3200, 0.8, this.sfx, 0.3); this.brass(57, t, 1, 0.24, this.sfx); this.brass(64, t + 0.12, 0.9, 0.2, this.sfx); break;
      case 'order': this.brass(n === 1 ? 67 : 62, t, 0.16, 0.2, this.sfx); this.brass(n === 1 ? 74 : n === 2 ? 57 : 65, t + 0.17, 0.34, 0.22, this.sfx); break;
      case 'horn': this.horn(t); break;
      case 'equip': this.clang(t, 0.5, 820, 0.4); this.tone(220, t, 0.1, 0.3, 'triangle', 110); break;
      case 'buy': for (let i = 0; i < 5; i++) this.tone(1245 + i * 140, t + i * 0.05, 0.1, 0.13, 'square'); this.tone(2490, t + 0.27, 0.35, 0.14, 'square'); break;
      case 'boon': [659, 784, 988, 1318, 1568].forEach((f, i) => this.tone(f, t + i * 0.06, 0.45, 0.16, 'triangle', f, this.sfx, 0.004, true)); this.brass(64, t, 0.6, 0.16, this.sfx); break;
      case 'record': [72, 76, 79, 84].forEach((q, i) => { this.brass(q, t + i * 0.14, i === 3 ? 1.1 : 0.16, 0.24, this.sfx); }); this.fx('cheer'); break;
      case 'zap': this.hiss(t, 0.18, 0.5 * v, 'bandpass', 5200, 1400, 3); this.tone(1800, t, 0.16, 0.2 * v, 'sawtooth', 160); break;
      case 'bossin': this.brass(45, t, 1.3, 0.34, this.sfx); this.brass(46, t + 0.02, 1.3, 0.22, this.sfx); this.brass(39, t + 0.65, 1.5, 0.36, this.sfx); this.drum(t, 1, 80, this.sfx); this.drum(t + 0.65, 1, 70, this.sfx); break;
      case 'roar': this.tone(130, t, 0.8, 0.45 * v, 'sawtooth', 58); this.tone(97, t, 0.8, 0.4 * v, 'square', 46); this.hiss(t, 0.7, 0.45 * v, 'bandpass', 700, 220, 1.5, this.sfx, 0.08); break;
      case 'cheer': for (let i = 0; i < 5; i++) this.hiss(t + i * 0.07, 1.6, 0.12, 'bandpass', 600 + i * 330, 800 + i * 300, 3, this.sfx, 0.3); break;
      case 'down': this.tone(220, t, 0.9, 0.4, 'sawtooth', 50); this.drum(t + 0.2, 0.9, 70, this.sfx); break;
      case 'click': this.tone(620, t, 0.05, 0.18, 'triangle', 880); this.hiss(t, 0.02, 0.12, 'highpass', 3000); break;
      case 'no': this.tone(170, t, 0.14, 0.24, 'square', 130); this.tone(130, t + 0.13, 0.2, 0.24, 'square', 100); break;
      case 'win': ([[67, 0, 0.22], [67, 0.22, 0.16], [67, 0.38, 0.16], [72, 0.55, 0.5], [71, 1.05, 0.2], [72, 1.25, 0.2], [74, 1.45, 0.24], [76, 1.7, 1.4]] as const).forEach(([m, at, l]) => { this.brass(m, t + at, l, 0.26, this.sfx); this.brass(m - 12, t + at, l, 0.2, this.sfx); if (l > 0.4) this.brass(m - 5, t + at, l, 0.16, this.sfx); this.drum(t + at, 0.5, 90, this.sfx); }); this.fx('cheer'); break;
      case 'lose': ([[62, 0, 0.5], [60, 0.5, 0.5], [57, 1, 0.5], [50, 1.5, 1.6]] as const).forEach(([m, at, l]) => this.brass(m, t + at, l, 0.22, this.sfx)); break;
      default: break;
    }
  }
  private horn(t: number): void { this.brass(50, t, 0.4, 0.26, this.sfx); this.brass(57, t + 0.36, 0.9, 0.3, this.sfx); this.brass(45, t + 0.36, 0.9, 0.2, this.sfx); }

  setMood(m: Mood): void { if (m === this.mood) return; this.mood = m; this.step = 0; if (this.c) this.next = this.c.currentTime + 0.12; }

  /** Plays the music a little ahead of time: drums, a deep horn, and a tune in an old scale. */
  private play(): void {
    const c = this.c; if (!c || c.state !== 'running' || this.mood === 'off' || this.mood === 'win' || this.music <= 0) return;
    const bpm = { camp: 84, hall: 66, battle: 116, boss: 132 }[this.mood as 'camp' | 'hall' | 'battle' | 'boss'], s = 60 / bpm / 4;
    if (this.next < c.currentTime) this.next = c.currentTime + 0.05;
    while (this.next < c.currentTime + 0.2) { this.beat(this.step++, this.next, s); this.next += s; }
  }
  private pluck(n: number, t: number, v: number): void { this.tone(hz(n), t, 1.1, v, 'triangle', hz(n), this.mus, 0.003, true); this.tone(hz(n) * 2, t, 0.5, v * 0.35, 'sine', hz(n) * 2, this.mus, 0.002); this.tone(hz(n) * 3.01, t, 0.2, v * 0.16, 'sine', hz(n) * 3, this.mus, 0.001); }
  private beat(i: number, t: number, s: number): void {
    const bar = Math.floor(i / 16), b = i % 16, D = this.mus;
    if (this.mood === 'hall') {
      // Slow horns for the throne room.
      const chords = [[50, 57, 62, 65], [46, 53, 62, 65], [48, 55, 60, 64], [45, 52, 61, 64]], q = chords[bar % 4]!, tune = ['F...E.D.', 'D...F.G.', 'G...E.C.', 'A.......'][bar % 4]!, notes: Record<string, number> = { C: 72, D: 74, E: 76, F: 77, G: 79, A: 73 };
      if (b === 0) { for (const n of q) this.brass(n, t, s * 15.5, 0.05, D); this.drum(t, 0.3, 62, D); }
      if (b % 2 === 0) { const n = notes[tune[b / 2]!]; if (n && bar % 8 > 1) this.pluck(n, t, 0.17); this.pluck(q[(b / 2) % 4]!, t, 0.1); }
      return;
    }
    if (this.mood === 'camp') {
      const roots = [50, 50, 48, 45, 50, 53, 48, 50], tune = ['5.4.2.0.2.4.5.7.', '9.7.5.4.5...0...', '4.2.0.2.4.7.4.2.', '0...-.2.4.5.4...', '5.7.9.C.9.7.5.4.', '9.C.E.C.9.7.9...', '7.5.4.2.4.5.4.2.', '0.......5.......'];
      const scale: Record<string, number> = { '0': 0, '2': 2, '4': 3, '5': 5, '7': 7, '9': 9, C: 12, E: 14 }, r = roots[bar % 8]!, k = tune[bar % 8]![b]!;
      if (k in scale) this.pluck(62 + scale[k]!, t, 0.21);
      if (b % 4 === 0) this.pluck(r + [0, 7, 12, 7][b / 4]!, t, 0.17);
      if (b === 0) { this.brass(r - 12, t, s * 15, 0.045, D); this.drum(t, 0.3, 75, D); } if (b === 10) this.drum(t, 0.16, 95, D);
      if (b % 4 === 2) this.hiss(t, 0.05, 0.05, 'highpass', 6500, 6500, 1, D);
      return;
    }
    const boss = this.mood === 'boss', roots = boss ? [38, 38, 39, 38, 41, 39, 38, 37] : [38, 38, 36, 38, 41, 41, 43, 36], r = roots[bar % 8]!;
    const kick = boss ? 'x..xx.x.x..xx.xx' : 'x...x.x.x...x.xx', tom = boss ? '..x..x...x.x..x.' : '..x....x..x..x..';
    if (kick[b] === 'x') this.drum(t, 0.62, 78, D); if (tom[b] === 'x') this.drum(t, 0.32, 140, D);
    if (b === 4 || b === 12) this.hiss(t, 0.16, 0.26, 'bandpass', 1700, 900, 0.7, D); if (b % 2 === 0) this.hiss(t, 0.03, 0.06, 'highpass', 7000, 7000, 1, D);
    if (b % 2 === 0) this.tone(hz(r + (b % 8 === 6 ? 12 : 0)), t, s * 1.8, 0.2, 'sawtooth', hz(r), this.low());
    if (boss ? b % 8 === 0 : b === 0) for (const q of boss ? [12, 13, 19] : [12, 19, 24]) this.brass(r + q, t, s * (boss ? 3 : 5), 0.055, D);
    const lines = boss ? ['A.A.AB..A.8.7...', 'A.A.AB..D.B.A...', 'D...B.A.8.A.B...', 'A.......7.8.7...'] : ['5...7.8.A...8.7.', '5...3.5.0.......', '5...7.8.A.C.D...', 'C.A.8.7.5.......'];
    if (bar % 8 >= (boss ? 2 : 4) || bar > 8) { const ch = lines[bar % 4]![b]!, m = '0123456789ABCDEF'.indexOf(ch); if (m >= 0) this.brass(57 + m, t, s * (b % 4 === 0 ? 3 : 1.8), 0.1, D); }
  }
  private lowF: BiquadFilterNode | null = null;
  private low(): AudioNode { if (!this.lowF) { this.lowF = this.c!.createBiquadFilter(); this.lowF.type = 'lowpass'; this.lowF.frequency.value = 420; this.lowF.connect(this.mus); } return this.lowF; }
}
