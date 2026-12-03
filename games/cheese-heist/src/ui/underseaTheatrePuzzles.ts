import Phaser from 'phaser';
import { FINALE_LIGHT_WIRING } from '../game/toyshopFinale';
import { UNDERSEA_ROUNDS, pearlTotal, reefGoals, turnCompass } from '../game/underseaTheatre';
import { linkedDialsPuzzle } from './linkedDialsPuzzle';
import { addMelodyControls } from './melodyPuzzle';
import { BLUE, CREAM, GOLD, NIGHT, PANEL, TEAL, plate } from './moonWorkshopArt';
import { lightPuzzle } from './toyLightPuzzle';
import { nudge, puzzleButton as button, type ToyPuzzle } from './toyPuzzle';
import { planSubmarineDive, shiftTideMosaic } from './underseaTheatreBoards';

export interface UnderseaPuzzle extends ToyPuzzle {
  readonly toy: (frame: number, size: number) => Phaser.GameObjects.Image;
}

export const UNDERSEA_PUZZLES = {
  shells: matchShellPairs,
  pearls: sortPearls,
  echo: playOctopusEcho,
  ribbons: mendKelpRibbons,
  dive: planSubmarineDive,
  mosaic: shiftTideMosaic,
  lights: lightLanternfish,
  compass: turnCompassChest,
};
export type UnderseaStation = keyof typeof UNDERSEA_PUZZLES;
const DEEP_TEAL = 0x32566b;
const ROW_X = [-312, -104, 104, 312] as const;

function matchShellPairs(p: UnderseaPuzzle): void {
  const { shells } = UNDERSEA_ROUNDS[p.round % UNDERSEA_ROUNDS.length]!;
  const matched = new Set<number>();
  const open: number[] = [];
  let watching = true;
  const tiles = shells.map((mark, i) => {
    const tile = button(p, ROW_X[i % 4]!, Math.floor(i / 4) * 211 - 104, 183, 166, () => {
      if (watching || open.length === 2 || open.includes(i) || matched.has(i)) return;
      open.push(i);
      p.chime(mark + 1);
      repaint();
      if (open.length !== 2) return;
      const [a, b] = open as [number, number];
      p.scene.time.delayedCall(shells[a] === shells[b] ? 330 : 730, () => {
        if (!p.isOpen()) return;
        if (shells[a] === shells[b]) {
          matched.add(a); matched.add(b);
          p.chime(5);
        }
        open.length = 0;
        repaint();
        if (matched.size === shells.length) p.solved();
      });
    });
    const face = p.scene.add.graphics();
    const image = p.toy(mark, 133);
    tile.add([face, image]);
    return { tile, face, image };
  });
  function repaint(): void {
    for (const [i, { tile, face, image }] of tiles.entries()) {
      const solved = matched.has(i);
      const revealed = watching || solved || open.includes(i);
      plate(face.clear(), 179, 161, revealed ? DEEP_TEAL : PANEL, solved ? TEAL : revealed ? GOLD : BLUE, 28);
      image.setVisible(revealed);
      if (!revealed) {
        face.lineStyle(4, BLUE, 0.65);
        face.strokeCircle(0, 0, 34);
        face.strokeCircle(0, 0, 25);
        face.fillStyle(CREAM, 0.68);
        face.fillCircle(-10, -12, 4);
      }
      if (!watching && !solved) tile.setInteractive({ useHandCursor: true });
      else tile.disableInteractive();
    }
  }
  repaint();
  p.scene.time.delayedCall(1500, () => {
    if (!p.isOpen()) return;
    watching = false;
    repaint();
  });
}

function addPearls(
  p: UnderseaPuzzle, parent: Phaser.GameObjects.Container, counts: readonly number[], size: number,
  opacity = 1,
): void {
  counts.forEach((amount, colour) => {
    for (let i = 0; i < amount; i++) {
      parent.add(p.toy(6 + colour, size).setAlpha(opacity).setPosition(
        (i - (amount - 1) / 2) * size, (colour - 0.5) * size * 1.13,
      ));
    }
  });
}

function sortPearls(p: UnderseaPuzzle): void {
  const { pearlGoal, pearls } = UNDERSEA_ROUNDS[p.round % UNDERSEA_ROUNDS.length]!;
  const selected = new Set<number>();
  let checking = false;
  const layouts = [-219, 219].map((x) => {
    const frame = p.scene.add.graphics().setPosition(x, -96);
    const figures = p.scene.add.container(x, -96);
    p.overlay.add([frame, figures]);
    return { frame, figures };
  });
  addPearls(p, layouts[0]!.figures, pearlGoal, 52);
  const arrow = p.scene.add.graphics().setPosition(0, -96);
  arrow.fillStyle(CREAM);
  arrow.fillRoundedRect(-21, -5, 32, 10, 5);
  arrow.fillTriangle(10, -14, 26, 0, 10, 14);
  p.overlay.add(arrow);
  const trays = pearls.map((group, i) => {
    const tile = button(p, ROW_X[i]!, 144, 178, 149, () => {
      if (checking) return;
      if (!selected.delete(i)) selected.add(i);
      const amount = repaint();
      p.chime(i + 1);
      if (selected.size !== 2) return;
      checking = true;
      if (amount.every((count, colour) => count === pearlGoal[colour])) { p.solved(); return; }
      p.chime(-1);
      p.scene.time.delayedCall(700, () => {
        if (!p.isOpen()) return;
        checking = false;
        selected.clear();
        repaint();
      });
    });
    const face = p.scene.add.graphics();
    tile.add(face);
    addPearls(p, tile, group, 42);
    return face;
  });
  function repaint(): readonly number[] {
    const amount = pearlTotal(pearls, selected);
    for (const [i, { frame }] of layouts.entries()) {
      plate(frame.clear(), 344, 178, DEEP_TEAL, i === 0 ? GOLD : TEAL, 35);
      frame.lineStyle(3, CREAM, 0.24);
      frame.lineBetween(-145, 0, 145, 0);
    }
    layouts[1]!.figures.removeAll(true);
    addPearls(p, layouts[1]!.figures, selected.size ? amount : pearlGoal, 52, selected.size ? 1 : 0.24);
    trays.forEach((face, i) => {
      plate(face.clear(), 174, 143, selected.has(i) ? DEEP_TEAL : PANEL, selected.has(i) ? GOLD : BLUE, 25);
    });
    return amount;
  }
  repaint();
}

