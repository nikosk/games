// Every sound is made on the spot with Web Audio, so the game needs no sound files.
let ctx: AudioContext | undefined;
export let muted = false;
export const setMuted = (m: boolean) => { muted = m; };

function audio() {
  ctx ??= new AudioContext();
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}
export const unlock = () => { audio(); };

function noise(a: AudioContext, seconds: number) {
  const buffer = a.createBuffer(1, Math.ceil(a.sampleRate * seconds), a.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const src = a.createBufferSource();
  src.buffer = buffer;
  return src;
}
function env(a: AudioContext, t: number, peak: number, attack: number, length: number) {
  const g = a.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + length);
  return g;
}
function tone(freq: number, end: number, length: number, volume = 0.12, type: OscillatorType = 'triangle', delay = 0) {
  if (muted) return;
  const a = audio(), t = a.currentTime + delay, o = a.createOscillator(), g = env(a, t, volume, 0.01, length);
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  o.frequency.exponentialRampToValueAtTime(end, t + length);
  o.connect(g).connect(a.destination);
  o.start(t);
  o.stop(t + length + 0.05);
}
function hiss(length: number, from: number, to: number, volume = 0.1, delay = 0, q = 1) {
  if (muted) return;
  const a = audio(), t = a.currentTime + delay, n = noise(a, length + 0.1), f = a.createBiquadFilter(), g = env(a, t, volume, 0.03, length);
  f.type = 'bandpass';
  f.Q.value = q;
  f.frequency.setValueAtTime(from, t);
  f.frequency.exponentialRampToValueAtTime(to, t + length);
  n.connect(f).connect(g).connect(a.destination);
  n.start(t);
  n.stop(t + length + 0.1);
}

/** A long, wobbly, slightly sad fart. No two are quite the same. */
export function fart(delay = 0) {
  if (muted) return;
  const a = audio(), t = a.currentTime + delay, length = 0.8 + Math.random() * 0.5;
  const o = a.createOscillator(), wobble = a.createOscillator(), depth = a.createGain(), lp = a.createBiquadFilter(), g = a.createGain();
  o.type = 'sawtooth';
  const base = 75 + Math.random() * 35;
  o.frequency.setValueAtTime(base * 1.3, t);
  o.frequency.exponentialRampToValueAtTime(base, t + 0.2);
  o.frequency.exponentialRampToValueAtTime(base * 0.62, t + length);
  wobble.frequency.setValueAtTime(14 + Math.random() * 10, t);
  wobble.frequency.linearRampToValueAtTime(7, t + length);
  depth.gain.value = base * 0.35;
  wobble.connect(depth).connect(o.frequency);
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(900, t);
  lp.frequency.exponentialRampToValueAtTime(260, t + length);
  lp.Q.value = 4;
  // Flutter: the volume stutters a few times on the way out.
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.32, t + 0.04);
  for (let i = 1; i < 7; i++) g.gain.setValueAtTime(i % 2 ? 0.18 : 0.3, t + (length * i) / 8);
  g.gain.exponentialRampToValueAtTime(0.0001, t + length);
  o.connect(lp).connect(g).connect(a.destination);
  for (const node of [o, wobble]) { node.start(t); node.stop(t + length + 0.05); }
  hiss(length * 0.9, 300, 140, 0.05, delay, 2);
}
export const rumble = (length = 1.4, delay = 0) => { hiss(length, 120, 60, 0.35, delay, 0.7); tone(48, 38, length, 0.12, 'sawtooth', delay); };
export const whoosh = (delay = 0) => hiss(1.6, 300, 2400, 0.22, delay, 0.8);
export const sputter = () => { for (let i = 0; i < 4; i++) hiss(0.09, 500, 300, 0.25 - i * 0.04, i * 0.16, 1.5); tone(110, 70, 0.12, 0.1, 'square', 0.66); };
export const slide = (delay = 0) => tone(1300, 180, 1.1, 0.09, 'sine', delay);
export const boing = (delay = 0) => { tone(140, 620, 0.12, 0.14, 'triangle', delay); tone(620, 160, 0.4, 0.1, 'triangle', delay + 0.11); };
export const clunk = (delay = 0) => { tone(110, 55, 0.25, 0.22, 'square', delay); hiss(0.18, 900, 300, 0.2, delay); };
export const sizzle = (length = 1.6) => hiss(length, 3000, 5000, 0.16, 0, 3);
export const pop = (delay = 0) => { tone(500, 1400, 0.06, 0.15, 'square', delay); hiss(0.08, 2000, 1200, 0.15, delay); };
export const clack = () => { tone(240, 150, 0.06, 0.1, 'square'); hiss(0.05, 1800, 900, 0.12); };
export const plop = (n = 0) => tone(420 + n * 30, 760 + n * 40, 0.12, 0.12, 'sine');
export const unplop = () => tone(620, 260, 0.14, 0.12, 'sine');
export const tap = () => tone(700, 700, 0.05, 0.06, 'triangle');
export const fanfare = (delay = 0) => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, f, i === 5 ? 0.7 : 0.22, 0.12, 'triangle', delay + i * 0.13));
export const ding = () => { tone(1320, 1320, 0.4, 0.07, 'sine'); tone(1760, 1760, 0.5, 0.05, 'sine', 0.08); };
