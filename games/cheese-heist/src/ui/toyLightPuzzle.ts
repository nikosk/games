import Phaser from 'phaser';
import { lightsMatch, switchedLights } from '../game/toyLights';
import { BLUE, CREAM, GOLD, INK, NIGHT, PANEL, TEAL, plate } from './moonWorkshopArt';
import { puzzleButton, type ToyPuzzle } from './toyPuzzle';

export function lightPuzzle(
  puzzle: ToyPuzzle, count: number, wiring: readonly (readonly number[])[], goal: readonly number[],
  lamp: () => Phaser.GameObjects.Image, nextGoal?: readonly number[],
): void {
  const { scene, overlay } = puzzle;
  const selected = new Set<number>();
  const template = scene.add.graphics().setPosition(0, -180);
  plate(template, count * 137 + 13, 69, PANEL, BLUE);
  overlay.add(template);
  const marker = scene.add.graphics();
  overlay.add(marker);
  const x = (index: number): number => (index - (count - 1) / 2) * 137;
  const colours = [0xffc56a, 0x9fe0ca, 0x8fc7f5, 0xf6a7a6, 0xcbaff0, 0xf5df96] as const;
  const lamps = Array.from({ length: count }, (_, i) => {
    const colour = colours[i]!;
    const bloom = scene.add.circle(x(i), -58, 62, colour, 0.18);
    const image = lamp().setPosition(x(i), -58);
    overlay.add([bloom, image]);
    return { bloom, image };
  });
  let target = goal;
  let changing = false;
  let done = false;
  const buttons = wiring.map((_, i) => {
    const tile = puzzleButton(puzzle, (i - (wiring.length - 1) / 2) * 172, 142, 160, 133, () => {
      if (done || changing) return;
      if (!selected.delete(i)) selected.add(i);
      puzzle.chime(i + 1);
      if (redraw()) {
        if (nextGoal && target === goal) {
          changing = true;
          puzzle.chime(5);
          scene.time.delayedCall(500, () => {
            if (!puzzle.isOpen()) return;
            target = nextGoal;
            changing = false;
            drawTarget();
          });
          return;
        }
        done = true;
        buttons.forEach(({ tile: item }) => item.disableInteractive());
        puzzle.solved();
      }
    });
    const face = scene.add.graphics();
    tile.add(face);
    return { tile, face };
  });

  function drawTarget(): void {
    marker.clear();
    for (let i = 0; i < count; i++) {
      const colour = colours[i]!;
      marker.fillStyle(target.includes(i) ? colour : NIGHT); marker.fillCircle(x(i), -180, 17);
      marker.lineStyle(4, colour); marker.strokeCircle(x(i), -180, 17);
      marker.lineStyle(2, colour, 0.52); marker.lineBetween(x(i), -147, x(i), -128);
    }
    if (nextGoal) {
      marker.fillStyle(target === goal ? GOLD : TEAL); marker.fillCircle(-15, -233, 7);
      marker.fillStyle(target === goal ? BLUE : GOLD); marker.fillCircle(15, -233, 7);
    }
  }

  function redraw(): boolean {
    const lit = switchedLights(wiring, selected);
    for (const [i, { bloom, image }] of lamps.entries()) {
      bloom.setVisible(lit.has(i));
      image.setAlpha(lit.has(i) ? 1 : 0.34);
    }
    for (const [i, { face }] of buttons.entries()) {
      const active = selected.has(i);
      plate(face.clear(), 158, 130, active ? 0x435769 : PANEL, active ? GOLD : BLUE, 24);
      for (let k = 0; k < count; k++) {
        const linked = wiring[i]!.includes(k);
        const dotX = (k - (count - 1) / 2) * 21;
        face.fillStyle(linked ? colours[k]! : INK);
        face.fillCircle(dotX, -29, 8);
      }
      face.fillStyle(NIGHT); face.fillRoundedRect(-42, 0, 84, 40, 20);
      face.fillStyle(active ? TEAL : 0x839bb7); face.fillCircle(active ? 21 : -21, 20, 15);
      face.fillStyle(CREAM, 0.65); face.fillCircle(active ? 18 : -24, 15, 5);
    }
    return lightsMatch(lit, target);
  }
  drawTarget();
  redraw();
}
