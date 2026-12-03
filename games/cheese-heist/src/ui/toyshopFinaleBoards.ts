import Phaser from 'phaser';
import { mirrorCell } from '../game/moonWorkshopExtras';
import { gridNeighbors } from '../game/tileGrid';
import { CRATE_GOAL, FINALE_MIRRORS, makeCrate, makeToyTrail, slideCrate } from '../game/toyshopFinale';
import { BLUE, CREAM, GOLD, INK, NIGHT, PANEL, ROSE, TEAL, plate, star } from './moonWorkshopArt';
import { puzzleButton as button, nudge, type ToyPuzzle } from './toyPuzzle';

export interface FinalePuzzle extends ToyPuzzle {
  readonly toy: (frame: number, size: number) => Phaser.GameObjects.Image;
}

export function copyMirror(p: FinalePuzzle): void {
  const model: readonly (number | null)[] = FINALE_MIRRORS[p.round % FINALE_MIRRORS.length]!;
  const mirrored = model.map((_, i) => model[mirrorCell(i)]!);
  const reflection: (number | null)[] = model.map((_, i) => i === 4 ? mirrored[4]! : null);
  const total = model.filter((mark) => mark !== null).length;
  const x = (side: number, i: number): number => side * 199 + (i % 3 - 1) * 92;
  const y = (i: number): number => Math.floor(i / 3) * 89 - 145;
  const divider = p.scene.add.graphics();
  divider.lineStyle(5, TEAL); divider.lineBetween(0, -204, 0, 80);
  for (const yy of [-145, -56, 33]) {
    divider.fillStyle(TEAL);
    divider.fillTriangle(-7, yy - 8, -20, yy, -7, yy + 8);
    divider.fillTriangle(7, yy - 8, 20, yy, 7, yy + 8);
  }
  p.overlay.add(divider);
  let selected = 0;
  let checking = false;
  for (const [i, mark] of model.entries()) {
    const pane = p.scene.add.graphics().setPosition(x(-1, i), y(i));
    plate(pane, 84, 81, 0x36536c, TEAL, 17);
    p.overlay.add(pane);
    if (mark !== null) p.overlay.add(p.toy(mark, 65).setPosition(x(-1, i), y(i)));
  }
  const cells = model.map((_, i) => {
    const slot = button(p, x(1, i), y(i), 88, 85, i === 4 ? undefined : () => {
      if (checking) return;
      reflection[i] = reflection[i] === selected ? null : selected;
      p.chime(reflection[i] === null ? 0 : selected + 1);
      redraw();
      if (reflection.filter((mark) => mark !== null).length !== total) return;
      checking = true;
      if (reflection.every((mark, index) => mark === mirrored[index])) { p.solved(); return; }
      p.chime(-1);
      redraw(true);
      p.scene.time.delayedCall(590, () => {
        if (!p.isOpen()) return;
        reflection.forEach((mark, index) => { if (mark !== mirrored[index]) reflection[index] = null; });
        checking = false;
        redraw();
      });
    });
    const face = p.scene.add.graphics();
    const image = p.toy(0, 65).setFlipX(true);
    slot.add([face, image]);
    return { face, image };
  });
  const palette = [0, 1, 2].map((mark) => {
    const tile = button(p, (mark - 1) * 164, 170, 144, 116, () => {
      if (checking) return;
      selected = mark;
      p.chime(mark + 1);
      redraw();
    });
    const face = p.scene.add.graphics();
    tile.add([face, p.toy(mark, 87).setFlipX(true)]);
    return face;
  });

  function redraw(showWrong = false): void {
    for (const [i, { face, image }] of cells.entries()) {
      const mark = reflection[i]!;
      const wrong = showWrong && mark !== null && mark !== mirrored[i];
      plate(face.clear(), 84, 81, wrong ? 0x754760 : i === 4 ? 0x36536c : PANEL, wrong ? ROSE : i === 4 ? TEAL : BLUE, 17);
      if (mark === null) {
        face.fillStyle(BLUE, 0.62); face.fillCircle(0, 0, 4);
        image.setVisible(false);
      } else image.setFrame(mark).setVisible(true);
    }
    for (const [i, face] of palette.entries()) {
      plate(face.clear(), 138, 108, selected === i ? 0x495b7b : PANEL, selected === i ? GOLD : BLUE, 24);
    }
  }
  redraw();
}

