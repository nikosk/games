import Phaser from 'phaser';
import skyUrl from '../assets/sky.webp';
import birdUrl from '../assets/bird.webp';

const WIDTH = 960;
const HEIGHT = 600;
const CLOUD_Y = [510, 414, 318, 222, 126];
const LEVELS = [
  { x: [480, 425, 510, 440, 490], drift: [0, 0, 0, 0, 0] },
  { x: [480, 555, 470, 565, 480], drift: [0, 0, 0, 0, 0] },
  { x: [480, 385, 490, 600, 505], drift: [0, 0, 0, 0, 0] },
  { x: [480, 565, 465, 550, 460], drift: [0, 24, 0, 28, 0] },
  { x: [480, 390, 510, 390, 505], drift: [0, 30, 20, 32, 0] },
  { x: [480, 570, 455, 575, 445], drift: [0, 30, 35, 30, 20] },
  { x: [480, 365, 480, 600, 485], drift: [0, 25, 40, 25, 35] },
  { x: [480, 550, 440, 550, 435], drift: [0, 45, 40, 45, 40] },
  { x: [480, 365, 510, 610, 500], drift: [0, 45, 45, 42, 45] },
  { x: [480, 570, 400, 545, 440], drift: [0, 55, 50, 50, 45] },
  { x: [480, 360, 525, 385, 520], drift: [0, 55, 55, 50, 50] },
  { x: [480, 600, 430, 595, 480], drift: [0, 60, 60, 55, 55] },
] as const;
const SAVE_KEY = 'cloud-hopper-unlocked';

function savedLevel(): number {
  try { return Math.min(LEVELS.length, Math.max(1, Number(localStorage.getItem(SAVE_KEY)) || 1)); }
  catch { return 1; }
}
function saveLevel(level: number): void {
  try { localStorage.setItem(SAVE_KEY, String(Math.max(savedLevel(), level))); }
  catch { /* Private browsing may disable storage. */ }
}

class CloudHopper extends Phaser.Scene {
  private level = 0;
  private current = 0;
  private mode: 'menu' | 'playing' | 'complete' = 'menu';
  private cloudArt!: Phaser.GameObjects.Graphics;
  private bird!: Phaser.GameObjects.Image;
  private star!: Phaser.GameObjects.Star;
  private levelLabel!: Phaser.GameObjects.Text;
  private prompt!: Phaser.GameObjects.Text;
  private zones: Phaser.GameObjects.Zone[] = [];
  private overlay: Phaser.GameObjects.GameObject[] = [];
  private hopping = false;
  private startedAt = 0;
  private audio?: AudioContext;

  constructor() { super('CloudHopper'); }

  preload(): void {
    this.load.image('sky', skyUrl);
    this.load.image('bird', birdUrl);
  }

  create(): void {
    this.add.image(WIDTH / 2, HEIGHT / 2, 'sky').setDisplaySize(WIDTH, HEIGHT);
    this.add.rectangle(WIDTH / 2, HEIGHT / 2, WIDTH, HEIGHT, 0xffffff, 0.08);
    this.cloudArt = this.add.graphics();
    this.star = this.add.star(480, 62, 5, 20, 39, 0xffd35d).setStrokeStyle(4, 0xfff7c8).setVisible(false);
    this.tweens.add({ targets: this.star, scale: 1.12, angle: 12, yoyo: true, repeat: -1, duration: 700, ease: 'Sine.easeInOut' });
    this.bird = this.add.image(480, 470, 'bird').setDisplaySize(78, 78).setVisible(false);
    this.levelLabel = this.add.text(24, 20, '', { fontFamily: 'system-ui', fontSize: '24px', fontStyle: 'bold', color: '#213c64', backgroundColor: '#fff9e4cc', padding: { x: 15, y: 8 } }).setDepth(3).setVisible(false);
    this.prompt = this.add.text(WIDTH / 2, 560, 'Tap the glowing cloud!', { fontFamily: 'system-ui', fontSize: '23px', fontStyle: 'bold', color: '#24405f', backgroundColor: '#fff9e4dd', padding: { x: 18, y: 9 } }).setOrigin(0.5).setDepth(3).setVisible(false);
    this.input.keyboard?.on('keydown-SPACE', this.tryNext, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => { void this.audio?.close(); });
    this.showMenu();
  }

