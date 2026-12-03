import Phaser from 'phaser';
import {
  GEARBOXES, LANTERN_COUNT, LANTERN_ROUNDS, MAIL_ROUNDS, MIRRORS, TRAY_HEIGHT, TRAY_WIDTH,
  fitsTray, lanternsSolved, litLanterns, mailMark, mailMatches, mirrorCell, mirrorMatches, trayCells,
  type Cell, type MirrorMark, type WorkshopExtra,
} from '../game/moonWorkshopExtras';
import { BLUE, CREAM, GOLD, INK, NIGHT, PANEL, ROSE, TEAL, feltCharm, lantern, plate, star } from './moonWorkshopArt';

type Container = Phaser.GameObjects.Container;
type Graphics = Phaser.GameObjects.Graphics;
const SELECTED = 0x4c587e;
const WRONG = 0x754760;

interface Puzzle {
  readonly scene: Phaser.Scene;
  readonly overlay: Container;
  readonly round: number;
  readonly isOpen: () => boolean;
  readonly chime: (step: number) => void;
  readonly solved: (pause?: number) => void;
}

export function openWorkshopExtra(station: WorkshopExtra, puzzle: Puzzle): void {
  if (station === 'mirror') mirror(puzzle);
  else if (station === 'mail') mail(puzzle);
  else if (station === 'gearbox') gearbox(puzzle);
  else lanterns(puzzle);
}

function button(p: Puzzle, x: number, y: number, width: number, height: number, tap?: () => void): Container {
  const object = p.scene.add.container(x, y).setSize(width, height).setInteractive({ useHandCursor: true });
  object.add(p.scene.add.graphics());
  p.overlay.add(object);
  if (tap) object.on('pointerdown', () => { if (p.isOpen()) tap(); });
  return object;
}

function face(button: Container): Graphics { return button.first as Graphics; }

function after(p: Puzzle, delay: number, action: () => void): void {
  p.scene.time.delayedCall(delay, () => { if (p.isOpen()) action(); });
}

function nudge(p: Puzzle, target: Container): void {
  p.chime(-1);
  p.scene.tweens.killTweensOf(target);
  target.setScale(1);
  p.scene.tweens.add({ targets: target, scale: 0.9, duration: 110, yoyo: true });
}

function mirror(p: Puzzle): void {
  const { model, etched } = MIRRORS[p.round % MIRRORS.length]!;
  const reflection: MirrorMark[] = Array.from({ length: 9 }, () => null);
  const fixed = new Set(etched.map(mirrorCell));
  for (const i of etched) reflection[mirrorCell(i)] = model[i]!;
  const editsToCheck = model.filter((mark) => mark !== null).length - fixed.size;
  let selected: 0 | 1 = 1;
  let checking = false;
  const guides = p.scene.add.graphics();
  const x = (side: number, i: number): number => side * 177 + (i % 3 - 1) * 92;
  const y = (i: number): number => (Math.floor(i / 3) - 1) * 92 - 29;
  guides.fillStyle(0x1a294c);
  for (const side of [-1, 1]) guides.fillRoundedRect(side * 177 - 146, -175, 292, 292, 27);
  guides.lineStyle(3, BLUE, 0.57);
  for (const side of [-1, 1]) guides.strokeRoundedRect(side * 177 - 146, -175, 292, 292, 27);
  guides.lineStyle(4, TEAL, 0.94); guides.lineBetween(0, -184, 0, 131);
  for (const yy of [-121, -29, 63]) {
    guides.fillStyle(TEAL); guides.fillTriangle(-5, yy - 8, -16, yy, -5, yy + 8); guides.fillTriangle(5, yy - 8, 16, yy, 5, yy + 8);
  }
  p.overlay.add(guides);
  const cells = model.map((_, i) => button(p, x(1, i), y(i), 86, 86, () => {
    if (checking || fixed.has(i)) return;
    reflection[i] = reflection[i] === selected ? null : selected;
    p.chime(reflection[i] === null ? 0 : 1 + selected);
    draw();
    const filled = reflection.filter((mark, id) => mark !== null && !fixed.has(id)).length;
    if (filled < editsToCheck) return;
    checking = true;
    if (mirrorMatches(model, reflection)) p.solved();
    else {
      p.chime(-1);
      draw(true);
      after(p, 650, () => {
        reflection.forEach((value, id) => { if (value !== model[mirrorCell(id)]) reflection[id] = null; });
        checking = false;
        draw();
      });
    }
  }));
  fixed.forEach((id) => cells[id]!.disableInteractive());
  const reflectedCharms = cells.map((cell) => {
    const image = feltCharm(p.scene, 0, 56).setFlipX(true);
    cell.add(image);
    return image;
  });
  const palettes = ([0, 1] as const).map((mark) => {
    const tile = button(p, (mark - 0.5) * 170, 190, 133, 101, () => {
      if (checking) return;
      selected = mark;
      p.chime(1);
      draw();
    });
    tile.add(feltCharm(p.scene, mark, 72).setFlipX(true));
    return tile;
  });
  model.forEach((mark, i) => {
    const px = x(-1, i);
    const py = y(i);
    const g = p.scene.add.graphics().setPosition(px, py);
    pane(g, mark, false, false);
    p.overlay.add(g);
    if (mark !== null) p.overlay.add(feltCharm(p.scene, mark, 56).setPosition(px, py));
  });
  function pane(g: Graphics, mark: MirrorMark, editable: boolean, wrong: boolean): void {
    const fill = wrong ? WRONG : editable ? PANEL : 0x36536c;
    plate(g, 78, 78, fill, wrong ? ROSE : editable ? 0x7897bd : TEAL, 17);
    if (mark === null && editable) { g.fillStyle(BLUE, 0.55); g.fillCircle(0, 0, 4); }
  }
  function draw(wrong = false): void {
    for (const [i, cell] of cells.entries()) {
      const mark = reflection[i]!;
      pane(face(cell).clear(), mark, !fixed.has(i), wrong && mark !== null && mark !== model[mirrorCell(i)]);
      reflectedCharms[i]!.setFrame(mark ?? 0).setVisible(mark !== null);
    }
    for (const [i, tile] of palettes.entries()) {
      const fill = selected === i ? SELECTED : PANEL;
      const g = face(tile).clear();
      plate(g, 128, 95, fill, selected === i ? GOLD : BLUE);
    }
  }
  draw();
}

