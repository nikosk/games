import Phaser from 'phaser';
import { FINALE_LIGHT_WIRING, FINALE_ROUNDS, finaleLightTarget, turnLinkedDial } from '../game/toyshopFinale';
import { addMelodyControls } from './melodyPuzzle';
import { BLUE, CREAM, GOLD, NIGHT, PANEL, TEAL, plate } from './moonWorkshopArt';
import { lightPuzzle } from './toyLightPuzzle';
import { nudge, puzzleButton as button } from './toyPuzzle';
import { copyMirror, runToyTrail, slidePictureCrate, type FinalePuzzle } from './toyshopFinaleBoards';

const DEEP_TEAL = 0x37536b;
const PAIR_X = [-313, -104, 104, 313] as const;
const CHORUS_X = [-231, 0, 231] as const;

export const FINALE_PUZZLES = {
  parade: lineUpToys,
  chorus: playChorus,
  mirror: copyMirror,
  balance: balanceToys,
  trail: runToyTrail,
  crate: slidePictureCrate,
  lights: matchLights,
  dials: lineUpDials,
};
export type FinaleStation = keyof typeof FINALE_PUZZLES;

function lineUpToys(p: FinalePuzzle): void {
  const { parade } = FINALE_ROUNDS[p.round % FINALE_ROUNDS.length]!;
  const sizes = [75, 96, 123, 151] as const;
  const nextSize = (i: number): number => sizes[3 - i]!;
  let placed = 0;
  let moving = false;
  const places = PAIR_X.map((xx) => {
    const face = p.scene.add.graphics().setPosition(xx, -112);
    p.overlay.add(face);
    return face;
  });
  const choices = parade.map((size, i) => {
    const tile = button(p, PAIR_X[i]!, 132, 177, 154, () => {
      if (moving) return;
      if (size !== 3 - placed) { nudge(p, tile); return; }
      moving = true;
      tile.setVisible(false).disableInteractive();
      const piece = p.toy(0, sizes[size]).setPosition(tile.x, tile.y);
      p.overlay.add(piece);
      p.chime(placed + 1);
      p.scene.tweens.add({
        targets: piece, x: PAIR_X[placed], y: -112, duration: 310, ease: 'Back.out',
        onComplete: () => {
          if (!p.isOpen()) return;
          moving = false;
          placed++;
          redraw();
          if (placed === choices.length) p.solved();
        },
      });
    });
    const face = p.scene.add.graphics();
    plate(face, 173, 151, PANEL, BLUE);
    tile.add([face, p.toy(0, sizes[size])]);
    return tile;
  });
  function redraw(): void {
    for (const [i, face] of places.entries()) {
      plate(face.clear(), 173, 165, i === placed ? DEEP_TEAL : PANEL, i === placed ? GOLD : i < placed ? TEAL : BLUE, 30);
      if (i >= placed) {
        face.lineStyle(3, CREAM, i === placed ? 0.79 : 0.35);
        face.strokeCircle(0, 0, nextSize(i) * 0.49);
      }
    }
  }
  redraw();
}

function playChorus(p: FinalePuzzle): void {
  const { chorus } = FINALE_ROUNDS[p.round % FINALE_ROUNDS.length]!;
  const sprites = CHORUS_X.map((_, i) => p.toy(i, 176));
  const buttons = CHORUS_X.map((x, i) => {
    const tile = button(p, x, 94, 210, 206);
    tile.add(sprites[i]!);
    return tile;
  });
  addMelodyControls(p.scene, p.overlay, {
    sequence: chorus,
    buttons,
    colours: [0xa1c979, 0x71aeca, 0xdc9285],
    makeMark: (note) => p.toy(note, 66),
    isOpen: p.isOpen,
    onSolved: p.solved,
    onNote: (note) => {
      const sprite = sprites[note]!;
      p.chime(note + 1);
      p.scene.tweens.killTweensOf(sprite);
      sprite.setY(0);
      p.scene.tweens.add({ targets: sprite, y: -24, duration: 130, yoyo: true, ease: 'Sine.out' });
    },
  });
}

