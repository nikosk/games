import Phaser from 'phaser';
import { BED_COLUMNS, GARDEN_ROUNDS, beeNeighbors, makeBeeTrail } from '../game/windUpGarden';
import { addMelodyControls } from './melodyPuzzle';
import { CREAM, GOLD, NIGHT, PANEL, TEAL, plate } from './moonWorkshopArt';

type Container = Phaser.GameObjects.Container;
type Image = Phaser.GameObjects.Image;
export type GardenPuzzle = 'bee' | 'blooms' | 'wheels' | 'frogs';
export const GARDEN_TOYS = 'wind-up-garden-toys';
export const GARDEN_TOY_SIZE = 192;
export const GARDEN_EMBLEMS = { bee: 0, blooms: 1, wheels: 4, frogs: 5 } as const;
const MOSS = 0x344d56;
const SAGE = 0x83a88f;
const CARD_X = [-226, 0, 226] as const;

interface Puzzle {
  readonly scene: Phaser.Scene;
  readonly overlay: Container;
  readonly round: number;
  readonly isOpen: () => boolean;
  readonly chime: (step: number) => void;
  readonly solved: () => void;
}

export function gardenToy(scene: Phaser.Scene, frame: number, size: number): Image {
  return scene.add.image(0, 0, GARDEN_TOYS, frame).setDisplaySize(size, size);
}

export function openGardenPuzzle(station: GardenPuzzle, puzzle: Puzzle): void {
  if (station === 'bee') guideBee(puzzle);
  else if (station === 'blooms') plantBlooms(puzzle);
  else if (station === 'wheels') turnPinwheels(puzzle);
  else frogChorus(puzzle);
}

function button(p: Puzzle, x: number, y: number, width: number, height: number, tap?: () => void): Container {
  const tile = p.scene.add.container(x, y).setSize(width, height);
  p.overlay.add(tile);
  if (tap) {
    tile.setInteractive({ useHandCursor: true });
    tile.on('pointerdown', () => { if (p.isOpen()) tap(); });
  }
  return tile;
}

function nudge(p: Puzzle, tile: Container): void {
  p.chime(-1);
  p.scene.tweens.killTweensOf(tile);
  tile.setScale(1);
  p.scene.tweens.add({ targets: tile, scale: 0.9, duration: 100, yoyo: true });
}

function guideBee(p: Puzzle): void {
  const { flowers, clues, start, finish } = makeBeeTrail(p.round);
  const column = (cell: number): number => (cell % BED_COLUMNS - 1.5) * 156;
  const row = (cell: number): number => Math.floor(cell / BED_COLUMNS) * 120 - 65;
  const clueStrip = p.scene.add.graphics().setPosition(0, -205);
  plate(clueStrip, 436, 76, MOSS, SAGE, 30);
  const clueRings = p.scene.add.graphics();
  p.overlay.add([clueStrip, clueRings]);
  const clueX = (i: number): number => (i - 1.5) * 98;
  for (const [i, mark] of clues.entries()) {
    p.overlay.add(gardenToy(p.scene, mark, 64).setPosition(clueX(i), -205));
  }

  let at = start;
  let step = 0;
  let moving = false;
  const visited = new Set([start]);
  const tiles = flowers.map((flower, cell) => {
    const tile = button(p, column(cell), row(cell), 144, 110, () => {
      if (moving || flower === null || visited.has(cell)) return;
      if (flower !== clues[step]) { nudge(p, tile); return; }
      moving = true;
      visited.add(cell);
      at = cell;
      step++;
      p.chime(step);
      redraw();
      hop(cell, () => {
        if (step === clues.length) hop(finish, p.solved);
        else { moving = false; redraw(); }
      });
    });
    const frame = p.scene.add.graphics();
    tile.add(frame);
    if (flower !== null) tile.add(gardenToy(p.scene, flower, 86));
    if (cell === finish) tile.add(gardenToy(p.scene, 1, 108));
    return { tile, frame };
  });
  const bee = gardenToy(p.scene, 0, 107).setPosition(column(start), row(start));
  bee.setFlipX(start > finish);
  p.overlay.add(bee);

  function hop(cell: number, done: () => void): void {
    p.scene.tweens.add({
      targets: bee, x: column(cell), y: row(cell), duration: 315, ease: 'Sine.inOut',
      onComplete: () => { if (p.isOpen()) done(); },
    });
    p.scene.tweens.add({ targets: bee, scale: bee.scale * 1.18, duration: 155, yoyo: true });
  }

  function redraw(): void {
    clueRings.clear();
    for (let i = 0; i < clues.length; i++) {
      clueRings.lineStyle(i === step ? 5 : 2, i < step ? TEAL : GOLD, i === step || i < step ? 1 : 0.25);
      clueRings.strokeCircle(clueX(i), -205, 31);
    }
    const available = beeNeighbors(at, flowers.length);
    for (const [i, { tile, frame }] of tiles.entries()) {
      const active = !moving && flowers[i] !== null && !visited.has(i) && available.includes(i);
      plate(frame.clear(), 142, 106, active ? MOSS : PANEL, active ? GOLD : visited.has(i) ? TEAL : SAGE, 23);
      if (active) tile.setInteractive({ useHandCursor: true });
      else tile.disableInteractive();
    }
  }
  redraw();
}