function mail(p: Puzzle): void {
  const { doors, parcels } = MAIL_ROUNDS[p.round % MAIL_ROUNDS.length]!;
  const delivered = new Set<number>();
  const x = (i: number): number => (i - 1.5) * 212;
  let selected = 0;
  const drawStamp = (g: Graphics, mark: number, y: number): void => {
    const { color, symbol } = mailMark(mark);
    g.fillStyle(color === 0 ? TEAL : ROSE); g.fillRoundedRect(-45, y - 28, 90, 56, 13);
    g.fillStyle(NIGHT, 0.8);
    if (color === 0) {
      for (const side of [-1, 1]) for (const yy of [-11, 0, 11]) g.fillCircle(side * 34, y + yy, 2.6);
    } else {
      g.lineStyle(2, NIGHT, 0.8);
      for (const side of [-1, 1]) for (const yy of [-11, 0, 11]) g.lineBetween(side * 34 - 4, y + yy + 3, side * 34 + 4, y + yy - 3);
    }
    if (symbol === 0) star(g, 0, y, 23, INK);
    else {
      g.fillStyle(INK); g.fillCircle(0, y, 14);
      g.lineStyle(4, INK); g.strokeEllipse(0, y, 44, 13);
    }
  };
  const doorButtons = doors.map((wanted, i) => {
    const target = button(p, x(i), -58, 158, 194, () => {
      const parcel = parcels[selected];
      if (parcel === undefined || delivered.has(parcel) || delivered.has(wanted)) return;
      if (!mailMatches(parcel, wanted)) { nudge(p, target); return; }
      const moving = bags[selected]!;
      delivered.add(parcel);
      moving.disableInteractive(); target.disableInteractive();
      p.chime(3);
      p.overlay.bringToTop(moving);
      p.scene.tweens.add({ targets: moving, y: -41, x: target.x, scale: 0.35, alpha: 0, duration: 380, ease: 'Sine.inOut' });
      selected = parcels.findIndex((mark) => !delivered.has(mark));
      draw();
      if (delivered.size === doors.length) p.solved(530);
    });
    return target;
  });
  const bags = parcels.map((mark, i) => button(p, x(i), 141, 160, 112, () => {
    if (delivered.has(mark)) return;
    selected = i;
    p.chime(1);
    draw();
  }));
  function draw(): void {
    doorButtons.forEach((door, i) => {
      const wanted = doors[i]!;
      const placed = delivered.has(wanted);
      const g = face(door).clear();
      plate(g, 151, 185, placed ? 0x355265 : PANEL, placed ? TEAL : 0xa28487, 53);
      drawStamp(g, wanted, -44);
      g.fillStyle(NIGHT); g.fillRoundedRect(-37, 4, 74, 11, 5); g.fillCircle(44, 38, 6);
      if (placed) {
        g.lineStyle(7, TEAL); g.lineBetween(-19, 40, -5, 54); g.lineBetween(-5, 54, 22, 24);
      } else {
        g.lineStyle(3, GOLD, 0.72); g.strokeRoundedRect(-47, -3, 94, 24, 8);
      }
    });
    bags.forEach((bag, i) => {
      const mark = parcels[i]!;
      if (delivered.has(mark)) return;
      const g = face(bag).clear();
      if (i === selected) plate(g, 158, 113, SELECTED, GOLD, 22);
      g.fillStyle(0x916858); g.fillRoundedRect(-64, -42, 128, 84, 15);
      g.lineStyle(4, 0xcda377); g.strokeRoundedRect(-64, -42, 128, 84, 15);
      g.lineBetween(-57, -38, -7, 5); g.lineBetween(57, -38, 7, 5);
      drawStamp(g, mark, 8);
    });
  }
  draw();
}

