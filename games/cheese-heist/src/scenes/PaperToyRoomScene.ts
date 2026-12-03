import Phaser from 'phaser';
import fairyUrl from '../../assets/images/moon-fairy-paper.webp';
import panelUrl from '../../assets/images/moon-workshop-panel.webp';
import { CREAM, GOLD, INK, NIGHT, star } from '../ui/moonWorkshopArt';
import { installSceneShell } from '../ui/sceneShell';
import type { ToyPuzzle } from '../ui/toyPuzzle';

type Container = Phaser.GameObjects.Container;

interface ToyRoom<Station extends string> {
  readonly key: string;
  readonly title: string;
  readonly titleColor: string;
  readonly texture: string;
  readonly backdrop: string;
  readonly gateY: number;
  readonly starSlots?: readonly (readonly [number, number])[];
  readonly sheets: readonly { key: string; url: string; frameSize: number }[];
  readonly stations: readonly { puzzle: Station; x: number; y: number; width: number; height: number }[];
  readonly visit: { round: number; solved: Set<Station> };
  readonly emblem: (scene: Phaser.Scene, station: Station, size: number) => Phaser.GameObjects.Image;
  readonly open: (station: Station, puzzle: ToyPuzzle) => void;
}

export class PaperToyRoomScene<Station extends string> extends Phaser.Scene {
  private readonly stations = new Map<Station, Container>();
  private overlay: Container | undefined;
  private guide!: Container;
  private stars!: Phaser.GameObjects.Graphics;
  private gate!: Container;
  private audio: AudioContext | undefined;

  constructor(private readonly room: ToyRoom<Station>) { super(room.key); }

  preload(): void {
    const { texture, backdrop, sheets } = this.room;
    if (!this.textures.exists(texture)) this.load.image(texture, backdrop);
    this.load.image('moon-fairy-paper', fairyUrl);
    this.load.image('moon-workshop-panel', panelUrl);
    for (const { key, url, frameSize } of sheets) {
      this.load.spritesheet(key, url, { frameWidth: frameSize, frameHeight: frameSize });
    }
  }

  create(): void {
    this.cameras.main.setBackgroundColor(0x302438);
    this.stations.clear();
    this.overlay = undefined;
    this.add.image(640, 360, this.room.texture).setDisplaySize(1280, 720);
    this.add.text(640, 73, this.room.title, {
      fontFamily: '"Trebuchet MS", sans-serif', fontSize: '38px', fontStyle: 'bold', color: this.room.titleColor,
    }).setOrigin(0.5);
    this.stars = this.add.graphics();

    for (const { puzzle, x, y, width, height } of this.room.stations) {
      const station = this.add.container(x, y).setSize(width, height);
      station.add(this.add.graphics());
      station.on('pointerdown', () => this.openPuzzle(puzzle));
      this.stations.set(puzzle, station);
    }

    this.gate = this.add.container(640, this.room.gateY).setSize(308, 354);
    const glow = this.add.ellipse(0, -15, 300, 344, GOLD, 0.19);
    const replay = this.add.graphics().setPosition(0, 55);
    replay.fillStyle(CREAM); replay.fillCircle(0, 0, 54);
    replay.lineStyle(5, 0x7b6847); replay.strokeCircle(0, 0, 52);
    replay.lineStyle(7, 0x365242);
    replay.beginPath(); replay.arc(0, 0, 23, -0.5, 4.7); replay.strokePath();
    replay.fillStyle(0x365242); replay.fillTriangle(-17, -30, 7, -25, -7, -11);
    this.gate.add(glow);
    for (const [i, [x, y]] of [[-98, -101], [-56, -159], [69, -117], [113, -45], [-117, 83], [88, 122]].entries()) {
      const firefly = this.add.graphics().setPosition(x, y);
      firefly.fillStyle(GOLD, 0.19); firefly.fillCircle(0, 0, 20);
      star(firefly, 0, 0, 10, CREAM);
      this.gate.add(firefly);
      this.tweens.add({
        targets: firefly, y: '-=22', alpha: 0.28, duration: 920 + i * 95,
        yoyo: true, repeat: -1, ease: 'Sine.inOut', delay: i * 135,
      });
    }
    this.gate.add(replay);
    this.tweens.add({ targets: glow, alpha: 0.41, duration: 930, repeat: -1, yoyo: true, ease: 'Sine.inOut' });
    this.gate.on('pointerdown', () => {
      if (this.room.visit.solved.size !== this.room.stations.length) return;
      this.room.visit.solved.clear();
      this.room.visit.round++;
      this.chime(0);
      this.refreshRoom();
    });

    this.guide = this.add.container(640, 180).setDepth(10);
    const fairy = this.add.image(0, 0, 'moon-fairy-paper').setDisplaySize(102, 102);
    this.guide.add([this.add.circle(0, 7, 32, GOLD, 0.17), fairy]);
    this.tweens.add({ targets: fairy, y: -8, duration: 870, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
    installSceneShell(this, { homeScene: 'LevelSelect' });
    const escape = (): void => this.closePuzzle();
    this.input.keyboard?.on('keydown-ESC', escape);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.input.keyboard?.off('keydown-ESC', escape);
      this.overlay = undefined;
      if (this.audio) void this.audio.close().catch(() => undefined);
      this.audio = undefined;
    });
    this.refreshRoom();
  }

