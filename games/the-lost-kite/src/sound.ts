export class StorySound {
  muted = false;
  private audio?: AudioContext;
  private output?: GainNode;
  private air?: AudioBuffer;
  private room?: GainNode;
  private roomFilter?: BiquadFilterNode;

  unlock(): void {
    if (this.muted || !('AudioContext' in window)) return;
    if (!this.audio) {
      this.audio = new AudioContext();
      this.output = this.audio.createGain();
      this.output.gain.value = .7;
      this.output.connect(this.audio.destination);
      this.createAir();
      const breeze = this.audio.createBufferSource();
      this.roomFilter = this.audio.createBiquadFilter();
      this.roomFilter.type = 'lowpass';
      this.room = this.audio.createGain();
      this.room.gain.value = .017;
      breeze.buffer = this.air!;
      breeze.loop = true;
      breeze.connect(this.roomFilter).connect(this.room).connect(this.output);
      breeze.start();
    }
    if (this.audio.state === 'suspended') void this.audio.resume().catch(() => {});
  }

  ambience(scene: 'garden' | 'harbor' | 'hill'): void {
    if (!this.audio || !this.room || !this.roomFilter) return;
    const now = this.audio.currentTime;
    this.roomFilter.frequency.setTargetAtTime(scene === 'harbor' ? 510 : scene === 'hill' ? 380 : 230, now, .38);
    this.room.gain.setTargetAtTime(scene === 'harbor' ? .062 : scene === 'hill' ? .037 : .023, now, .38);
  }

  mute(value: boolean): void {
    this.muted = value;
    if (this.audio && this.output) {
      this.output.gain.setTargetAtTime(value ? 0 : .7, this.audio.currentTime, .03);
    }
  }

  phrase(key: 'opening' | 'ribbon' | 'chapter'): void {
    const phrases = { opening: [62, 69, 71, 74, 73, 69], ribbon: [69, 74, 78], chapter: [62, 69, 74, 76, 81, 78, 74] };
    phrases[key].forEach((pitch, i) => this.pluck(pitch, i * (key === 'opening' ? .29 : .16)));
  }

  chime(frequency: number, delay = 0): void {
    this.pluck(69 + 12 * Math.log2(frequency / 440), delay);
  }

  private pluck(pitch: number, delay: number): void {
    const audio = this.audio;
    if (this.muted || !audio || !this.output) return;
    const when = audio.currentTime + delay;
    const base = 440 * 2 ** ((pitch - 69) / 12);
    for (const [ratio, level, decay] of [[1, .13, .73], [2, .027, .25], [3.02, .013, .14]] as const) {
      const voice = audio.createOscillator();
      const gain = audio.createGain();
      voice.frequency.value = base * ratio;
      gain.gain.setValueAtTime(.001, when);
      gain.gain.exponentialRampToValueAtTime(level, when + .009);
      gain.gain.exponentialRampToValueAtTime(.001, when + decay);
      voice.connect(gain).connect(this.output);
      voice.start(when);
      voice.stop(when + decay + .025);
    }
  }

  gust(duration: number, blocked: boolean): void {
    const audio = this.audio;
    if (this.muted || !audio || !this.output) return;
    const voice = audio.createBufferSource();
    const filter = audio.createBiquadFilter();
    const gain = audio.createGain();
    const now = audio.currentTime;
    voice.buffer = this.air!;
    filter.type = 'bandpass';
    filter.Q.value = .65;
    filter.frequency.setValueAtTime(360, now);
    filter.frequency.exponentialRampToValueAtTime(blocked ? 570 : 1250, now + duration * .57);
    filter.frequency.exponentialRampToValueAtTime(320, now + duration);
    gain.gain.setValueAtTime(.001, now);
    gain.gain.exponentialRampToValueAtTime(blocked ? .14 : .25, now + duration * .40);
    gain.gain.exponentialRampToValueAtTime(.001, now + duration);
    voice.connect(filter).connect(gain).connect(this.output);
    voice.start(now);
    voice.stop(now + duration + .02);
  }

  private createAir(): void {
    const audio = this.audio!;
    this.air = audio.createBuffer(1, audio.sampleRate * 8, audio.sampleRate);
    const data = this.air.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const t = i / data.length * Math.PI * 2;
      data[i] = (Math.random() * 2 - 1) * (.58 + Math.sin(t * 3) * .19 + Math.sin(t * 5 + .4) * .12);
    }
  }

  close(): void { if (this.audio) void this.audio.close().catch(() => {}); }
}
