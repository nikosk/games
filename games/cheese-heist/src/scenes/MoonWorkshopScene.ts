import Phaser from 'phaser';
import moonFairyUrl from '../../assets/images/moon-fairy-paper.webp';
import puzzlePanelUrl from '../../assets/images/moon-workshop-panel.webp';
import feltCharmsUrl from '../../assets/images/moon-workshop-charms.webp';
import {
  BASKETS, CONSTELLATIONS, GARLANDS, GRID_STEPS, WORKSHOP_STATIONS, basketMatches, constellationMatches,
  garlandSymbol, makeTrack, rotatePorts, traceTrack, type Direction, type WorkshopStation,
} from '../game/moonWorkshop';
import { drawCountingAnimal } from '../ui/countingAnimals';
import {
  BLUE, CREAM, FELT_CHARM_FRAME, FELT_CHARM_TEXTURE, GOLD, INK, NIGHT, PANEL, ROSE, TEAL,
  basketDrawing, charm, drawWorkshopRoom, feltCharm, plate, star, stationIcon, trainDrawing,
} from '../ui/moonWorkshopArt';
import { openWorkshopExtra } from '../ui/moonWorkshopExtras';
import { installSceneShell } from '../ui/sceneShell';

type Container = Phaser.GameObjects.Container;
type Graphics = Phaser.GameObjects.Graphics;
const ROW_Y = [-53, 87] as const;
const TILE = 140;
const STATION_W = 168;
const STATION_H = 156;
const STATION_X = [214, 878, 214, 878, 398, 1062, 398, 1062] as const;
const SHELF = 0x3c5175;
const ACTIVE = 0x58638a;
const ERROR = 0x984f6d;
let visit = { round: 0, solved: new Set<WorkshopStation>() };

function railPoints(enter: Direction, exit: Direction): Phaser.Geom.Point[] {
  const a = GRID_STEPS[enter];
  const b = GRID_STEPS[exit];
  return Array.from({ length: 17 }, (_, i) => {
    const t = i / 16;
    if ((enter + 2) % 4 === exit) {
      return new Phaser.Geom.Point(70 * (a[0] * (1 - t) + b[0] * t), 70 * (a[1] * (1 - t) + b[1] * t));
    }
    return new Phaser.Geom.Point(70 * (a[0] * (1 - t) ** 2 + b[0] * t ** 2), 70 * (a[1] * (1 - t) ** 2 + b[1] * t ** 2));
  });
}

export class MoonWorkshopScene extends Phaser.Scene {
  private overlay: Container | undefined;
  private readonly stations = new Map<WorkshopStation, Container>();
  private guide!: Phaser.GameObjects.Container;
  private sockets!: Graphics;
  private gate!: Container;
  private audio: AudioContext | undefined;

  constructor() { super('MoonWorkshop'); }

  preload(): void {
    this.load.image('moon-fairy-paper', moonFairyUrl);
    this.load.image('moon-workshop-panel', puzzlePanelUrl);
    this.load.spritesheet(FELT_CHARM_TEXTURE, feltCharmsUrl, {
      frameWidth: FELT_CHARM_FRAME, frameHeight: FELT_CHARM_FRAME,
    });
  }