  private tone(frequency: number, duration = 0.12, type: OscillatorType = 'sine'): void {
    try {
      this.audio ??= new AudioContext();
      if (this.audio.state === 'suspended') void this.audio.resume();
      const oscillator = this.audio.createOscillator();
      const gain = this.audio.createGain();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, this.audio.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(frequency * 1.25, this.audio.currentTime + duration);
      gain.gain.setValueAtTime(0.08, this.audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audio.currentTime + duration);
      oscillator.connect(gain).connect(this.audio.destination);
      oscillator.start();
      oscillator.stop(this.audio.currentTime + duration);
    } catch { /* Audio is optional. */ }
  }

  private clearOverlay(): void {
    this.overlay.forEach((item) => item.destroy());
    this.overlay = [];
  }

  private panel(title: string, subtitle: string): void {
    this.clearOverlay();
    this.overlay.push(this.add.rectangle(WIDTH / 2, HEIGHT / 2, 680, 470, 0xfff9e9, 0.95).setStrokeStyle(5, 0xffffff).setDepth(5));
    this.overlay.push(this.add.text(WIDTH / 2, 135, title, { fontFamily: 'system-ui', fontSize: '54px', fontStyle: 'bold', color: '#24456c', align: 'center' }).setOrigin(0.5).setDepth(6));
    this.overlay.push(this.add.text(WIDTH / 2, 197, subtitle, { fontFamily: 'system-ui', fontSize: '23px', color: '#526d80', align: 'center' }).setOrigin(0.5).setDepth(6));
  }

  private button(x: number, y: number, width: number, label: string, action: () => void, color = 0x3976a4): void {
    const background = this.add.rectangle(x, y, width, 62, color).setStrokeStyle(3, 0xffffff).setDepth(6).setInteractive({ useHandCursor: true });
    const text = this.add.text(x, y, label, { fontFamily: 'system-ui', fontSize: '24px', fontStyle: 'bold', color: '#ffffff' }).setOrigin(0.5).setDepth(7);
    background.on('pointerdown', () => { this.tone(540); action(); });
    this.overlay.push(background, text);
  }

  private showMenu(): void {
    this.mode = 'menu';
    this.cloudArt.clear();
    this.zones.forEach((zone) => zone.destroy());
    this.zones = [];
    this.bird.setVisible(true).setPosition(745, 320).setDisplaySize(130, 130).setDepth(6);
    this.star.setVisible(true).setPosition(220, 320).setDepth(6);
    this.levelLabel.setVisible(false);
    this.prompt.setVisible(false);
    this.panel('Cloud Hopper', 'Bounce through the sky and collect the stars!');
    this.button(480, 282, 220, '▶  Play', () => this.startLevel(Math.min(savedLevel() - 1, LEVELS.length - 1)), 0xe28058);
    this.overlay.push(this.add.text(480, 348, 'Choose a sky', { fontFamily: 'system-ui', fontSize: '21px', fontStyle: 'bold', color: '#506a7d' }).setOrigin(0.5).setDepth(6));
    for (let i = 0; i < LEVELS.length; i++) {
      const x = 255 + (i % 6) * 90;
      const y = 400 + Math.floor(i / 6) * 64;
      const unlocked = i < savedLevel();
      this.button(x, y, 69, unlocked ? String(i + 1) : '🔒', () => { if (unlocked) this.startLevel(i); }, unlocked ? 0x6a9b83 : 0xa4afb3);
    }
  }

  private cloudX(index: number): number {
    const data = LEVELS[this.level]!;
    const amplitude = data.drift[index] ?? 0;
    return (data.x[index] ?? 480) + Math.sin((this.time.now - this.startedAt) * (0.0012 + this.level * 0.00004) + index * 1.8) * amplitude;
  }

  private startLevel(level: number): void {
    this.clearOverlay();
    this.level = level;
    this.current = 0;
    this.hopping = false;
    this.mode = 'playing';
    this.startedAt = this.time.now;
    this.bird.setVisible(true).setDisplaySize(78, 78).setPosition(this.cloudX(0), CLOUD_Y[0]! - 52);
    this.star.setVisible(true).setPosition(this.cloudX(4), 63);
    this.levelLabel.setText('Sky ' + (level + 1) + ' / ' + LEVELS.length).setVisible(true);
    this.prompt.setVisible(true);
    this.zones.forEach((zone) => zone.destroy());
    this.zones = CLOUD_Y.map((y, index) => this.add.zone(this.cloudX(index), y, 170, 85).setInteractive({ useHandCursor: true }).on('pointerdown', () => this.tapCloud(index)));
  }

  private tryNext(): void { if (this.mode === 'playing') this.tapCloud(this.current + 1); }