function balanceToys(p: FinalePuzzle): void {
  const { groups, balance } = FINALE_ROUNDS[p.round % FINALE_ROUNDS.length]!;
  const selected = new Set<number>();
  const scale = p.scene.add.graphics();
  const leftPan = p.scene.add.container(-210, -100);
  const rightPan = p.scene.add.container(210, -100);
  p.overlay.add([scale, leftPan, rightPan]);
  function addGroup(target: Phaser.GameObjects.Container, amount: number, size: number, columns: number): void {
    const rows = Math.ceil(amount / columns);
    for (let i = 0; i < amount; i++) {
      const row = Math.floor(i / columns);
      const width = Math.min(columns, amount - row * columns);
      target.add(p.toy(4, size).setPosition(
        (i % columns - (width - 1) / 2) * size,
        (row - (rows - 1) / 2) * size * 0.91,
      ));
    }
  }
  addGroup(leftPan, balance, 49, 3);
  let checking = false;
  const cards = groups.map((group, i) => {
    const tile = button(p, PAIR_X[i]!, 151, 185, 140, () => {
      if (checking) return;
      if (!selected.delete(i)) selected.add(i);
      const amount = redraw();
      p.chime(1);
      if (selected.size !== 2) return;
      checking = true;
      if (amount === balance) p.solved();
      else {
        p.chime(-1);
        p.scene.time.delayedCall(690, () => {
          if (!p.isOpen()) return;
          selected.clear();
          checking = false;
          redraw();
        });
      }
    });
    const face = p.scene.add.graphics();
    tile.add(face);
    addGroup(tile, group, 46, 3);
    return face;
  });
  function redraw(): number {
    const amount = [...selected].reduce((sum, i) => sum + groups[i]!, 0);
    const tilt = Phaser.Math.Clamp((balance - amount) * 5, -34, 34);
    leftPan.y = -122 + tilt;
    rightPan.y = -122 - tilt;
    scale.clear();
    scale.fillStyle(0xbb826a); scale.fillTriangle(-57, 48, 0, -89, 57, 48);
    scale.lineStyle(12, GOLD);
    scale.lineBetween(-210, -38 + tilt, 210, -38 - tilt);
    for (const pan of [leftPan, rightPan]) {
      scale.fillStyle(0x986955); scale.fillRoundedRect(pan.x - 92, pan.y + 69, 184, 20, 10);
      scale.lineStyle(4, CREAM, 0.72); scale.lineBetween(pan.x - 83, pan.y + 72, pan.x + 83, pan.y + 72);
    }
    rightPan.removeAll(true);
    addGroup(rightPan, amount, 49, 3);
    cards.forEach((face, i) => {
      plate(face.clear(), 181, 135, selected.has(i) ? DEEP_TEAL : PANEL, selected.has(i) ? GOLD : BLUE, 25);
    });
    return amount;
  }
  redraw();
}

function matchLights(p: FinalePuzzle): void {
  lightPuzzle(p, 6, FINALE_LIGHT_WIRING, finaleLightTarget(p.round), () => p.toy(5, 116));
}

function lineUpDials(p: FinalePuzzle): void {
  const { dials: goal } = FINALE_ROUNDS[p.round % FINALE_ROUNDS.length]!;
  const positions = [0, 0, 0];
  const x = (i: number): number => (i - 1) * 243;
  const top = -117;
  const bottom = 122;
  let spinning = false;
  let done = false;

  function dial(yy: number, turn: number): Phaser.GameObjects.Container {
    const holder = p.scene.add.container(0, yy);
    const rim = p.scene.add.graphics();
    rim.fillStyle(NIGHT); rim.fillCircle(0, 0, 84);
    rim.lineStyle(5, BLUE); rim.strokeCircle(0, 0, 82);
    for (const [xx, py] of [[0, -69], [69, 0], [0, 69], [-69, 0]] as const) {
      rim.fillStyle(CREAM, 0.63); rim.fillCircle(xx, py, 5);
    }
    const needle = p.scene.add.container();
    const pointer = p.scene.add.graphics();
    pointer.fillStyle(GOLD);
    pointer.fillTriangle(-14, -52, 0, -74, 14, -52);
    needle.add([p.toy(3, 117), pointer]);
    needle.setAngle(turn * 90);
    holder.add([rim, needle]);
    return holder;
  }
  for (const [i, mark] of goal.entries()) {
    p.overlay.add(dial(top, mark).setX(x(i)));
    const arrow = p.scene.add.graphics().setPosition(x(i), 5);
    arrow.fillStyle(CREAM, 0.74); arrow.fillTriangle(-12, -9, 12, -9, 0, 11);
    p.overlay.add(arrow);
  }
  const links = p.scene.add.graphics();
  for (const i of [0, 1]) {
    const lineX = (x(i) + x(i + 1)) / 2;
    links.lineStyle(5, TEAL, 0.86);
    links.lineBetween(lineX - 18, bottom, lineX + 9, bottom);
    links.fillStyle(TEAL); links.fillTriangle(lineX + 7, bottom - 9, lineX + 22, bottom, lineX + 7, bottom + 9);
  }
  p.overlay.add(links);
  const controls = positions.map((_, i) => {
    const tile = button(p, x(i), bottom, 177, 172, () => {
      if (spinning || done) return;
      spinning = true;
      turnLinkedDial(positions, i);
      p.chime(i + 1);
      const affected = controls.slice(i, i + 2).map((control) => control.needle);
      p.scene.tweens.add({
        targets: affected, angle: '+=90', duration: 240, ease: 'Cubic.out',
        onComplete: () => {
          if (!p.isOpen()) return;
          spinning = false;
          drawRings();
          if (positions.every((value, index) => value === goal[index])) { done = true; p.solved(); }
        },
      });
    });
    const holder = dial(0, 0);
    const ring = p.scene.add.graphics();
    tile.add([holder, ring]);
    return { needle: holder.getAt(1) as Phaser.GameObjects.Container, ring };
  });
  function drawRings(): void {
    controls.forEach(({ ring }, i) => {
      ring.clear();
      ring.lineStyle(5, positions[i] === goal[i] ? GOLD : TEAL);
      ring.strokeCircle(0, 0, 83);
    });
  }
  drawRings();
}
