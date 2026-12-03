import Phaser from 'phaser';
import { GRID_STEPS, makeTrack, rotatePorts, traceTrack, type Ports } from '../game/moonWorkshop';
import { GARDEN_LIGHT_TARGET, GARDEN_LIGHT_WIRING, GARDEN_RIBBONS } from '../game/windUpGarden';
import { gardenToy } from './gardenToyArt';
import { BLUE, CREAM, GOLD, NIGHT, PANEL, TEAL, plate, star } from './moonWorkshopArt';
import { lightPuzzle } from './toyLightPuzzle';
import { nudge, puzzleButton as button, type ToyPuzzle } from './toyPuzzle';

const MOSS = 0x344d56;
const SAGE = 0x83a88f;

export function matchLadybugs(p: ToyPuzzle): void {
  const order = [0, 3, 1, 2].map((mark) => (mark + p.round) % 4);
  const source = [order[2]!, order[0]!, order[3]!, order[1]!];
  const filled = new Set<number>();
  const x = (i: number): number => (i - 1.5) * 214;
  let selection: number | undefined;

  function addTag(tile: Phaser.GameObjects.Container, mark: number): Phaser.GameObjects.Graphics {
    const face = p.scene.add.graphics();
    const stamp = p.scene.add.graphics();
    const dots = mark < 2 ? [-18, 18] : [-26, 0, 26];
    stamp.fillStyle(CREAM);
    for (const dx of dots) stamp.fillCircle(dx, 37, 6);
    tile.add([face, gardenToy(p.scene, mark % 2 === 0 ? 1 : 3, 86).setY(-15), stamp]);
    return face;
  }

  const slots = order.map((mark, i) => {
    const tile = button(p, x(i), -93, 185, 143, () => {
      if (selection === undefined) { nudge(p, tile); return; }
      if (source[selection] !== mark) { nudge(p, tile); return; }
      const tag = tags[selection]!;
      tag.tile.disableInteractive().setVisible(false);
      tile.disableInteractive();
      filled.add(i);
      selection = undefined;
      p.chime(filled.size);
      redraw();
      if (filled.size === order.length) p.solved();
    });
    const face = addTag(tile, mark);
    return { tile, face };
  });
  const tags = source.map((mark, i) => {
    const tile = button(p, x(i), 129, 185, 143, () => {
      selection = i;
      p.chime(1);
      redraw();
    });
    const face = addTag(tile, mark);
    return { tile, face };
  });
  const border = p.scene.add.graphics();
  border.lineStyle(4, SAGE, 0.68); border.lineBetween(-416, 15, 416, 15);
  p.overlay.add(border);

  function redraw(): void {
    for (const [i, { face }] of slots.entries()) {
      plate(face.clear(), 181, 139, filled.has(i) ? MOSS : PANEL, filled.has(i) ? TEAL : SAGE, 25);
      if (filled.has(i)) star(face, 66, -45, 17, GOLD);
    }
    for (const [i, { face }] of tags.entries()) {
      plate(face.clear(), 181, 139, selection === i ? MOSS : PANEL, selection === i ? GOLD : BLUE, 25);
    }
  }
  redraw();
}

export function restoreSeedRibbon(p: ToyPuzzle): void {
  const { pattern, gaps } = GARDEN_RIBBONS[p.round % GARDEN_RIBBONS.length]!;
  const empty: readonly number[] = gaps;
  const filled = new Set<number>();
  let selected: number = gaps[0]!;
  const x = (i: number): number => (i - 4.5) * 91;
  const y = -44;
  const ribbon = p.scene.add.graphics();
  ribbon.lineStyle(11, 0xad785f); ribbon.lineBetween(-432, y, 432, y);
  p.overlay.add(ribbon);
  const snail = gardenToy(p.scene, 9, 111).setPosition(x(0), -166);
  p.overlay.add(snail);
  const slots = Array.from({ length: 10 }, (_, i) => {
    const tile = button(p, x(i), y, 85, 94, () => {
      selected = i;
      p.chime(0);
      redraw();
    });
    const face = p.scene.add.graphics();
    const image = gardenToy(p.scene, pattern[i % pattern.length]!, 70);
    tile.add([face, image]);
    return { tile, face, image };
  });
  const choices = [1, 2, 3].map((flower) => {
    const tile = button(p, (flower - 2) * 183, 142, 150, 128, () => {
      if (flower !== pattern[selected % pattern.length]) { nudge(p, tile); return; }
      filled.add(selected);
      p.chime(filled.size + 1);
      selected = gaps.find((gap) => !filled.has(gap)) ?? selected;
      redraw();
      if (filled.size === gaps.length) {
        choices.forEach((choice) => choice.disableInteractive());
        p.scene.tweens.add({
          targets: snail, x: x(slots.length - 1), duration: 720, ease: 'Sine.inOut',
          onComplete: () => { if (p.isOpen()) p.solved(); },
        });
      }
    });
    const face = p.scene.add.graphics();
    plate(face, 147, 122, MOSS, SAGE);
    tile.add([face, gardenToy(p.scene, flower, 104)]);
    return tile;
  });

  function redraw(): void {
    for (const [i, { tile, face, image }] of slots.entries()) {
      const missing = empty.includes(i) && !filled.has(i);
      const active = missing && selected === i;
      plate(face.clear(), 84, 91, active ? MOSS : PANEL, active ? GOLD : missing ? BLUE : SAGE, 17);
      image.setVisible(!missing);
      if (missing) {
        face.lineStyle(active ? 5 : 3, active ? CREAM : BLUE);
        face.strokeCircle(0, 0, 22);
        tile.setInteractive({ useHandCursor: true });
      } else tile.disableInteractive();
    }
  }
  redraw();
}

