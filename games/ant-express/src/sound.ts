// Small synthesized sounds: a putt-putt engine and cheerful effects.
let ctx: AudioContext | undefined;
let master: GainNode | undefined;
let engine: { osc: OscillatorNode; lfo: OscillatorNode; gain: GainNode; filter: BiquadFilterNode } | undefined;
let muted = (() => { try { return localStorage.getItem('ant-express-muted') === '1'; } catch { return false; } })();

function audio(): AudioContext | undefined {
  try {
    if (!ctx) {
      ctx = new AudioContext();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : 1;
      master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return undefined;
  }
}

export const isMuted = () => muted;
export function setMuted(value: boolean): void {
  muted = value;
  try { localStorage.setItem('ant-express-muted', value ? '1' : '0'); } catch { /* private mode */ }
  if (master && ctx) master.gain.setTargetAtTime(value ? 0 : 1, ctx.currentTime, 0.05);
}
export function unlock(): void { audio(); }

function tone(freq: number, at: number, length: number, type: OscillatorType = 'sine', volume = 0.15, slideTo?: number): void {
  const ac = audio();
  if (!ac || !master) return;
  const t = ac.currentTime + at;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + length);
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(volume, t + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.001, t + length);
  osc.connect(gain).connect(master);
  osc.start(t);
  osc.stop(t + length + 0.05);
}

function noise(at: number, length: number, freq: number, volume: number): void {
  const ac = audio();
  if (!ac || !master) return;
  const buf = ac.createBuffer(1, Math.floor(ac.sampleRate * length), ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  const src = ac.createBufferSource();
  src.buffer = buf;
  const filter = ac.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = freq;
  const gain = ac.createGain();
  gain.gain.value = volume;
  src.connect(filter).connect(gain).connect(master);
  src.start(ac.currentTime + at);
}

const SCALE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.5];
export function pickup(combo: number): void {
  const f = SCALE[Math.min(combo, SCALE.length - 1)] as number;
  tone(f, 0, 0.12, 'triangle', 0.13);
  tone(f * 1.5, 0.05, 0.1, 'sine', 0.06);
}
export function bump(): void {
  tone(260, 0, 0.35, 'sine', 0.22, 90);
  tone(180, 0.04, 0.25, 'triangle', 0.1, 120);
  noise(0, 0.12, 400, 0.25);
}
export function splash(): void {
  noise(0, 0.35, 1800, 0.35);
  tone(900, 0, 0.15, 'sine', 0.05, 400);
}
export function friend(): void {
  [659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.08, 0.18, 'triangle', 0.14));
}
export function whoosh(): void {
  const ac = audio();
  if (!ac || !master) return;
  const t = ac.currentTime;
  const len = 0.9;
  const buf = ac.createBuffer(1, Math.floor(ac.sampleRate * len), ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const src = ac.createBufferSource();
  src.buffer = buf;
  const filter = ac.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.value = 2;
  filter.frequency.setValueAtTime(300, t);
  filter.frequency.exponentialRampToValueAtTime(3000, t + 0.35);
  filter.frequency.exponentialRampToValueAtTime(600, t + len);
  const gain = ac.createGain();
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(0.4, t + 0.12);
  gain.gain.exponentialRampToValueAtTime(0.001, t + len);
  src.connect(filter).connect(gain).connect(master);
  src.start(t);
  [783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, i * 0.06, 0.15, 'triangle', 0.08));
}

export function choose(): void {
  tone(1318.5, 0, 0.6, 'sine', 0.12);
  tone(1975.5, 0.02, 0.5, 'sine', 0.05);
}
export function honk(): void {
  tone(440, 0, 0.14, 'square', 0.07);
  tone(440, 0.18, 0.22, 'square', 0.07);
}
export function fanfare(): void {
  [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.13, i === 5 ? 0.6 : 0.16, 'triangle', 0.15));
}
export function plop(i: number): void {
  tone(400 + (i % 6) * 60, 0, 0.09, 'sine', 0.1, 220);
}

/** Engine hum follows speed; 0 stops it. */
export function engineSpeed(speed: number): void {
  const ac = audio();
  if (!ac || !master) return;
  if (!engine) {
    const osc = ac.createOscillator();
    osc.type = 'sawtooth';
    const filter = ac.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 300;
    const gain = ac.createGain();
    gain.gain.value = 0;
    const lfo = ac.createOscillator();
    const lfoGain = ac.createGain();
    lfoGain.gain.value = 0.025;
    lfo.connect(lfoGain).connect(gain.gain);
    osc.connect(filter).connect(gain).connect(master);
    osc.start();
    lfo.start();
    engine = { osc, lfo, gain, filter };
  }
  const t = ac.currentTime;
  engine.osc.frequency.setTargetAtTime(55 + speed * 3.2, t, 0.1);
  engine.lfo.frequency.setTargetAtTime(6 + speed * 0.7, t, 0.1);
  engine.gain.gain.setTargetAtTime(speed > 0.3 ? 0.035 : 0, t, 0.15);
}
