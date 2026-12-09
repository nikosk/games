let ctx: AudioContext | undefined;

function tone(freq: number, delay: number, length: number, volume = .14, type: OscillatorType = 'sine', slide = 1) {
  ctx ??= new AudioContext();
  if (ctx.state === 'suspended') void ctx.resume();
  const t = ctx.currentTime + delay, osc = ctx.createOscillator(), gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  osc.frequency.exponentialRampToValueAtTime(freq * slide, t + length);
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(volume, t + .012);
  gain.gain.exponentialRampToValueAtTime(.001, t + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + length);
}
export const found = (n: number) => [0, 4, 7, 12].forEach((step, i) => tone(440 * 2 ** ((step + n * 2) / 12), i * .09, .5, .13, 'triangle'));
export const miss = () => tone(260, 0, .16, .06, 'sine', .7);
export const squeak = () => { tone(620, 0, .14, .08, 'sine', 1.5); tone(780, .13, .14, .07, 'sine', 1.3); };
export const hint = () => { tone(880, 0, .5, .05); tone(1320, .12, .6, .05); };
export const party = () => [0, 4, 7, 12, 7, 12, 16].forEach((step, i) => tone(392 * 2 ** (step / 12), .5 + i * .13, .6, .14, 'triangle'));