export function runToyTrail(p: FinalePuzzle): void {
  const layout = makeToyTrail(p.round);
  const x = (i: number): number => (i % 4 - 1.5) * 142;
  const y = (i: number): number => Math.floor(i / 4) * 117 - 74;
  const start = layout.indexOf('S');
  const goal = layout.indexOf('G');
  const visited = new Set<number>([start]);
  const collected = new Set<string>();
  const tokens = ['A', 'B'] as const;
  let at = start;
  let moving = false;
  const count = p.scene.add.graphics();
  p.overlay.add(count);
  const model = tokens.map((_, i) => {
    const image = p.toy(i, 66).setPosition((i - 0.5) * 110, -196);
    p.overlay.add(image);
    return image;
  });

  const tiles = layout.map((mark, i) => {
    const tile = button(p, x(i), y(i), 134, 108, () => {
      if (moving) return;
      if (i === goal && collected.size < tokens.length) { nudge(p, tile); return; }
      moving = true;
      at = i;
      visited.add(i);
      if (mark === 'A' || mark === 'B') collected.add(mark);
      p.chime(collected.size + 1);
      redraw();
      p.scene.tweens.add({
        targets: rider, x: x(i), y: y(i), duration: 230, ease: 'Sine.inOut',
        onComplete: () => {
          if (!p.isOpen()) return;
          if (at === goal) p.solved();
          else { moving = false; redraw(); }
        },
      });
    });
    const face = p.scene.add.graphics();
    const image = mark === 'A' || mark === 'B' ? p.toy(mark === 'A' ? 0 : 1, 72)
      : mark === 'G' ? p.toy(7, 81) : undefined;
    tile.add(face);
    if (image) tile.add(image);
    return { tile, face, image };
  });
  const rider = p.toy(6, 90).setPosition(x(start), y(start));
  p.overlay.add(rider);

  function redraw(): void {
    count.clear();
    for (const [i, token] of tokens.entries()) {
      const all = collected.has(token);
      const xx = (i - 0.5) * 110;
      count.fillStyle(PANEL); count.fillCircle(xx, -196, 39);
      count.lineStyle(4, all ? TEAL : GOLD); count.strokeCircle(xx, -196, 37);
      model[i]!.setAlpha(all ? 1 : 0.48);
    }
    const adjacent = gridNeighbors(at, 4, layout.length);
    for (const [i, { tile, face, image }] of tiles.entries()) {
      const mark = layout[i]!;
      const active = !moving && adjacent.includes(i) && mark !== '#';
      plate(face.clear(), 130, 105, mark === '#' ? NIGHT : PANEL, active ? GOLD : visited.has(i) ? TEAL : 0x69789d, 25);
      if (mark === '#') {
        face.fillStyle(0x69748e);
        face.fillRoundedRect(-36, -21, 72, 43, 13);
        face.lineStyle(4, 0xa2abc1); face.lineBetween(-25, -12, 21, -12);
      }
      if (i === goal && collected.size < tokens.length) image?.setAlpha(0.38);
      else if (image) image.setVisible(!collected.has(mark)).setAlpha(1);
      if (active) tile.setInteractive({ useHandCursor: true });
      else tile.disableInteractive();
    }
  }
  redraw();
}

export function slidePictureCrate(p: FinalePuzzle): void {
  const pieces = makeCrate(p.round);
  const frames = [0, 1, 2, 4, 6] as const;
  const x = (side: number, cell: number): number => side * 226 + (cell % 3 - 1) * 109;
  const y = (cell: number): number => Math.floor(cell / 3) * 115 - 100;
  let moving = false;

  for (const [i, mark] of CRATE_GOAL.entries()) {
    const face = p.scene.add.graphics().setPosition(x(-1, i), y(i));
    plate(face, 102, 106, mark === null ? NIGHT : 0x36536c, TEAL, 19);
    p.overlay.add(face);
    if (mark !== null) p.overlay.add(p.toy(frames[mark]!, 79).setPosition(x(-1, i), y(i)));
  }
  const arrow = p.scene.add.graphics();
  arrow.fillStyle(CREAM, 0.9); arrow.fillTriangle(-15, -61, 17, -43, -15, -25);
  p.overlay.add(arrow);
  const slots = pieces.map((_, i) => {
    const target = button(p, x(1, i), y(i), 104, 108, () => {
      if (moving) return;
      const from = pieces[i];
      const empty = pieces.indexOf(null);
      if (from == null || !slideCrate(pieces, i)) { nudge(p, target); return; }
      slots[i]!.image.setVisible(false);
      const token = p.toy(frames[from]!, 79).setPosition(x(1, i), y(i));
      p.overlay.add(token);
      moving = true;
      p.chime(1);
      p.scene.tweens.add({
        targets: token, x: x(1, empty), y: y(empty), duration: 180, ease: 'Sine.out',
        onComplete: () => {
          if (!p.isOpen()) return;
          token.destroy();
          moving = false;
          redraw();
          if (!pieces.every((item, index) => item === CRATE_GOAL[index])) return;
          moving = true;
          p.solved();
        },
      });
    });
    const face = p.scene.add.graphics();
    const image = p.toy(0, 79);
    target.add([face, image]);
    return { face, image };
  });
  const reset = button(p, 226, 165, 102, 97, () => {
    if (moving) return;
    pieces.splice(0, pieces.length, ...makeCrate(p.round));
    p.chime(0);
    redraw();
  });
  const replay = p.scene.add.graphics();
  replay.fillStyle(CREAM); replay.fillCircle(0, 0, 43);
  replay.lineStyle(6, INK); replay.beginPath(); replay.arc(0, 0, 21, -0.5, 4.7); replay.strokePath();
  replay.fillStyle(INK); replay.fillTriangle(-14, -25, 6, -22, -6, -10);
  reset.add(replay);

  function redraw(): void {
    const active = gridNeighbors(pieces.indexOf(null), 3, pieces.length);
    for (const [i, { face, image }] of slots.entries()) {
      const mark = pieces[i]!;
      plate(face.clear(), 102, 106, mark === null ? NIGHT : PANEL, active.includes(i) ? GOLD : BLUE, 19);
      image.setVisible(mark !== null);
      if (mark !== null) image.setFrame(frames[mark]!);
    }
  }
  redraw();
}