  create(): void {
    this.cameras.main.setBackgroundColor(NIGHT);
    this.overlay = undefined;
    this.stations.clear();
    drawWorkshopRoom(this.add.graphics());
    this.label('Moon Workshop', 640, 113, 44);
    this.sockets = this.add.graphics().setPosition(640, 167);

    this.gate = this.button(undefined, 640, 411, 288, 398, () => {
      if (visit.solved.size !== WORKSHOP_STATIONS.length) return;
      this.playChime(0, true);
      visit = { round: visit.round + 1, solved: new Set() };
      this.refreshRoom();
    }).setScale(0.9, 1);
    this.gate.disableInteractive();

    WORKSHOP_STATIONS.forEach((station, i) => {
      const x = STATION_X[i]!;
      const y = i % 4 < 2 ? 297 : 524;
      this.stations.set(station, this.button(undefined, x, y, STATION_W, STATION_H, () => this.openPuzzle(station)));
    });

    this.guide = this.add.container(640, 231).setDepth(10);
    const glow = this.add.circle(0, 0, 47, GOLD, 0.13);
    const fairy = this.add.image(0, 0, 'moon-fairy-paper').setDisplaySize(116, 116);
    this.guide.add([glow, fairy]);
    this.tweens.add({ targets: fairy, y: -7, duration: 920, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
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
    const complete = visit.solved.size === WORKSHOP_STATIONS.length;
    const gate = this.face(this.gate).clear();
    gate.fillStyle(GOLD, complete ? 0.17 : 0.06); gate.fillEllipse(0, 2, 360, 452);
    gate.fillStyle(0xad765c); gate.fillRoundedRect(-145, -199, 290, 396, 130);
    gate.lineStyle(5, GOLD); gate.strokeRoundedRect(-145, -199, 290, 396, 130);
    gate.fillStyle(complete ? 0x435f84 : NIGHT); gate.fillRoundedRect(-125, -179, 250, 356, 115);
    const gateColor = complete ? 0x435f84 : NIGHT;
    charm(gate, 0, 0, -49, 72, gateColor);
    for (const [x, y, size] of [[-67, -70, 13], [54, -96, 17], [68, 0, 11], [-37, 27, 8]] as const) star(gate, x, y, size);
    gate.fillStyle(0x9e705b); gate.fillRoundedRect(-169, 167, 338, 42, 16);
    if (complete) {
      gate.fillStyle(CREAM); gate.fillCircle(0, 89, 49);
      this.drawReplay(gate, 0, 89, INK);
      this.gate.setInteractive({ useHandCursor: true });
    } else this.gate.disableInteractive();

    this.sockets.clear();
    for (const [i, station] of WORKSHOP_STATIONS.entries()) {
      const solved = visit.solved.has(station);
      star(this.sockets, (i - (WORKSHOP_STATIONS.length - 1) / 2) * 39, 0, 15, solved ? GOLD : 0x637b9b);
      const button = this.stations.get(station)!;
      const g = this.face(button).clear();
      const fill = solved ? 0x355565 : PANEL;
      plate(g, STATION_W, STATION_H, fill, solved ? TEAL : GOLD, 27);
      g.lineStyle(2, 0x798aab, 0.7); g.strokeRoundedRect(-73, -67, 146, 134, 20);
      stationIcon(g, station, 0, 6, fill);
      if (solved) {
        star(g, 56, -49, 18); button.disableInteractive();
      } else if (!this.overlay) button.setInteractive({ useHandCursor: true });
    }
    const next = WORKSHOP_STATIONS.find((station) => !visit.solved.has(station));
    const target = next ? this.stations.get(next)! : this.gate;
    this.tweens.killTweensOf(this.guide);
    this.guide.setVisible(!this.overlay);
    this.tweens.add({ targets: this.guide, x: target.x, y: next ? target.y - 100 : 250, duration: 420, ease: 'Sine.out' });
  }

  private openPuzzle(station: WorkshopStation): void {
    if (this.overlay || visit.solved.has(station)) return;
    this.playChime(0);
    for (const button of this.stations.values()) button.disableInteractive();
    this.guide.setVisible(false);
    const overlay = this.add.container(640, 360).setDepth(90);
    this.overlay = overlay;
    overlay.add(this.add.rectangle(0, 0, 1600, 1300, NIGHT, 0.82).setInteractive());
    const g = this.add.graphics();
    if (station === 'garland' || station === 'mirror') {
      overlay.add(this.add.image(0, 0, 'moon-workshop-panel').setDisplaySize(980, 588));
    } else {
      plate(g, 980, 530, INK, GOLD, 38);
      g.lineStyle(2, 0x8e9abb); g.strokeRoundedRect(-479, -253, 958, 506, 29);
    }
    g.fillStyle(PANEL); g.fillCircle(-414, -207, 32);
    g.save(); g.translateCanvas(-414, -207); g.scaleCanvas(0.47, 0.47);
    stationIcon(g, station, 0, 0, PANEL);
    g.restore();
    overlay.add(g);
    const close = this.button(overlay, 440, -216, 76, 76, () => this.closePuzzle());
    const closeFace = this.face(close);
    closeFace.fillStyle(PANEL); closeFace.fillCircle(0, 0, 34);
    closeFace.lineStyle(4, CREAM); closeFace.strokeCircle(0, 0, 34);
    closeFace.lineStyle(7, CREAM); closeFace.lineBetween(-11, -11, 11, 11); closeFace.lineBetween(11, -11, -11, 11);
    if (station === 'garland') this.openGarland(overlay);
    else if (station === 'basket') this.openBasket(overlay);
    else if (station === 'track') this.openTrack(overlay);
    else if (station === 'constellation') this.openConstellation(overlay);
    else openWorkshopExtra(station, {
      scene: this,
      overlay,
      round: visit.round,
      isOpen: () => this.overlay === overlay,
      chime: (step) => this.playChime(step),
      solved: (pause = 430) => {
        if (this.markSolved(overlay, station)) this.time.delayedCall(pause, () => this.celebrate(overlay));
      },
    });
    overlay.setAlpha(0);
    this.tweens.add({ targets: overlay, alpha: 1, duration: 190 });
  }

  private closePuzzle(): void {
    if (!this.overlay) return;
    const overlay = this.overlay;
    this.overlay = undefined;
    this.tweens.killTweensOf([overlay, ...overlay.list]);
    overlay.destroy(true);
    this.refreshRoom();
  }

  private markSolved(overlay: Container, station: WorkshopStation): boolean {
    if (this.overlay !== overlay || visit.solved.has(station)) return false;
    visit.solved.add(station);
    return true;
  }

  private celebrate(overlay: Container): void {
    if (this.overlay !== overlay) return;
    this.playChime(0, true);
    const shine = this.add.graphics();
    shine.fillStyle(NIGHT, 0.74); shine.fillCircle(0, 0, 103);
    shine.lineStyle(4, CREAM); shine.strokeCircle(0, 0, 100);
    star(shine, 0, 0, 76);
    star(shine, -80, -68, 19, TEAL);
    star(shine, 86, 51, 22, ROSE);
    overlay.add(shine);
    shine.setScale(0.35).setAlpha(0);
    this.tweens.add({ targets: shine, scale: 1, alpha: 1, duration: 360, ease: 'Back.out' });
    this.time.delayedCall(1240, () => { if (this.overlay === overlay) this.closePuzzle(); });
  }

  private openGarland(overlay: Container): void {
    const { pattern, holes } = GARLANDS[visit.round % GARLANDS.length]!;
    const placed = new Set<number>();
    const gaps: readonly number[] = holes;
    let selected: number = gaps[0]!;
    const rope = this.add.graphics();
    const cells = Array.from({ length: 9 }, (_, i) => ({ x: (i - 4) * 98, y: -57 - (i - 4) ** 2 * 3.4 }));
    rope.lineStyle(5, 0xc98e69);
    rope.strokePoints(cells.map(({ x, y }) => new Phaser.Geom.Point(x, y - 53)));
    overlay.add(rope);
    const tiles = cells.map(({ x, y }, i) => this.button(overlay, x, y, 87, 90, () => {
      if (!gaps.includes(i) || placed.has(i)) return;
      selected = i;
      this.playChime(1);
      drawTiles();
    }));
    const charms = tiles.map((tile, i) => {
      const image = feltCharm(this, garlandSymbol(pattern, i), 62);
      tile.add(image);
      return image;
    });
    const choices = [0, 1, 2].map((symbol) => {
      const button = this.button(overlay, (symbol - 1) * 174, 145, 137, 122, () => {
        if (placed.size === gaps.length) return;
        if (symbol !== garlandSymbol(pattern, selected)) { this.nudge(button); return; }
        placed.add(selected);
        this.playChime(2);
        selected = gaps.find((gap) => !placed.has(gap)) ?? selected;
        drawTiles();
        if (placed.size === gaps.length && this.markSolved(overlay, 'garland')) {
          choices.forEach((choice) => choice.disableInteractive());
          this.time.delayedCall(450, () => this.celebrate(overlay));
        }
      });
      const g = this.face(button);
      plate(g, 130, 116, PANEL, BLUE);
      button.add(feltCharm(this, symbol, 88));
      return button;
    });
    const drawTiles = (): void => tiles.forEach((tile, i) => {
      const missing = gaps.includes(i) && !placed.has(i);
      const focused = missing && i === selected;
      const fill = focused ? ACTIVE : PANEL;
      const g = this.face(tile).clear();
      plate(g, 84, 84, fill, focused ? GOLD : missing ? BLUE : 0x7183a5, 20);
      g.fillStyle(CREAM, 0.7); g.fillCircle(0, -47, 5);
      charms[i]!.setVisible(!missing);
      if (!missing) tile.disableInteractive();
      else {
        g.lineStyle(focused ? 4 : 3, focused ? CREAM : BLUE, 0.8); g.strokeCircle(0, 0, 22);
        tile.setInteractive({ useHandCursor: true });
      }
    });
    drawTiles();
  }

  private openBasket(overlay: Container): void {
    const { target, groups } = BASKETS[visit.round % BASKETS.length]!;
    let picked: number[] = [];
    let checking = false;
    const bowl = this.add.graphics();
    overlay.add([bowl, this.label(target, 640, 360, 54).setPosition(0, -148)]);
    const buttons = groups.map((_, i) => {
      const x = i % 2 === 0 ? -217 : 217;
      const y = i < 2 ? -14 : 144;
      return this.button(overlay, x, y, 414, 137, () => {
        if (checking) return;
        picked = picked.includes(i) ? picked.filter((index) => index !== i) : [...picked, i];
        this.playChime(picked.length);
        if (picked.length < 2) { drawCards(); return; }
        if (basketMatches(groups, target, picked) && this.markSolved(overlay, 'basket')) {
          checking = true;
          drawCards(TEAL);
          this.time.delayedCall(480, () => this.celebrate(overlay));
        } else {
          checking = true;
          drawCards(ROSE);
          this.playChime(-1);
          this.time.delayedCall(610, () => {
            if (this.overlay !== overlay) return;
            picked = [];
            checking = false;
            drawCards();
          });
        }
      });
    });
    const drawCards = (result?: number): void => {
      bowl.clear();
      basketDrawing(bowl, 0, -154, 1.16);
      bowl.fillStyle(INK); bowl.fillCircle(0, -148, 33);
      bowl.fillStyle(CREAM, 0.8);
      bowl.fillTriangle(-96, -157, -84, -149, -96, -141);
      bowl.fillTriangle(96, -157, 84, -149, 96, -141);
      for (const [i, x] of [-136, 136].entries()) {
        const animal = picked[i];
        bowl.fillStyle(PANEL); bowl.fillCircle(x, -149, 34);
        bowl.lineStyle(4, animal === undefined ? BLUE : result ?? GOLD); bowl.strokeCircle(x, -149, 33);
        if (animal !== undefined) drawCountingAnimal(bowl, animal % 3, x, -149, 0.56);
      }
      buttons.forEach((button, i) => {
        const count = groups[i]!;
        const lit = picked.includes(i);
        const g = this.face(button).clear();
        plate(g, 414, 137, lit ? result === ROSE ? ERROR : ACTIVE : PANEL, lit ? result ?? GOLD : BLUE);
        for (let j = 0; j < count; j++) drawCountingAnimal(g, i % 3, (j - (count - 1) / 2) * 78, 0, 0.72);
      });
    };
    drawCards();
  }

  private openConstellation(overlay: Container): void {
    const model: readonly number[] = CONSTELLATIONS[visit.round % CONSTELLATIONS.length]!;
    const stars = new Set<number>();
    let checking = false;
    const g = this.add.graphics();
    overlay.add(g);
    const xAt = (side: number, i: number): number => side + (i % 4 - 1.5) * 95;
    const yAt = (i: number): number => (Math.floor(i / 4) - 1) * 93 + 25;
    const left = -236;
    const right = 236;
    const board = (x: number): void => {
      g.fillStyle(PANEL); g.fillRoundedRect(x - 207, -132, 414, 314, 28);
      g.lineStyle(4, BLUE); g.strokeRoundedRect(x - 207, -132, 414, 314, 28);
      for (let i = 0; i < 12; i++) {
        g.fillStyle(NIGHT); g.fillCircle(xAt(x, i), yAt(i), 25);
        g.lineStyle(2, 0x859abb); g.strokeCircle(xAt(x, i), yAt(i), 24);
      }
    };
    const connect = (x: number, chosen: ReadonlySet<number>): void => {
      g.lineStyle(5, BLUE, 0.85);
      for (let i = 1; i < model.length; i++) {
        const a = model[i - 1]!;
        const b = model[i]!;
        if (chosen.has(a) && chosen.has(b)) g.lineBetween(xAt(x, a), yAt(a), xAt(x, b), yAt(b));
      }
    };
    const draw = (showMistakes = false): void => {
      g.clear();
      board(left); board(right);
      connect(left, new Set(model)); connect(right, stars);
      for (const i of model) star(g, xAt(left, i), yAt(i), 28);
      for (const i of stars) star(g, xAt(right, i), yAt(i), 28, showMistakes && !model.includes(i) ? ROSE : GOLD);
      g.fillStyle(CREAM); g.fillTriangle(-10, 10, 13, 25, -10, 40);
    };
    for (let i = 0; i < 12; i++) this.button(overlay, xAt(right, i), yAt(i), 85, 82, () => {
      if (checking) return;
      if (stars.has(i)) stars.delete(i); else stars.add(i);
      this.playChime(stars.size);
      draw();
      if (stars.size !== model.length) return;
      checking = true;
      if (constellationMatches(model, stars) && this.markSolved(overlay, 'constellation')) {
        this.time.delayedCall(460, () => this.celebrate(overlay));
      } else {
        draw(true);
        this.playChime(-1);
        this.time.delayedCall(700, () => {
          if (this.overlay !== overlay) return;
          for (const position of stars) if (!model.includes(position)) stars.delete(position);
          checking = false;
          draw();
        });
      }
    });
    draw();
  }

  private openTrack(overlay: Container): void {
    const track = makeTrack(visit.round);
    const tiles = track.tiles.map((tile) => ({ ...tile }));
    const xAt = (col: number): number => (col - 1.5) * TILE;
    const startY = ROW_Y[track.startRow]!;
    const endY = ROW_Y[track.endRow]!;
    const board = this.add.graphics();
    board.fillStyle(0x1b2748); board.fillRoundedRect(-285, -132, 570, 298, 26);
    board.lineStyle(2, 0x597094); board.strokeRoundedRect(-285, -132, 570, 298, 26);
    board.lineStyle(25, 0xa57a67); board.lineBetween(-374, startY, -280, startY); board.lineBetween(280, endY, 373, endY);
    board.lineStyle(4, GOLD); board.lineBetween(-374, startY, -280, startY); board.lineBetween(280, endY, 373, endY);
    board.fillStyle(0x8c6590); board.fillRoundedRect(349, endY - 61, 93, 128, 40);
    board.fillStyle(NIGHT); board.fillRoundedRect(362, endY - 48, 67, 103, 30);
    charm(board, 0, 394, endY - 19, 20, NIGHT);
    overlay.add(board);
    const buttons: Container[] = [];
    let moving = false;
    let rotations = 0;
    for (const tile of tiles) {
      const x = xAt(tile.col);
      const y = ROW_Y[tile.row]!;
      const button = this.button(overlay, x, y, TILE - 6, TILE - 6, () => {
        if (moving || rotations > 0) return;
        rotations++;
        this.playChime(1);
        this.tweens.add({ targets: rails, angle: 90, duration: 190, ease: 'Sine.inOut', onComplete: () => {
          if (this.overlay !== overlay) return;
          tile.ports = rotatePorts(tile.ports);
          rails.angle = 0;
          drawRail();
          rotations--;
          const route = traceTrack({ ...track, tiles });
          if (!route || !this.markSolved(overlay, 'track')) return;
          moving = true;
          buttons.forEach((switchTile) => switchTile.disableInteractive());
          const points = [new Phaser.Geom.Point(-374, startY)];
          for (const { col, row, enter, exit } of route) {
            points.push(...railPoints(enter, exit).map(({ x: dx, y: dy }) => new Phaser.Geom.Point(xAt(col) + dx, ROW_Y[row]! + dy)));
          }
          points.push(new Phaser.Geom.Point(380, endY));
          this.runTrain(overlay, train, points);
        } });
      });
      buttons.push(button);
      const g = this.face(button);
      plate(g, TILE - 6, TILE - 6, tile.turnable ? SHELF : PANEL, tile.turnable ? GOLD : 0x687e9c, 20);
      const rails = this.add.graphics();
      button.add(rails);
      const drawRail = (): void => {
        const points = railPoints(...tile.ports);
        rails.clear();
        rails.lineStyle(35, 0x161e35); rails.strokePoints(points);
        rails.lineStyle(27, 0xbc8e71); rails.strokePoints(points);
        rails.lineStyle(4, CREAM); rails.strokePoints(points);
      };
      drawRail();
      if (tile.turnable) {
        const badge = this.add.graphics();
        badge.fillStyle(INK); badge.fillCircle(45, -43, 20);
        badge.save(); badge.translateCanvas(45, -43); badge.scaleCanvas(0.61, 0.61);
        this.drawReplay(badge, 0, 0, CREAM);
        badge.restore();
        button.add(badge);
      } else button.disableInteractive();
    }
    const train = this.add.container(-372, startY);
    const loco = this.add.graphics();
    trainDrawing(loco, 0, -9, 0.87);
    train.add(loco);
    overlay.add(train);
  }

  private runTrain(overlay: Container, train: Container, points: readonly Phaser.Geom.Point[]): void {
    const distances = [0];
    for (let i = 1; i < points.length; i++) distances.push(distances[i - 1]! + Phaser.Math.Distance.BetweenPoints(points[i - 1]!, points[i]!));
    let segment = 1;
    this.playChime(4, true);
    this.tweens.addCounter({ from: 0, to: distances.at(-1)!, duration: 2250, ease: 'Sine.inOut', onUpdate: (tween) => {
      if (this.overlay !== overlay) { tween.stop(); return; }
      const distance = tween.getValue() ?? 0;
      while (segment < points.length - 1 && distances[segment]! <= distance) segment++;
      const a = points[segment - 1]!;
      const b = points[segment]!;
      const length = distances[segment]! - distances[segment - 1]!;
      const t = length === 0 ? 0 : (distance - distances[segment - 1]!) / length;
      train.setPosition(Phaser.Math.Linear(a.x, b.x, t), Phaser.Math.Linear(a.y, b.y, t));
      // A slight tilt signals the climb without turning the picture upside down.
      train.setAngle(Phaser.Math.Clamp(Phaser.Math.RadToDeg(Phaser.Math.Angle.Between(a.x, a.y, b.x, b.y)), -23, 23));
    }, onComplete: () => this.celebrate(overlay) });
  }

  private button(parent: Container | undefined, x: number, y: number, width: number, height: number, onTap: () => void): Container {
    const button = this.add.container(x, y).setSize(width, height).setInteractive({ useHandCursor: true });
    button.add(this.add.graphics());
    parent?.add(button);
    button.on('pointerdown', () => { if (!parent || this.overlay === parent) onTap(); });
    return button;
  }

  private face(button: Container): Graphics { return button.first as Graphics; }

  private label(value: string | number, x: number, y: number, size: number): Phaser.GameObjects.Text {
    return this.add.text(x, y, String(value), {
      fontFamily: 'Trebuchet MS, sans-serif', fontSize: `${size}px`, color: '#ffedcc', fontStyle: 'bold',
      stroke: '#212947', strokeThickness: 5,
    }).setOrigin(0.5);
  }

  private drawReplay(g: Graphics, x: number, y: number, color: number): void {
    g.lineStyle(6, color); g.beginPath(); g.arc(x, y, 17, -Math.PI * 0.35, Math.PI * 1.16); g.strokePath();
    g.fillStyle(color); g.fillTriangle(x - 17, y - 20, x + 1, y - 13, x - 15, y - 5);
  }

  private nudge(button: Container): void {
    this.playChime(-1);
    this.tweens.killTweensOf(button);
    button.setScale(1);
    this.tweens.add({ targets: button, scale: 0.9, duration: 100, yoyo: true });
  }

  private playChime(step: number, flourish = false): void {
    try {
      this.audio ??= new AudioContext();
      const audio = this.audio;
      if (audio.state === 'suspended') void audio.resume().catch(() => undefined);
      const pitches = flourish ? [523, 659, 784, 1047] : [step < 0 ? 220 : 440 * 2 ** (step / 6)];
      pitches.forEach((pitch, i) => {
        const time = audio.currentTime + i * 0.115;
        const note = audio.createOscillator();
        const gain = audio.createGain();
        note.type = 'sine'; note.frequency.value = pitch;
        gain.gain.setValueAtTime(0.001, time);
        gain.gain.exponentialRampToValueAtTime(0.065, time + 0.019);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.23);
        note.connect(gain); gain.connect(audio.destination);
        note.start(time); note.stop(time + 0.24);
      });
    } catch { /* The visual puzzles also work without audio. */ }
  }
}