function gearbox(p: Puzzle): void {
  const pieces = GEARBOXES[p.round % GEARBOXES.length]!;
  const placed: Array<Cell | undefined> = pieces.map(() => undefined);
  const colors = [BLUE, GOLD, TEAL] as const;
  const step = 101;
  const left = -29;
  const top = -144;
  const rackX = -293;
  const rackY = (i: number): number => (i - 1) * 140 + 30;
  let dragging = -1;
  let complete = false;
  const board = p.scene.add.graphics();
  p.overlay.add(board);
  const shapeSize = pieces.map((piece) => ({
    wide: Math.max(...piece.map(([x]) => x)) + 1,
    high: Math.max(...piece.map(([, y]) => y)) + 1,
  }));
  const center = (i: number, [x, y]: Cell): Cell => {
    const { wide, high } = shapeSize[i]!;
    return [left + (x + (wide - 1) / 2) * step, top + (y + (high - 1) / 2) * step];
  };
  const anchor = (piece: Container, i: number): Cell => {
    const [x0, y0] = center(i, [0, 0]);
    return [Math.round((piece.x - x0) / step), Math.round((piece.y - y0) / step)];
  };
  const occupants = (moving: number): Cell[] => placed.flatMap((position, i) => position && i !== moving ? trayCells(pieces[i]!, position) : []);
  const drawShape = (g: Graphics, i: number, fill: number, alpha = 1): void => {
    const { wide, high } = shapeSize[i]!;
    const shape = pieces[i]!;
    for (const [dx, dy] of shape) {
      const x = (dx - (wide - 1) / 2) * step;
      const y = (dy - (high - 1) / 2) * step;
      g.fillStyle(fill, alpha); g.fillRoundedRect(x - 47, y - 47, 94, 94, 15);
      if (shape.some(([a, b]) => a === dx + 1 && b === dy)) g.fillRect(x + 33, y - 29, 35, 58);
      if (shape.some(([a, b]) => a === dx && b === dy + 1)) g.fillRect(x - 29, y + 33, 58, 35);
    }
    for (const [dx, dy] of shape) {
      const x = (dx - (wide - 1) / 2) * step;
      const y = (dy - (high - 1) / 2) * step;
      g.fillStyle(NIGHT, alpha * 0.16); g.fillCircle(x, y, 11);
      g.fillStyle(CREAM, alpha * 0.55); g.fillCircle(x - 2, y - 2, 4);
    }
  };
  const racks = pieces.map((_, i) => button(p, rackX, rackY(i), 220, 126, () => {
    if (dragging !== -1 || complete || !placed[i]) return;
    home(i);
    p.chime(0);
  }));
  const blocks = pieces.map((_, i) => {
    const { wide, high } = shapeSize[i]!;
    const block = button(p, rackX, rackY(i), wide * step + 14, high * step + 14).setScale(0.38);
    drawShape(face(block), i, colors[i]!);
    p.scene.input.setDraggable(block);
    block.on('dragstart', () => {
      if (!p.isOpen() || dragging !== -1 || placed[i] || complete) return;
      dragging = i;
      p.overlay.bringToTop(block);
      block.setScale(1);
      p.chime(1);
    });
    block.on('drag', (_pointer: Phaser.Input.Pointer, x: number, y: number) => {
      if (!p.isOpen() || dragging !== i) return;
      block.setPosition(x, y);
      drawBoard(anchor(block, i), i);
    });
    block.on('dragend', () => {
      if (!p.isOpen() || dragging !== i) return;
      dragging = -1;
      const position = anchor(block, i);
      if (!fitsTray(pieces[i]!, position, occupants(i))) {
        home(i);
        p.chime(-1);
        return;
      }
      placed[i] = position;
      block.setPosition(...center(i, position)).disableInteractive();
      p.chime(3);
      drawRacks(); drawBoard();
      if (placed.every((cell) => cell !== undefined)) {
        complete = true;
        racks.forEach((rack) => rack.disableInteractive());
        p.solved(570);
      }
    });
    return block;
  });
  function home(i: number): void {
    placed[i] = undefined;
    blocks[i]!.setScale(0.38).setPosition(rackX, rackY(i)).setInteractive({ useHandCursor: true });
    drawRacks(); drawBoard();
  }
  function drawRacks(): void {
    racks.forEach((rack, i) => {
      const g = face(rack).clear();
      const fill = placed[i] ? NIGHT : PANEL;
      plate(g, 213, 122, fill, colors[i]!);
      if (placed[i]) {
        g.save(); g.scaleCanvas(0.37, 0.37); drawShape(g, i, colors[i]!, 0.29); g.restore();
        g.fillStyle(colors[i]!); g.fillCircle(75, 0, 19);
        g.lineStyle(4, INK); g.beginPath(); g.arc(75, 0, 9, -0.5, 4.1); g.strokePath();
        g.fillStyle(INK); g.fillTriangle(66, -13, 77, -9, 69, -4);
      }
    });
  }
  function drawBoard(position?: Cell, moving?: number): void {
    board.clear();
    board.fillStyle(0x161f3d); board.fillRoundedRect(left - 61, top - 61, TRAY_WIDTH * step + 22, TRAY_HEIGHT * step + 22, 30);
    board.lineStyle(4, BLUE); board.strokeRoundedRect(left - 61, top - 61, TRAY_WIDTH * step + 22, TRAY_HEIGHT * step + 22, 30);
    for (let y = 0; y < TRAY_HEIGHT; y++) for (let x = 0; x < TRAY_WIDTH; x++) {
      board.fillStyle(0x2a3a5c); board.fillRoundedRect(left + x * step - 47, top + y * step - 47, 94, 94, 16);
    }
    if (position && moving !== undefined && fitsTray(pieces[moving]!, position, occupants(moving))) {
      board.lineStyle(5, colors[moving]!);
      for (const [x, y] of trayCells(pieces[moving]!, position)) board.strokeRoundedRect(left + x * step - 49, top + y * step - 49, 98, 98, 16);
    }
    board.fillStyle(CREAM, 0.9); board.fillTriangle(-158, -67, -135, -55, -158, -43);
  }
  drawRacks(); drawBoard();
}