  private refreshRoom(): void {
    const next = this.room.stations.find(({ puzzle }) => !this.room.visit.solved.has(puzzle));
    this.stars.clear();
    for (const [i, { puzzle, width, height }] of this.room.stations.entries()) {
      const station = this.stations.get(puzzle)!;
      const g = (station.first as Phaser.GameObjects.Graphics).clear();
      const solved = this.room.visit.solved.has(puzzle);
      const [sx, sy] = this.room.starSlots?.[i] ?? [640 + (i - (this.room.stations.length - 1) / 2) * 39, 109];
      star(this.stars, sx, sy, 18, 0x6a654c);
      star(this.stars, sx, sy, 15, solved ? GOLD : 0xe9cc9d);
      if (solved) {
        station.disableInteractive();
        g.fillStyle(0x53654c, 0.9);
        g.fillCircle(width / 2 - 19, -height / 2 + 19, 23);
        star(g, width / 2 - 19, -height / 2 + 19, 20, GOLD);
      } else {
        station.setInteractive({ useHandCursor: true });
        if (puzzle === next?.puzzle) {
          g.lineStyle(4, GOLD, 0.67);
          g.strokeRoundedRect(-width / 2, -height / 2, width, height, 37);
        }
      }
    }
    this.gate.setVisible(!next);
    if (next) this.gate.disableInteractive();
    else this.gate.setInteractive({ useHandCursor: true });
    this.guide.setVisible(true);
    this.tweens.killTweensOf(this.guide);
    this.tweens.add({
      targets: this.guide, x: next ? next.x + next.width * 0.38 : 640,
      y: next ? next.y - next.height * 0.46 : 205, duration: 440, ease: 'Sine.out',
    });
  }

  private openPuzzle(station: Station): void {
    if (this.overlay || this.room.visit.solved.has(station)) return;
    this.chime(0);
    for (const button of this.stations.values()) button.disableInteractive();
    this.guide.setVisible(false);
    const overlay = this.add.container(640, 360).setDepth(90);
    this.overlay = overlay;
    overlay.add([
      this.add.rectangle(0, 0, 1700, 1300, NIGHT, 0.83).setInteractive(),
      this.add.image(0, 0, 'moon-workshop-panel').setDisplaySize(1040, 590),
      this.room.emblem(this, station, 66).setPosition(-458, -221),
    ]);

    const close = this.add.container(459, -229).setSize(88, 88).setInteractive({ useHandCursor: true });
    const icon = this.add.graphics();
    icon.fillStyle(INK); icon.fillCircle(0, 0, 35);
    icon.lineStyle(4, CREAM); icon.strokeCircle(0, 0, 34);
    icon.lineStyle(7, CREAM);
    icon.lineBetween(-11, -11, 11, 11);
    icon.lineBetween(11, -11, -11, 11);
    close.add(icon).on('pointerdown', () => this.closePuzzle());
    overlay.add(close);

    const isOpen = (): boolean => this.overlay === overlay;
    this.room.open(station, {
      scene: this, overlay, round: this.room.visit.round, isOpen,
      chime: (step) => this.chime(step),
      solved: () => {
        if (!isOpen() || this.room.visit.solved.has(station)) return;
        this.room.visit.solved.add(station);
        this.time.delayedCall(280, () => { if (isOpen()) this.celebrate(overlay, station); });
      },
    });
    overlay.setAlpha(0);
    this.tweens.add({ targets: overlay, alpha: 1, duration: 175 });
  }

  private closePuzzle(): void {
    const overlay = this.overlay;
    if (!overlay) return;
    this.overlay = undefined;
    const stop = (object: Phaser.GameObjects.GameObject): void => {
      if (object instanceof Phaser.GameObjects.Container) object.each(stop);
      this.tweens.killTweensOf(object);
    };
    stop(overlay);
    overlay.destroy();
    this.refreshRoom();
  }

  private celebrate(overlay: Container, station: Station): void {
    const badge = this.add.container();
    const medal = this.add.graphics();
    medal.fillStyle(0x344d56, 1); medal.fillCircle(0, 0, 94);
    medal.lineStyle(5, CREAM); medal.strokeCircle(0, 0, 91);
    star(medal, -77, -56, 21, GOLD);
    star(medal, 79, 48, 23, GOLD);
    badge.add([medal, this.room.emblem(this, station, 158)]);
    overlay.add(badge.setScale(0.3));
    this.tweens.add({ targets: badge, scale: 1, duration: 360, ease: 'Back.out' });
    this.chime(5);
    this.time.delayedCall(135, () => { if (this.overlay === overlay) this.chime(8); });
    this.time.delayedCall(1120, () => { if (this.overlay === overlay) this.closePuzzle(); });
  }

  private chime(step: number): void {
    try {
      this.audio ??= new AudioContext();
      const audio = this.audio;
      if (audio.state === 'suspended') void audio.resume().catch(() => undefined);
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      const now = audio.currentTime;
      oscillator.type = 'sine';
      oscillator.frequency.value = step < 0 ? 230 : 392 * 2 ** (step / 8);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.12, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.31);
      oscillator.connect(gain); gain.connect(audio.destination);
      oscillator.start(now); oscillator.stop(now + 0.32);
    } catch { /* The same clues work with sound muted. */ }
  }
}
