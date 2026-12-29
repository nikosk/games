export class GameSound {
  private context: AudioContext | undefined;
  private muted: boolean;

  constructor(muted = false) {
    this.muted = muted;
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    if (muted) void this.context?.suspend();
    else if (this.context?.state === 'suspended') void this.context.resume();
  }

  unlock(): void {
    this.audio();
  }

  private audio(): AudioContext | undefined {
    if (this.muted) return undefined;
    try {
      this.context ??= new AudioContext();
      if (this.context.state === 'suspended') void this.context.resume();
      return this.context;
    } catch {
      return undefined;
    }
  }

  private tone(frequency: number, delay: number, length: number, volume = 0.1, type: OscillatorType = 'sine'): void {
    const context = this.audio();
    if (!context) return;
    const start = context.currentTime + delay;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, start + length);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + length + 0.03);
  }

  tap(): void {
    this.tone(540, 0, 0.08, 0.07, 'triangle');
  }

  swap(): void {
    this.tone(390, 0, 0.1, 0.07, 'sine');
    this.tone(520, 0.07, 0.12, 0.08, 'sine');
  }

  invalid(): void {
    this.tone(230, 0, 0.13, 0.06, 'triangle');
    this.tone(190, 0.08, 0.16, 0.05, 'triangle');
  }

  match(step: number): void {
    const notes = [523.25, 587.33, 659.25, 783.99, 880];
    const note = notes[step % notes.length]!;
    this.tone(note, 0, 0.22, 0.1, 'triangle');
    this.tone(note * 1.5, 0.06, 0.24, 0.07, 'sine');
  }

  hint(): void {
    this.tone(740, 0, 0.16, 0.06, 'sine');
    this.tone(880, 0.1, 0.2, 0.06, 'sine');
  }

  win(): void {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((note, index) => {
      this.tone(note, index * 0.09, 0.38, 0.11, 'triangle');
    });
  }

  dispose(): void {
    if (this.context) void this.context.close();
    this.context = undefined;
  }
}