function lanterns(p: Puzzle): void {
  const wiring = LANTERN_ROUNDS[p.round % LANTERN_ROUNDS.length]!;
  const colors = [ROSE, GOLD, TEAL, BLUE, 0xc9a8ff] as const;
  let selected: number[] = [];
  let done = false;
  const lights = p.scene.add.graphics();
  p.overlay.add(lights);
  const switches = wiring.map((_, i) => button(p, (i - 1.5) * 214, 143, 192, 154, () => {
    if (done) return;
    selected = selected.includes(i) ? selected.filter((item) => item !== i) : [...selected.slice(-1), i];
    p.chime(selected.length + 1);
    draw();
    if (lanternsSolved(wiring, selected)) { done = true; p.solved(650); }
  }));
  function draw(): void {
    lights.clear();
    const on = litLanterns(wiring, selected);
    lights.lineStyle(4, 0x6d80a0); lights.lineBetween(-359, -183, 359, -183);
    for (let i = 0; i < LANTERN_COUNT; i++) {
      const x = (i - 2) * 164;
      lights.lineStyle(3, 0x8c9fb8); lights.lineBetween(x, -183, x, -152);
      lantern(lights, x, -98, colors[i]!, on.has(i), 1.53);
    }
    for (let index = 0; index < 2; index++) {
      const x = (index - 0.5) * 55;
      const active = selected.length > index;
      lights.fillStyle(active ? GOLD : PANEL); lights.fillCircle(x, 6, 18);
      lights.lineStyle(3, active ? CREAM : 0x8197b7); lights.strokeCircle(x, 6, 17);
      if (active) star(lights, x, 6, 10, INK);
    }
    switches.forEach((handle, i) => {
      const active = selected.includes(i);
      const g = face(handle).clear();
      plate(g, 190, 151, active ? SELECTED : PANEL, active ? GOLD : BLUE);
      g.fillStyle(NIGHT); g.fillRoundedRect(-44, 0, 88, 43, 21);
      g.fillStyle(active ? GOLD : 0x7d93ad); g.fillCircle(active ? 22 : -22, 21, 17);
      g.fillStyle(CREAM, 0.64); g.fillCircle(active ? 20 : -24, 18, 5);
      for (const [id, color] of colors.entries()) {
        const x = (id - 2) * 30;
        const wired = (wiring[i] as readonly number[]).includes(id);
        g.fillStyle(wired ? color : NIGHT); g.fillCircle(x, -30, 11);
        g.lineStyle(2, wired ? CREAM : 0x617897); g.strokeCircle(x, -30, 10);
      }
    });
  }
  draw();
}
