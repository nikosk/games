let ctx: AudioContext | undefined;

function audio(): AudioContext | undefined {
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return undefined;
  }
}

function tone(freq: number, start: number, length: number, type: OscillatorType = 'sine', volume = 0.18): void {
  const ac = audio();
  if (!ac) return;
  const t = ac.currentTime + start;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(volume, t + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, t + length);
  osc.connect(gain).connect(ac.destination);
  osc.start(t);
  osc.stop(t + length + 0.05);
}

const notes = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];

export const sound = {
  unlock: () => void audio(),
  found: (step: number) => tone(notes[step % notes.length]!, 0, 0.35, 'triangle'),
  miss: () => {
    tone(220, 0, 0.12, 'sine', 0.12);
    tone(185, 0.09, 0.16, 'sine', 0.1);
  },
  win: () => [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, i * 0.09, 0.4, 'triangle', 0.16)),
  tap: () => tone(660, 0, 0.08, 'sine', 0.1),
};

export type Sound = typeof sound;
