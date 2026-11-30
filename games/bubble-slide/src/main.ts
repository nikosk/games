import Phaser from 'phaser';
import hillsUrl from '../assets/hills.webp';

const WIDTH = 960;
const HEIGHT = 600;
const GROUND = 465;
const BUBBLE_X = 235;
const LEVEL_COUNT = 12;
const SAVE_KEY = 'bubble-slide-unlocked';

type Item = { x: number; y: number; kind: 'drop' | 'pebble'; phase: number; used: boolean };

function unlocked(): number {
  try { return Phaser.Math.Clamp(Number(localStorage.getItem(SAVE_KEY)) || 1, 1, LEVEL_COUNT); }
  catch { return 1; }
}
function save(level: number): void {
  try { localStorage.setItem(SAVE_KEY, String(Math.max(unlocked(), level))); }
  catch { /* Storage can be unavailable. */ }
}

class BubbleSlide extends Phaser.Scene {
  private mode: 'menu' | 'playing' | 'complete' = 'menu';
  private level = 0;
  private collected = 0;
  private target = 10;
  private spawnClock = 0;
  private spawnCount = 0;
  private bubbleY = GROUND - 35;
  private velocityY = 0;
  private bubbleArt!: Phaser.GameObjects.Graphics;
  private itemArt!: Phaser.GameObjects.Graphics;
  private hud!: Phaser.GameObjects.Text;
  private hint!: Phaser.GameObjects.Text;
  private items: Item[] = [];
  private overlay: Phaser.GameObjects.GameObject[] = [];
  private audio?: AudioContext;
  private squash = 0;

  constructor() { super('BubbleSlide'); }
  preload(): void { this.load.image('hills', hillsUrl); }

  create(): void {
    this.add.image(WIDTH / 2, HEIGHT / 2, 'hills').setDisplaySize(WIDTH, HEIGHT);
    this.add.rectangle(WIDTH / 2, HEIGHT / 2, WIDTH, HEIGHT, 0xffffff, 0.05);
    this.itemArt = this.add.graphics();
    this.bubbleArt = this.add.graphics().setDepth(8);
    this.hud = this.add.text(22, 18, '', { fontFamily: 'system-ui', fontSize: '24px', fontStyle: 'bold', color: '#224869', backgroundColor: '#fff9e4dd', padding: { x: 15, y: 9 } }).setDepth(3).setVisible(false);
    this.hint = this.add.text(WIDTH / 2, 550, 'Tap to hop!', { fontFamily: 'system-ui', fontSize: '25px', fontStyle: 'bold', color: '#244c64', backgroundColor: '#fff9e4dd', padding: { x: 18, y: 8 } }).setOrigin(0.5).setDepth(3).setVisible(false);
    this.input.on('pointerdown', this.hop, this);
    this.input.keyboard?.on('keydown-SPACE', this.hop, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => { void this.audio?.close(); });
    this.showMenu();
  }

