import Phaser from 'phaser';
import {
  LEVELS,
  aimPoints,
  isCastleToppled,
  launchVelocity,
  starsForThrows,
  type BlockState,
} from '../game/rules';

const GRAVITY = 1500;
const BLOCK_TEXTURE = 'block';
const BALL_TEXTURE = 'ball';

export class SandcastleSmashScene extends Phaser.Scene {
  private ball!: Phaser.Physics.Arcade.Image;
  private ballBody!: Phaser.Physics.Arcade.Body;
  private blocksGroup!: Phaser.Physics.Arcade.Group;
  private blocks: Phaser.Physics.Arcade.Image[] = [];
  private blockStarts: BlockState[] = [];
  private seal!: Phaser.GameObjects.Graphics;
  private aimGraphics!: Phaser.GameObjects.Graphics;
  private overlay: Phaser.GameObjects.GameObject[] = [];
  private transient: Phaser.GameObjects.GameObject[] = [];
  private mode: 'aim' | 'flying' | 'won' = 'aim';
  private throws = 0;
  private dragging = false;
  private groundY = 0;
  private launchX = 0;
  private launchY = 0;
  private ballRadius = 26;
  private maxDrag = 160;
  private maxSpeed = 900;
  private respawnAt = 0;
  private allowRestart = false;
  private audio: AudioContext | undefined;
  private lastKnockAt = 0;

  constructor() {
    super('SandcastleSmash');
  }