function playOctopusEcho(p: UnderseaPuzzle): void {
  const { echo } = UNDERSEA_ROUNDS[p.round % UNDERSEA_ROUNDS.length]!;
  const pictures = ROW_X.map((_, i) => p.toy(i, 163));
  const buttons = ROW_X.map((x, i) => {
    const tile = button(p, x, 94, 183, 187);
    tile.add(pictures[i]!);
    return tile;
  });
  addMelodyControls(p.scene, p.overlay, {
    sequence: echo,
    buttons,
    colours: [0x9fe0ca, 0xf6a7a6, 0xffc56a, 0xcbaff0],
    makeMark: (note) => p.toy(note, 66),
    isOpen: p.isOpen,
    onSolved: p.solved,
    onNote: (note) => {
      const picture = pictures[note]!;
      p.chime(note + 1);
      p.scene.tweens.killTweensOf(picture);
      picture.setY(0);
      p.scene.tweens.add({ targets: picture, y: -19, duration: 130, yoyo: true, ease: 'Sine.out' });
    },
  });
}

function mendKelpRibbons(p: UnderseaPuzzle): void {
  const { ribbons, gaps } = UNDERSEA_ROUNDS[p.round % UNDERSEA_ROUNDS.length]!;
  const x = (column: number): number => (column - 3.5) * 109;
  const y = (row: number): number => row * 113 - 137;
  const empty = gaps.map((column, i) => column + (i >= 2 ? 8 : 0));
  const filled = new Set<number>();
  let selected = empty[0]!;
  const marks = ribbons.flatMap((pattern) => [...pattern, ...pattern]);
  const cords = p.scene.add.graphics();
  for (const yy of [y(0), y(1)]) {
    cords.lineStyle(8, 0x65a299, 0.8);
    cords.lineBetween(-435, yy, 435, yy);
    cords.fillStyle(CREAM);
    cords.fillTriangle(-7, yy - 10, 9, yy, -7, yy + 10);
  }
  p.overlay.add(cords);
  const slots = marks.map((mark, i) => {
    const tile = button(p, x(i % 8), y(Math.floor(i / 8)), 93, 93, () => {
      selected = i;
      p.chime(0);
      repaint();
    });
    const face = p.scene.add.graphics();
    const image = p.toy(mark, 77);
    tile.add([face, image]);
    return { tile, face, image };
  });
  const choices = [0, 1, 2].map((mark) => {
    const tile = button(p, (mark - 1) * 190, 156, 155, 128, () => {
      if (mark !== marks[selected]) { nudge(p, tile); return; }
      filled.add(selected);
      p.chime(filled.size + 1);
      selected = empty.find((cell) => !filled.has(cell)) ?? selected;
      repaint();
      if (filled.size !== empty.length) return;
      choices.forEach((piece) => piece.disableInteractive());
      p.solved();
    });
    const face = p.scene.add.graphics();
    plate(face, 151, 124, DEEP_TEAL, TEAL, 25);
    tile.add([face, p.toy(mark, 104)]);
    return tile;
  });
  function repaint(): void {
    slots.forEach(({ tile, face, image }, i) => {
      const missing = empty.includes(i) && !filled.has(i);
      plate(face.clear(), 91, 91, missing && selected === i ? DEEP_TEAL : PANEL,
        missing && selected === i ? GOLD : missing ? BLUE : TEAL, 19);
      image.setVisible(!missing);
      if (missing) {
        face.lineStyle(4, selected === i ? CREAM : BLUE);
        face.strokeCircle(0, 0, 24);
        tile.setInteractive({ useHandCursor: true });
      } else tile.disableInteractive();
    });
  }
  repaint();
}

function lightLanternfish(p: UnderseaPuzzle): void {
  const [first, second] = reefGoals(p.round, FINALE_LIGHT_WIRING);
  lightPuzzle(p, 6, FINALE_LIGHT_WIRING, first, () => p.toy(5, 117), second);
}

function turnCompassChest(p: UnderseaPuzzle): void {
  const { dials } = UNDERSEA_ROUNDS[p.round % UNDERSEA_ROUNDS.length]!;
  linkedDialsPuzzle(p, dials, () => p.toy(2, 114), turnCompass, true);
}