const CHANNEL_TILE = 131;
const CHANNEL_RADIUS = CHANNEL_TILE / 2;

function channelPoints([from, to]: Ports): Phaser.Geom.Point[] {
  const a = GRID_STEPS[from];
  const b = GRID_STEPS[to];
  return Array.from({ length: 13 }, (_, i) => {
    const t = i / 12;
    return new Phaser.Geom.Point(
      CHANNEL_RADIUS * (a[0] * (1 - t) ** 2 + b[0] * t ** 2),
      CHANNEL_RADIUS * (a[1] * (1 - t) ** 2 + b[1] * t ** 2),
    );
  });
}

export function fillWaterways(p: ToyPuzzle): void {
  const track = makeTrack(p.round + 1);
  const tiles = track.tiles.map((tile) => ({ ...tile }));
  const y = (row: number): number => row * CHANNEL_TILE - 62;
  const x = (col: number): number => (col - 1.5) * CHANNEL_TILE;
  const source = gardenToy(p.scene, 10, 136).setPosition(-367, y(track.startRow));
  const blossom = gardenToy(p.scene, 2, 121).setPosition(367, y(track.endRow)).setAlpha(0.55);
  const board = p.scene.add.graphics();
  const boardWidth = 4 * CHANNEL_TILE + 16;
  board.fillStyle(NIGHT, 0.76); board.fillRoundedRect(-boardWidth / 2, -136, boardWidth, 278, 26);
  board.lineStyle(7, BLUE, 0.69);
  board.lineBetween(-324, y(track.startRow), -264, y(track.startRow));
  board.lineBetween(264, y(track.endRow), 327, y(track.endRow));
  p.overlay.add([board, source, blossom]);

  let moving = false;
  const buttons = tiles.map((tile) => {
    const piece = button(p, x(tile.col), y(tile.row), 126, 126, tile.turnable ? () => {
      if (moving) return;
      moving = true;
      p.chime(1);
      p.scene.tweens.add({
        targets: channel, angle: 90, duration: 195, ease: 'Sine.inOut',
        onComplete: () => {
          if (!p.isOpen()) return;
          tile.ports = rotatePorts(tile.ports);
          channel.angle = 0;
          draw();
          const route = traceTrack({ ...track, tiles });
          if (!route) { moving = false; return; }
          buttons.forEach((target) => target.disableInteractive());
          const points = [new Phaser.Geom.Point(-334, y(track.startRow))];
          for (const { col, row, enter, exit } of route) {
            for (const { x: dx, y: dy } of channelPoints([enter, exit])) {
              points.push(new Phaser.Geom.Point(x(col) + dx, y(row) + dy));
            }
          }
          points.push(new Phaser.Geom.Point(367, y(track.endRow)));
          water(points);
        },
      });
    } : undefined);
    const face = p.scene.add.graphics();
    plate(face, 126, 126, tile.turnable ? MOSS : PANEL, tile.turnable ? GOLD : SAGE, 20);
    const channel = p.scene.add.graphics();
    piece.add([face, channel]);
    function draw(): void {
      const points = channelPoints(tile.ports);
      channel.clear();
      channel.lineStyle(28, NIGHT); channel.strokePoints(points);
      channel.lineStyle(13, BLUE); channel.strokePoints(points);
      channel.lineStyle(3, CREAM, 0.72); channel.strokePoints(points);
    }
    draw();
    return piece;
  });

  function water(points: Phaser.Geom.Point[]): void {
    const drop = p.scene.add.circle(points[0]!.x, points[0]!.y, 14, TEAL).setStrokeStyle(3, CREAM);
    p.overlay.add(drop);
    p.scene.tweens.addCounter({
      from: 0, to: points.length - 1, duration: 1500,
      onUpdate: (tween) => {
        if (!p.isOpen()) { tween.stop(); return; }
        const step = tween.getValue() ?? 0;
        const i = Math.min(points.length - 2, Math.floor(step));
        const a = points[i]!;
        const b = points[i + 1]!;
        drop.setPosition(Phaser.Math.Linear(a.x, b.x, step - i), Phaser.Math.Linear(a.y, b.y, step - i));
      },
      onComplete: () => {
        if (!p.isOpen()) return;
        drop.setVisible(false);
        blossom.setAlpha(1);
        p.chime(5);
        p.solved();
      },
    });
  }
}

export function wakeFireflies(p: ToyPuzzle): void {
  const rotate = (lamp: number): number => (lamp + p.round) % GARDEN_LIGHT_TARGET.length;
  lightPuzzle(
    p, GARDEN_LIGHT_TARGET.length, GARDEN_LIGHT_WIRING.map((row) => row.map(rotate)),
    GARDEN_LIGHT_TARGET, () => gardenToy(p.scene, 11, 112),
  );
}
