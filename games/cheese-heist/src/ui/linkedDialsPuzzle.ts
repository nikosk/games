import Phaser from 'phaser';
import { BLUE, CREAM, GOLD, NIGHT, TEAL } from './moonWorkshopArt';
import { puzzleButton as button, type ToyPuzzle } from './toyPuzzle';

export function linkedDialsPuzzle(
  p: ToyPuzzle, goal: readonly number[], stamp: () => Phaser.GameObjects.Image,
  turn: (dials: number[], index: number) => void, counterTurn = false,
): void {
  const positions = goal.map(() => 0);
  const x = (i: number): number => (i - (goal.length - 1) / 2) * (goal.length === 4 ? 210 : 243);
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
    needle.add([stamp(), pointer]);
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
  for (let i = 0; i + 1 < goal.length; i++) {
    const lineX = (x(i) + x(i + 1)) / 2;
    links.lineStyle(5, TEAL, 0.86);
    links.lineBetween(lineX - 18, bottom, lineX + 9, bottom);
    links.fillStyle(TEAL); links.fillTriangle(lineX + 7, bottom - 9, lineX + 22, bottom, lineX + 7, bottom + 9);
    if (counterTurn) {
      links.lineStyle(3, CREAM);
      links.beginPath(); links.arc(lineX, bottom - 19, 9, -1.5, 3.35); links.strokePath();
      links.fillStyle(CREAM); links.fillTriangle(lineX - 11, bottom - 21, lineX - 6, bottom - 30, lineX - 4, bottom - 20);
    }
  }
  p.overlay.add(links);
  const controls = positions.map((_, i) => {
    const tile = button(p, x(i), bottom, 177, 172, () => {
      if (spinning || done) return;
      spinning = true;
      turn(positions, i);
      p.chime(i + 1);
      const next = controls[i + 1];
      if (next) p.scene.tweens.add({
        targets: next.needle, angle: counterTurn ? '-=90' : '+=90', duration: 240, ease: 'Cubic.out',
      });
      p.scene.tweens.add({
        targets: controls[i]!.needle, angle: '+=90', duration: 240, ease: 'Cubic.out',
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