  private tone(frequency: number, duration = 0.15): void {
    try {
      this.audio ??= new AudioContext();
      if (this.audio.state === 'suspended') void this.audio.resume();
      const oscillator = this.audio.createOscillator();
      const gain = this.audio.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(frequency, this.audio.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(frequency * 1.4, this.audio.currentTime + duration);
      gain.gain.setValueAtTime(0.07, this.audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audio.currentTime + duration);
      oscillator.connect(gain).connect(this.audio.destination);
      oscillator.start();
      oscillator.stop(this.audio.currentTime + duration);
    } catch { /* The game still works without sound. */ }
  }

  private clearOverlay(): void { this.overlay.forEach((object) => object.destroy()); this.overlay = []; }
  private panel(title: string, subtitle: string): void {
    this.clearOverlay();
    this.overlay.push(this.add.rectangle(WIDTH / 2, HEIGHT / 2, 680, 460, 0xfff9eb, 0.94).setStrokeStyle(5, 0xffffff).setDepth(5));
    this.overlay.push(this.add.text(WIDTH / 2, 140, title, { fontFamily: 'system-ui', fontSize: '54px', fontStyle: 'bold', color: '#25617a' }).setOrigin(0.5).setDepth(6));
    this.overlay.push(this.add.text(WIDTH / 2, 204, subtitle, { fontFamily: 'system-ui', fontSize: '22px', color: '#557687', align: 'center' }).setOrigin(0.5).setDepth(6));
  }
  private button(x: number, y: number, width: number, label: string, action: () => void, color = 0x4695aa): void {
    const background = this.add.rectangle(x, y, width, 60, color).setStrokeStyle(3, 0xffffff).setDepth(6).setInteractive({ useHandCursor: true });
    const text = this.add.text(x, y, label, { fontFamily: 'system-ui', fontSize: '23px', fontStyle: 'bold', color: '#ffffff' }).setOrigin(0.5).setDepth(7);
    background.on('pointerdown', () => { this.tone(540); action(); });
    this.overlay.push(background, text);
  }

  private showMenu(): void {
    this.mode = 'menu';
    this.items = [];
    this.itemArt.clear();
    this.hud.setVisible(false);
    this.hint.setVisible(false);
    this.bubbleY = 415;
    this.panel('Bubble Slide', 'Hop over pebbles and catch the raindrops!');
    this.button(480, 285, 220, '▶  Play', () => this.startLevel(Math.min(unlocked() - 1, LEVEL_COUNT - 1)), 0xe78869);
    this.overlay.push(this.add.text(480, 350, 'Choose a route', { fontFamily: 'system-ui', fontSize: '21px', fontStyle: 'bold', color: '#5c7d87' }).setOrigin(0.5).setDepth(6));
    for (let i = 0; i < LEVEL_COUNT; i++) {
      const open = i < unlocked();
      this.button(255 + (i % 6) * 90, 402 + Math.floor(i / 6) * 64, 69, open ? String(i + 1) : '🔒', () => { if (open) this.startLevel(i); }, open ? 0x6cae98 : 0xa8b3ae);
    }
  }

  private startLevel(index: number): void {
    this.clearOverlay();
    this.mode = 'playing';
    this.level = index;
    this.collected = 0;
    this.target = 10 + index * 2;
    this.spawnClock = 0.5;
    this.spawnCount = 0;
    this.items = [];
    this.bubbleY = GROUND - 35;
    this.velocityY = 0;
    this.squash = 0;
    this.hud.setVisible(true);
    this.hint.setVisible(true);
    this.updateHud();
  }

  private updateHud(): void { this.hud.setText('Route ' + (this.level + 1) + ' / 12     💧 ' + this.collected + ' / ' + this.target); }

  private hop(): void {
    if (this.mode !== 'playing' || this.bubbleY < GROUND - 39) return;
    this.velocityY = -540;
    this.tone(440, 0.18);
    this.hint.setVisible(false);
  }

  private spawn(): void {
    this.spawnCount++;
    const height = this.spawnCount % 5 === 0 ? 124 : 100 + (this.spawnCount % 3) * 12;
    this.items.push({ x: 1000, y: GROUND - height, kind: 'drop', phase: this.spawnCount * 1.9, used: false });
    if (this.spawnCount % Math.max(3, 5 - Math.floor(this.level / 4)) === 0) {
      this.items.push({ x: 1000, y: GROUND - 18, kind: 'pebble', phase: 0, used: false });
    }
  }

  private collect(x: number, y: number): void {
    this.collected++;
    this.updateHud();
    this.tone(680 + Math.min(this.collected, 12) * 45, 0.22);
    const label = this.add.text(x, y, '+1', { fontFamily: 'system-ui', fontSize: '28px', fontStyle: 'bold', color: '#ffffff', stroke: '#3a8cb3', strokeThickness: 5 }).setOrigin(0.5).setDepth(4);
    this.tweens.add({ targets: label, y: y - 75, alpha: 0, duration: 650, onComplete: () => label.destroy() });
    if (this.collected >= this.target) this.finish();
  }

  private finish(): void {
    if (this.mode !== 'playing') return;
    this.mode = 'complete';
    save(Math.min(LEVEL_COUNT, this.level + 2));
    this.hud.setVisible(false);
    this.hint.setVisible(false);
    for (let i = 0; i < 20; i++) {
      const sparkle = this.add.star(BUBBLE_X, this.bubbleY, 5, 4, 12, i % 2 ? 0xffffff : 0xffe589).setDepth(4);
      const angle = i * Math.PI * 2 / 20;
      this.tweens.add({ targets: sparkle, x: BUBBLE_X + Math.cos(angle) * 190, y: this.bubbleY + Math.sin(angle) * 140, alpha: 0, duration: 850, onComplete: () => sparkle.destroy() });
    }
    this.tone(850, 0.25);
    this.time.delayedCall(150, () => this.tone(1120, 0.3));
    this.panel(this.level === LEVEL_COUNT - 1 ? 'Every drop collected!' : 'Lovely hopping!', this.level === LEVEL_COUNT - 1 ? 'All twelve routes are sparkling.' : 'Your next hillside is ready.');
    this.button(480, 320, 260, this.level === LEVEL_COUNT - 1 ? '↻  Play again' : '▶  Next route', () => this.startLevel((this.level + 1) % LEVEL_COUNT), 0xe78869);
    this.button(480, 400, 260, 'Choose a route', () => this.showMenu());
  }

  private drawBubble(): void {
    const g = this.bubbleArt;
    g.clear();
    const x = this.mode === 'playing' ? BUBBLE_X : 752;
    const y = this.mode === 'playing' ? this.bubbleY : 322 + Math.sin(this.time.now / 450) * 7;
    const radius = this.mode === 'playing' ? 37 : 64;
    g.fillStyle(0xffffff, 0.38).fillCircle(x, y, radius);
    g.lineStyle(7, 0xb9f0f1, 0.92).strokeCircle(x, y, radius);
    g.lineStyle(4, 0xffd4dd, 0.8).beginPath().arc(x, y, radius - 4, Phaser.Math.DegToRad(210), Phaser.Math.DegToRad(310)).strokePath();
    g.fillStyle(0xffffff, 0.84).fillEllipse(x - radius * 0.28, y - radius * 0.38, radius * 0.48, radius * 0.2);
    g.fillStyle(0x315773).fillCircle(x - radius * 0.23, y - 2, radius * 0.075).fillCircle(x + radius * 0.23, y - 2, radius * 0.075);
    g.lineStyle(3, 0x315773).beginPath().arc(x, y + radius * 0.02, radius * 0.27, Phaser.Math.DegToRad(20), Phaser.Math.DegToRad(160)).strokePath();
    g.fillStyle(0xff9ea6, 0.65).fillCircle(x - radius * 0.4, y + radius * 0.13, radius * 0.12).fillCircle(x + radius * 0.4, y + radius * 0.13, radius * 0.12);
    if (this.squash > 0) g.lineStyle(3, 0xffffff).strokeCircle(x, y, radius + this.squash * 2);
  }

  private drawItems(): void {
    const g = this.itemArt;
    g.clear();
    for (const item of this.items) {
      if (item.used) continue;
      if (item.kind === 'drop') {
        const y = item.y + Math.sin(this.time.now / 250 + item.phase) * 7;
        g.fillStyle(0xffffff, 0.4).fillCircle(item.x, y, 24);
        g.fillStyle(0x3fa6df).fillTriangle(item.x, y - 22, item.x - 15, y + 5, item.x + 15, y + 5);
        g.fillEllipse(item.x, y + 7, 30, 25);
        g.fillStyle(0xffffff, 0.8).fillCircle(item.x - 5, y - 2, 4);
      } else {
        g.fillStyle(0x71808c).fillEllipse(item.x, item.y + 7, 48, 28);
        g.fillStyle(0x9ca5aa).fillEllipse(item.x - 5, item.y, 36, 23);
        g.fillStyle(0xe5eceb, 0.55).fillEllipse(item.x - 10, item.y - 6, 12, 5);
      }
    }
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.05);
    if (this.mode === 'playing') {
      this.velocityY += 1200 * dt;
      this.bubbleY += this.velocityY * dt;
      if (this.bubbleY >= GROUND - 35) { this.bubbleY = GROUND - 35; this.velocityY = 0; }
      this.spawnClock -= dt;
      if (this.spawnClock <= 0) {
        this.spawn();
        this.spawnClock = Math.max(0.78, 1.42 - this.level * 0.05);
      }
      const speed = 165 + this.level * 7;
      for (const item of this.items) {
        item.x -= speed * dt;
        if (item.used || Math.abs(item.x - BUBBLE_X) > 40) continue;
        if (item.kind === 'drop' && Math.abs(item.y - this.bubbleY) < 50) {
          item.used = true;
          this.collect(item.x, item.y);
        } else if (item.kind === 'pebble' && this.bubbleY > GROUND - 72) {
          item.used = true;
          this.velocityY = -250;
          this.squash = 8;
          this.tone(220, 0.16);
        }
      }
      this.items = this.items.filter((item) => !item.used && item.x > -50);
      this.squash = Math.max(0, this.squash - dt * 24);
    }
    if (this.mode === 'menu') this.bubbleY = 409 + Math.sin(this.time.now / 450) * 7;
    this.drawItems();
    this.drawBubble();
  }
}

new Phaser.Game({ type: Phaser.AUTO, parent: 'game', width: WIDTH, height: HEIGHT, backgroundColor: '#84cbe4', scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH }, scene: BubbleSlide, render: { antialias: true } });