  create(): void {
    const width = this.scale.width;
    const height = this.scale.height;
    this.groundY = Math.round(height * 0.8);
    this.ballRadius = Phaser.Math.Clamp(Math.round(Math.min(width, height) * 0.045), 18, 34);
    this.maxDrag = Math.round(Math.min(width, height) * 0.3);
    this.maxSpeed = Math.round(width * 0.95);
    this.launchX = Math.round(width * 0.16);
    this.launchY = this.groundY - this.ballRadius - 4;

    this.add.rectangle(0, 0, width, height * 0.45, 0x8fd3ee).setOrigin(0, 0);
    this.add.circle(width * 0.85, height * 0.12, Math.min(width, height) * 0.07, 0xffe27a);
    this.add.rectangle(0, height * 0.45, width, height * 0.35, 0x3fa7d6).setOrigin(0, 0);
    const sand = this.add.rectangle(0, this.groundY, width, height - this.groundY, 0xf2d8a0).setOrigin(0, 0);
    this.physics.add.existing(sand, true);

    this.makeTextures();

    this.seal = this.add.graphics();
    this.drawSeal(this.launchX, this.groundY - 34);

    const level = LEVELS[0];
    if (!level) throw new Error('Sandcastle Smash needs at least one level');
    const baseX = Math.round(width * 0.72);
    this.blocksGroup = this.physics.add.group();
    this.blocks = level.blocks.map((spec) => {
      const x = baseX + spec.dx;
      const y = this.groundY - spec.dy - spec.h / 2;
      const block = this.blocksGroup.create(x, y, BLOCK_TEXTURE) as Phaser.Physics.Arcade.Image;
      block.setScale(spec.w / 64, spec.h / 40);
      (block.body as Phaser.Physics.Arcade.Body).setSize(64, 40);
      block.setBounce(0.05);
      block.setMass(1);
      return block;
    });
    this.blockStarts = this.blocks.map((block) => ({ startX: block.x, startY: block.y, x: block.x, y: block.y }));
    this.physics.add.collider(this.blocksGroup, sand);
    this.physics.add.collider(this.blocksGroup, this.blocksGroup);

    this.ball = this.physics.add.image(this.launchX, this.launchY, BALL_TEXTURE);
    this.ball.setScale((this.ballRadius * 2) / 56);
    this.ballBody = this.ball.body as Phaser.Physics.Arcade.Body;
    this.ballBody.setSize(56, 56);
    this.ballBody.setCircle(this.ballRadius);
    this.ball.setBounce(0.45);
    this.ball.setMass(2);
    this.ball.setCollideWorldBounds(false);
    this.physics.add.collider(this.ball, sand);
    this.physics.add.collider(this.ball, this.blocksGroup, this.onKnock, undefined, this);

    this.aimGraphics = this.add.graphics();

    this.tweens.add({
      targets: this.ball,
      scaleX: (this.ballRadius * 2.2) / 56,
      scaleY: (this.ballRadius * 2.2) / 56,
      duration: 650,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    this.input.on('pointerdown', this.onPointerDown, this);
    this.input.on('pointermove', this.onPointerMove, this);
    this.input.on('pointerup', this.onPointerUp, this);
    this.scale.on(Phaser.Scale.Events.RESIZE, this.onResize, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, this.shutdown, this);
  }

  update(time: number): void {
    if (this.mode !== 'flying') return;
    const states: BlockState[] = this.blocks.map((block, index) => {
      const start = this.blockStarts[index];
      return { startX: start?.startX ?? block.x, startY: start?.startY ?? block.y, x: block.x, y: block.y };
    });
    if (isCastleToppled(states, this.groundY)) {
      this.win();
      return;
    }
    const speed = this.ballBody.speed;
    if (this.ball.y > this.scale.height + 80 || this.ball.x > this.scale.width + 80 || this.ball.x < -80) {
      this.respawn();
      return;
    }
    if (speed < 25) {
      if (this.respawnAt === 0) this.respawnAt = time + 700;
      if (time >= this.respawnAt) this.respawn();
    } else {
      this.respawnAt = 0;
    }
  }

  private onPointerDown(pointer: Phaser.Input.Pointer): void {
    if (this.mode === 'won') {
      if (this.allowRestart) this.scene.restart();
      return;
    }
    if (this.mode !== 'aim') return;
    const distance = Phaser.Math.Distance.Between(pointer.x, pointer.y, this.ball.x, this.ball.y);
    if (distance <= this.ballRadius * 2.4) this.dragging = true;
  }

  private onPointerMove(pointer: Phaser.Input.Pointer): void {
    if (!this.dragging) return;
    const drag = { x: pointer.x - this.ball.x, y: pointer.y - this.ball.y };
    const velocity = launchVelocity(drag, this.maxDrag, this.maxSpeed);
    const points = aimPoints({ x: this.ball.x, y: this.ball.y }, velocity, GRAVITY);
    this.aimGraphics.clear();
    this.aimGraphics.lineStyle(4, 0xffffff, 0.8);
    this.aimGraphics.lineBetween(this.ball.x, this.ball.y, pointer.x, pointer.y);
    this.aimGraphics.fillStyle(0xffffff, 0.9);
    for (const point of points) this.aimGraphics.fillCircle(point.x, point.y, 4);
  }

  private onPointerUp(pointer: Phaser.Input.Pointer): void {
    if (!this.dragging) return;
    this.dragging = false;
    this.aimGraphics.clear();
    if (this.mode !== 'aim') return;
    const drag = { x: pointer.x - this.ball.x, y: pointer.y - this.ball.y };
    if (Math.hypot(drag.x, drag.y) < 14) return;
    const velocity = launchVelocity(drag, this.maxDrag, this.maxSpeed);
    this.ball.setVelocity(velocity.x, velocity.y);
    this.throws++;
    this.mode = 'flying';
    this.respawnAt = 0;
    this.tone(320, 0.18, 'triangle', 0.09);
    this.tweens.add({ targets: this.seal, angle: -8, duration: 120, yoyo: true, repeat: 1 });
  }

  private onKnock(_ball: unknown, blockObj: unknown): void {
    const now = this.time.now;
    if (now - this.lastKnockAt > 90) {
      this.lastKnockAt = now;
      this.tone(180 + Math.random() * 80, 0.08, 'square', 0.05);
    }
    const block = blockObj as Phaser.Physics.Arcade.Image;
    this.burst(block.x, block.y, 0xc99b5f, 4);
  }

  private respawn(): void {
    this.mode = 'aim';
    this.respawnAt = 0;
    this.ball.setVelocity(0, 0);
    this.ball.setAngularVelocity(0);
    this.ball.setPosition(this.launchX, this.launchY);
    this.tone(240, 0.12, 'sine', 0.06);
  }

  private win(): void {
    this.mode = 'won';
    this.ball.setVelocity(0, 0);
    const level = LEVELS[0];
    const stars = starsForThrows(this.throws, level?.par ?? 1);
    const width = this.scale.width;
    for (let i = 0; i < 3; i++) {
      const star = this.add
        .star(width / 2 + (i - 1) * 84, 64, 5, 18, 38, i < stars ? 0xffd35d : 0xcfc4b0)
        .setStrokeStyle(3, 0xffffff)
        .setDepth(6);
      this.overlay.push(star);
      this.tweens.add({ targets: star, scale: 1.25, angle: 10, duration: 180, yoyo: true, delay: i * 120 });
    }
    const castleX = this.blocks.length > 0 ? this.blocks[0]!.x : width / 2;
    const castleY = this.blocks.length > 0 ? this.blocks[0]!.y : this.groundY;
    this.burst(castleX, castleY, 0xffd35d, 18);
    this.tone(523.25, 0.22, 'sine', 0.09);
    this.time.delayedCall(140, () => this.tone(659.25, 0.22, 'sine', 0.09));
    this.time.delayedCall(280, () => this.tone(783.99, 0.22, 'sine', 0.09));
    this.time.delayedCall(420, () => this.tone(1046.5, 0.4, 'sine', 0.1));
    this.tweens.add({ targets: this.seal, y: this.groundY - 60, duration: 160, yoyo: true, repeat: 3, ease: 'Bounce.easeOut' });
    this.time.delayedCall(800, () => {
      this.allowRestart = true;
    });
  }

  private burst(x: number, y: number, color: number, count: number): void {
    for (let i = 0; i < count; i++) {
      const particle = this.add.circle(x, y, 3 + Math.random() * 4, color).setDepth(5);
      this.transient.push(particle);
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const distance = 60 + Math.random() * 120;
      this.tweens.add({
        targets: particle,
        x: x + Math.cos(angle) * distance,
        y: y + Math.sin(angle) * distance - 40,
        alpha: 0,
        duration: 600 + Math.random() * 400,
        onComplete: () => particle.destroy(),
      });
    }
  }

  private drawSeal(x: number, y: number): void {
    const g = this.seal;
    g.clear();
    g.fillStyle(0x9db8c9, 1);
    g.fillEllipse(x, y, 76, 46);
    g.fillCircle(x + 30, y - 24, 22);
    g.fillStyle(0xffffff, 1);
    g.fillCircle(x + 36, y - 28, 7);
    g.fillStyle(0x22303a, 1);
    g.fillCircle(x + 38, y - 28, 3);
    g.fillStyle(0x22303a, 1);
    g.fillCircle(x + 50, y - 22, 4);
    g.fillStyle(0x7d99ac, 1);
    g.fillEllipse(x - 18, y + 10, 26, 12);
  }

  private makeTextures(): void {
    const g = this.add.graphics();
    g.fillStyle(0xe8c37e, 1);
    g.fillRect(0, 0, 64, 40);
    g.lineStyle(3, 0xc99b5f, 1);
    g.strokeRect(1.5, 1.5, 61, 37);
    g.fillStyle(0xd9ad66, 1);
    g.fillRect(10, 9, 44, 6);
    g.fillRect(10, 25, 44, 6);
    g.generateTexture(BLOCK_TEXTURE, 64, 40);
    g.clear();
    g.fillStyle(0xffffff, 1);
    g.fillCircle(28, 28, 26);
    g.fillStyle(0xe85d5d, 1);
    g.slice(28, 28, 26, Phaser.Math.DegToRad(195), Phaser.Math.DegToRad(255));
    g.fillStyle(0x3fa7d6, 1);
    g.slice(28, 28, 26, Phaser.Math.DegToRad(15), Phaser.Math.DegToRad(75));
    g.lineStyle(3, 0xffffff, 1);
    g.strokeCircle(28, 28, 26);
    g.generateTexture(BALL_TEXTURE, 56, 56);
    g.destroy();
  }

  private tone(frequency: number, duration: number, type: OscillatorType = 'sine', volume = 0.08): void {
    try {
      this.audio ??= new AudioContext();
      if (this.audio.state === 'suspended') void this.audio.resume();
      const oscillator = this.audio.createOscillator();
      const gain = this.audio.createGain();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, this.audio.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(frequency * 1.3, this.audio.currentTime + duration);
      gain.gain.setValueAtTime(volume, this.audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audio.currentTime + duration);
      oscillator.connect(gain).connect(this.audio.destination);
      oscillator.start();
      oscillator.stop(this.audio.currentTime + duration);
    } catch {
      this.audio = undefined;
    }
  }

  private onResize(): void {
    this.scene.restart();
  }

  private shutdown(): void {
    this.scale.off(Phaser.Scale.Events.RESIZE, this.onResize, this);
    for (const object of [...this.overlay, ...this.transient]) this.tweens.killTweensOf(object);
    for (const object of this.overlay) object.destroy();
    for (const object of this.transient) object.destroy();
    this.overlay = [];
    this.transient = [];
    if (this.audio) {
      void this.audio.close();
      this.audio = undefined;
    }
  }
}
