import Phaser from 'phaser';
import { E, GRID_STEPS, N, S, W, type Direction } from '../game/moonWorkshop';
import {
  DIVE_COLUMNS, DIVE_LIMIT, MOSAIC_TARGET, diveReady, diveStep, makeDive, makeMosaic, shiftMosaic, type MosaicMove,
} from '../game/underseaTheatre';
import { BLUE, CREAM, GOLD, INK, NIGHT, PANEL, TEAL, plate } from './moonWorkshopArt';
import { nudge, puzzleButton as button } from './toyPuzzle';
import type { UnderseaPuzzle } from './underseaTheatrePuzzles';

type Graphics = Phaser.GameObjects.Graphics;
const DEEP_TEAL = 0x37536b;

function arrow(g: Graphics, x: number, y: number, direction: Direction, size: number, colour: number): void {
  const [dx, dy] = GRID_STEPS[direction];
  g.lineStyle(Math.max(4, size * 0.37), colour);
  g.lineBetween(x - dx * size, y - dy * size, x + dx * size * 0.27, y + dy * size * 0.27);
  g.fillStyle(colour);
  g.fillTriangle(
    x + dx * size, y + dy * size,
    x - dy * size * 0.57, y + dx * size * 0.57,
    x + dy * size * 0.57, y - dx * size * 0.57,
  );
}

function undoIcon(g: Graphics): void {
  g.lineStyle(6, CREAM);
  g.beginPath(); g.arc(1, 0, 17, -2.95, 1.63); g.strokePath();
  g.fillStyle(CREAM);
  g.fillTriangle(-22, -9, -6, -19, -6, -2);
}

export function planSubmarineDive(p: UnderseaPuzzle): void {
  const layout = makeDive(p.round);
  const x = (cell: number): number => (cell % DIVE_COLUMNS) * 107 - 391;
  const y = (cell: number): number => Math.floor(cell / DIVE_COLUMNS) * 107 - 132;
  const start = layout.indexOf('S');
  const route = [start];
  const commands: Direction[] = [];
  let running = false;
  const tiles = layout.map((mark, i) => {
    const tile = p.scene.add.container(x(i), y(i));
    const face = p.scene.add.graphics();
    tile.add(face);
    if (mark === 'A' || mark === 'B' || mark === 'G') {
      tile.add(p.toy(mark === 'A' ? 6 : mark === 'B' ? 7 : 5, mark === 'G' ? 86 : 56));
    }
    p.overlay.add(tile);
    return face;
  });
  const trail = p.scene.add.graphics();
  const ghost = p.toy(4, 82).setAlpha(0.53);
  const sub = p.toy(4, 89).setPosition(x(start), y(start));
  const queue = p.scene.add.graphics();
  p.overlay.add([trail, ghost, sub, queue]);

  const moves = ([[N, 280, -129], [W, 167, -15], [S, 280, -15], [E, 393, -15]] as const).map(([direction, xx, yy]) => {
    const tile = button(p, xx, yy, 103, 101, () => {
      if (running) return;
      const step = diveStep(layout, route.at(-1)!, direction);
      if (step === undefined || commands.length === DIVE_LIMIT) { nudge(p, tile); return; }
      route.push(step);
      commands.push(direction);
      p.chime(commands.length % 5 + 1);
      redraw();
    });
    const face = p.scene.add.graphics();
    tile.add(face);
    return { direction, face };
  });
  const undo = button(p, 198, 111, 121, 102, () => {
    if (running || commands.length === 0) return;
    commands.pop();
    route.pop();
    p.chime(0);
    redraw();
  });
  const undoFace = p.scene.add.graphics();
  undo.add(undoFace);
  const play = button(p, 365, 111, 121, 102, () => {
    if (running) return;
    if (!diveReady(layout, route)) { nudge(p, play); return; }
    running = true;
    redraw();
    follow(0);
  });
  const playFace = p.scene.add.graphics();
  play.add(playFace);

  function follow(index: number): void {
    if (!p.isOpen()) return;
    const next = route[index + 1];
    if (next === undefined) { p.solved(); return; }
    const direction = commands[index];
    if (direction === E || direction === W) sub.setFlipX(direction === W);
    p.scene.tweens.add({
      targets: sub, x: x(next), y: y(next), duration: 285, ease: 'Sine.inOut',
      onComplete: () => {
        if (!p.isOpen()) return;
        if (layout[next] === 'A' || layout[next] === 'B') p.chime(5);
        follow(index + 1);
      },
    });
  }

  function redraw(): void {
    const last = route.at(-1)!;
    const ready = diveReady(layout, route);
    tiles.forEach((face, i) => {
      const blocked = layout[i] === '#';
      plate(face.clear(), 102, 102, blocked ? NIGHT : DEEP_TEAL,
        i === last ? GOLD : route.includes(i) ? TEAL : BLUE, 20);
      if (blocked) {
        face.fillStyle(0x627995); face.fillEllipse(3, 5, 65, 33);
        face.fillStyle(0x91a3b8); face.fillEllipse(-5, -4, 47, 21);
      }
    });
    trail.clear();
    trail.lineStyle(5, GOLD, 0.57);
    for (let i = 1; i < route.length; i++) {
      const previous = route[i - 1]!;
      const next = route[i]!;
      const [dx, dy] = GRID_STEPS[commands[i - 1]!];
      trail.lineBetween(x(previous) + dx * 40, y(previous) + dy * 40, x(next) - dx * 40, y(next) - dy * 40);
    }
    ghost.setPosition(x(last), y(last)).setVisible(last !== start && !running);
    moves.forEach(({ direction, face }) => {
      const usable = !running && commands.length < DIVE_LIMIT && diveStep(layout, last, direction) !== undefined;
      plate(face.clear(), 100, 97, usable ? DEEP_TEAL : PANEL, usable ? GOLD : BLUE, 23);
      arrow(face, 0, 0, direction, 28, usable ? CREAM : 0x8aa1bb);
    });
    plate(undoFace.clear(), 116, 97, PANEL, BLUE, 24);
    undoIcon(undoFace);
    plate(playFace.clear(), 116, 97, ready ? DEEP_TEAL : PANEL, ready ? GOLD : BLUE, 24);
    playFace.fillStyle(ready ? CREAM : 0x8aa1bb);
    playFace.fillTriangle(-12, -22, 23, 0, -12, 22);
    queue.clear();
    for (let i = 0; i < DIVE_LIMIT; i++) {
      const xx = (i - (DIVE_LIMIT - 1) / 2) * 86;
      queue.fillStyle(commands[i] === undefined ? NIGHT : DEEP_TEAL);
      queue.fillRoundedRect(xx - 33, 176, 66, 59, 16);
      queue.lineStyle(3, i === commands.length ? GOLD : BLUE);
      queue.strokeRoundedRect(xx - 33, 176, 66, 59, 16);
      const command = commands[i];
      if (command !== undefined) arrow(queue, xx, 205, command, 16, CREAM);
    }
  }
  redraw();
}