  private tapCloud(index: number): void {
    if (this.mode !== 'playing' || this.hopping || index !== this.current + 1) return;
    const from = this.cloudX(this.current);
    const to = this.cloudX(index);
    if (Math.abs(to - from) > 183) {
      this.tone(220, 0.16, 'triangle');
      this.tweens.add({ targets: this.bird, angle: 12, yoyo: true, duration: 100 });
      return;
    }
    this.hopping = true;
    this.tone(420 + index * 85, 0.18);
    const startX = this.bird.x;
    const startY = this.bird.y;
    const targetY = CLOUD_Y[index]! - 52;
    this.tweens.addCounter({ from: 0, to: 1, duration: 600, ease: 'Sine.easeInOut', onUpdate: (tween) => {
      const t = tween.getValue() ?? 0;
      this.bird.x = Phaser.Math.Linear(startX, this.cloudX(index), t);
      this.bird.y = Phaser.Math.Linear(startY, targetY, t) - Math.sin(Math.PI * t) * 74;
      this.bird.angle = Math.sin(Math.PI * t) * (to > from ? 12 : -12);
    }, onComplete: () => {
      this.current = index;
      this.hopping = false;
      this.bird.angle = 0;
      this.bird.setPosition(this.cloudX(index), targetY);
      this.tone(660 + index * 70, 0.22);
      this.tweens.add({ targets: this.bird, scaleX: this.bird.scaleX * 0.92, scaleY: this.bird.scaleY * 1.08, yoyo: true, duration: 110 });
      if (index === 4) this.time.delayedCall(500, () => this.completeLevel());
    } });
  }

  private completeLevel(): void {
    if (this.mode !== 'playing') return;
    this.mode = 'complete';
    saveLevel(Math.min(LEVELS.length, this.level + 2));
    this.prompt.setVisible(false);
    this.levelLabel.setVisible(false);
    for (let i = 0; i < 18; i++) {
      const sparkle = this.add.star(this.star.x, this.star.y, 5, 4, 10, i % 2 ? 0xffdf72 : 0xffffff).setDepth(4);
      const angle = (Math.PI * 2 * i) / 18;
      this.tweens.add({ targets: sparkle, x: this.star.x + Math.cos(angle) * (90 + i * 5), y: this.star.y + Math.sin(angle) * (65 + i * 3), alpha: 0, duration: 900, onComplete: () => sparkle.destroy() });
    }
    this.tone(800, 0.3);
    this.time.delayedCall(130, () => this.tone(1040, 0.3));
    this.time.delayedCall(260, () => this.tone(1300, 0.35));
    this.panel(this.level === LEVELS.length - 1 ? 'Sky full of stars!' : 'You found the star!', this.level === LEVELS.length - 1 ? 'All twelve skies are shining.' : 'A new sky is waiting for you.');
    this.star.setPosition(225, 315).setDepth(6);
    this.bird.setPosition(740, 315).setDisplaySize(130, 130).setDepth(6);
    this.button(480, 330, 250, this.level === LEVELS.length - 1 ? '↻  Play again' : '▶  Next sky', () => this.startLevel((this.level + 1) % LEVELS.length), 0xe28058);
    this.button(480, 412, 250, 'Choose a sky', () => this.showMenu());
  }

  update(): void {
    if (this.mode !== 'playing') return;
    this.cloudArt.clear();
    for (let i = 0; i < CLOUD_Y.length; i++) {
      const x = this.cloudX(i);
      const y = CLOUD_Y[i]!;
      this.zones[i]?.setPosition(x, y);
      const next = i === this.current + 1;
      const glow = next && !this.hopping;
      this.cloudArt.fillStyle(0x6885a8, 0.2).fillEllipse(x + 5, y + 22, 150, 35);
      if (glow) this.cloudArt.fillStyle(0xffec97, 0.55).fillEllipse(x, y, 177, 74);
      this.cloudArt.fillStyle(i <= this.current ? 0xfff7dc : 0xffffff, 1);
      this.cloudArt.fillEllipse(x, y + 10, 148, 43);
      this.cloudArt.fillCircle(x - 43, y - 5, 29);
      this.cloudArt.fillCircle(x, y - 13, 38);
      this.cloudArt.fillCircle(x + 44, y - 4, 30);
      this.cloudArt.fillStyle(0xdce9ef, 0.7).fillEllipse(x, y + 29, 105, 8);
      if (glow) {
        this.cloudArt.lineStyle(4, 0xffd475, 0.55 + Math.sin(this.time.now / 250) * 0.25).strokeEllipse(x, y + 4, 163, 66);
      }
    }
    if (!this.hopping) this.bird.x = this.cloudX(this.current);
    this.star.x = this.cloudX(4);
  }

}

new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  width: WIDTH,
  height: HEIGHT,
  backgroundColor: '#83c8ec',
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  scene: CloudHopper,
  render: { antialias: true },
});