function plantBlooms(p: Puzzle): void {
  const { pots, blooms } = GARDEN_ROUNDS[p.round % GARDEN_ROUNDS.length]!;
  let filled = 0;
  let planting = false;
  const markers = pots.map((flower, i) => {
    const x = CARD_X[i]!;
    const pot = p.scene.add.graphics().setPosition(x, -3);
    pot.lineStyle(12, SAGE);
    pot.lineBetween(0, -85, 0, -15);
    pot.fillStyle(SAGE);
    pot.fillEllipse(-16, -46, 37, 17);
    pot.fillEllipse(16, -63, 37, 17);
    pot.fillStyle(0xad6c59);
    pot.fillPoints([[-60, -26], [60, -26], [42, 60], [-42, 60]].map(([xx, yy]) => new Phaser.Geom.Point(xx, yy)), true);
    pot.fillStyle(0xcd8c68);
    pot.fillRoundedRect(-67, -32, 134, 30, 9);
    pot.lineStyle(3, GOLD, 0.66);
    pot.lineBetween(-57, -22, 57, -22);
    const ring = p.scene.add.graphics().setPosition(x, -112);
    const ghost = gardenToy(p.scene, flower, 120).setPosition(x, -112).setAlpha(0.52);
    p.overlay.add([pot, ring, ghost]);
    return { ring, ghost };
  });

  blooms.forEach((flower, i) => {
    const tile = button(p, CARD_X[i]!, 156, 162, 134, () => {
      if (planting) return;
      if (flower !== pots[filled]) { nudge(p, tile); return; }
      planting = true;
      tile.disableInteractive();
      token.setVisible(false);
      markers[filled]!.ghost.setVisible(false);
      const bloom = gardenToy(p.scene, flower, 110).setPosition(tile.x, tile.y);
      p.overlay.add(bloom);
      p.chime(filled + 1);
      p.scene.tweens.add({
        targets: bloom, x: CARD_X[filled], y: -112, duration: 310, ease: 'Back.out',
        onComplete: () => {
          if (!p.isOpen()) return;
          filled++;
          planting = false;
          drawRings();
          if (filled === pots.length) p.solved();
        },
      });
    });
    const tray = p.scene.add.graphics();
    plate(tray, 160, 130, MOSS, SAGE);
    const token = gardenToy(p.scene, flower, 111);
    tile.add([tray, token]);
  });

  function drawRings(): void {
    for (const [i, { ring }] of markers.entries()) {
      ring.clear();
      ring.lineStyle(i === filled ? 5 : 3, i < filled ? TEAL : GOLD, i > filled ? 0.28 : 0.93);
      ring.strokeCircle(0, 0, 65);
    }
  }
  drawRings();
}

function turnPinwheels(p: Puzzle): void {
  const { wheels } = GARDEN_ROUNDS[p.round % GARDEN_ROUNDS.length]!;
  let matched = 0;
  wheels.forEach((want, i) => {
    const y = i * 218 - 106;
    const sample = p.scene.add.graphics().setPosition(-233, y);
    plate(sample, 236, 185, PANEL, SAGE, 38);
    p.overlay.add([sample, gardenToy(p.scene, 4, 195).setPosition(-233, y).setAngle(want * 90)]);
    const arrow = p.scene.add.graphics().setPosition(0, y);
    arrow.fillStyle(CREAM, 0.86);
    arrow.fillRoundedRect(-25, -5, 37, 10, 5);
    arrow.fillTriangle(10, -16, 29, 0, 10, 16);
    p.overlay.add(arrow);

    let turns = 0;
    let spinning = false;
    const tile = button(p, 233, y, 246, 190, () => {
      if (spinning || turns === want) return;
      spinning = true;
      turns++;
      p.chime(turns);
      p.scene.tweens.add({
        targets: wheel, angle: turns * 90, duration: 225, ease: 'Cubic.out',
        onComplete: () => {
          if (!p.isOpen()) return;
          spinning = false;
          if (turns === want) {
            tile.disableInteractive();
            plate(face.clear(), 240, 185, MOSS, GOLD, 38);
            hint.setVisible(false);
            p.chime(4);
            if (++matched === wheels.length) p.solved();
          }
        },
      });
    });
    const face = p.scene.add.graphics();
    plate(face, 240, 185, MOSS, CREAM, 38);
    const wheel = gardenToy(p.scene, 4, 195);
    const hint = p.scene.add.graphics().setPosition(88, -60);
    hint.fillStyle(NIGHT); hint.fillCircle(0, 0, 22);
    hint.lineStyle(4, GOLD); hint.beginPath(); hint.arc(0, 0, 12, -2.8, 1.2); hint.strokePath();
    hint.fillStyle(GOLD); hint.fillTriangle(5, 16, -6, 9, 7, 5);
    tile.add([face, wheel, hint]);
  });
}

function frogChorus(p: Puzzle): void {
  const { frogs } = GARDEN_ROUNDS[p.round % GARDEN_ROUNDS.length]!;
  const pond = p.scene.add.ellipse(0, 100, 782, 258, 0x416578, 0.65).setStrokeStyle(3, SAGE, 0.74);
  p.overlay.add(pond);
  const sprites = CARD_X.map((_, i) => gardenToy(p.scene, 5 + i, 205));
  const buttons = CARD_X.map((x, i) => {
    const tile = button(p, x, 94, 210, 206);
    tile.add(sprites[i]!);
    return tile;
  });
  addMelodyControls(p.scene, p.overlay, {
    sequence: frogs,
    buttons,
    colours: [0xa1c979, 0x71aeca, 0xdc9285],
    makeMark: (note) => gardenToy(p.scene, 5 + note, 68),
    isOpen: p.isOpen,
    onSolved: p.solved,
    onNote: (note) => {
      const frog = sprites[note]!;
      p.chime(note + 1);
      p.scene.tweens.killTweensOf(frog);
      frog.setY(0);
      p.scene.tweens.add({ targets: frog, y: -19, duration: 135, yoyo: true, ease: 'Sine.out' });
    },
  });
}