export function shiftTideMosaic(p: UnderseaPuzzle): void {
  const grid = makeMosaic(p.round);
  const history: MosaicMove[] = [];
  let changing = false;
  const x = (side: number, cell: number): number => (side < 0 ? -260 : 197) + (cell % 3 - 1) * 109;
  const y = (cell: number): number => Math.floor(cell / 3) * 103 - 124;
  const cellFrame = (xx: number, yy: number): Graphics => p.scene.add.graphics().setPosition(xx, yy);
  for (const [i, mark] of MOSAIC_TARGET.entries()) {
    const frame = cellFrame(x(-1, i), y(i));
    plate(frame, 102, 97, DEEP_TEAL, TEAL, 21);
    p.overlay.add([frame, p.toy(mark, 80).setPosition(x(-1, i), y(i))]);
  }
  const tiles = grid.map((mark, i) => {
    const xx = x(1, i);
    const yy = y(i);
    const face = cellFrame(xx, yy);
    const image = p.toy(mark, 80).setPosition(xx, yy);
    p.overlay.add([face, image]);
    return { face, image };
  });

  for (const i of [0, 1, 2]) {
    const row = button(p, 4, y(i * 3), 71, 72, () => apply(['row', i]));
    const column = button(p, x(1, i), -208, 76, 65, () => apply(['column', i]));
    for (const [tile, direction] of [[row, E], [column, S]] as const) {
      const face = p.scene.add.graphics();
      plate(face, 67, 60, DEEP_TEAL, GOLD, 18);
      arrow(face, 0, 0, direction, 18, CREAM);
      tile.add(face);
    }
  }
  const undo = button(p, 197, 198, 108, 79, () => {
    if (changing) return;
    const previous = history.pop();
    if (previous) apply(previous, 2);
  });
  const undoFace = p.scene.add.graphics();
  plate(undoFace, 103, 74, PANEL, BLUE, 22);
  undoIcon(undoFace);
  undo.add(undoFace);

  function apply(move: MosaicMove, step = 1): void {
    if (changing) return;
    changing = true;
    if (step === 1) history.push(move);
    shiftMosaic(grid, move, step);
    redraw();
    p.chime(step === 1 ? move[1] + 1 : 0);
    const moved = tiles.filter((_, i) => (move[0] === 'row' ? Math.floor(i / 3) : i % 3) === move[1]);
    p.scene.tweens.add({
      targets: moved.map(({ image }) => image.setAlpha(0.47)),
      alpha: 1, duration: 210, ease: 'Sine.out',
      onComplete: () => {
        if (!p.isOpen()) return;
        if (grid.every((value, i) => value === MOSAIC_TARGET[i])) p.solved();
        else changing = false;
      },
    });
  }
  function redraw(): void {
    tiles.forEach(({ face, image }, i) => {
      const matched = grid[i] === MOSAIC_TARGET[i];
      plate(face.clear(), 102, 97, matched ? DEEP_TEAL : PANEL, matched ? TEAL : BLUE, 21);
      image.setFrame(grid[i]!);
    });
  }
  redraw();
}
