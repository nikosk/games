import type Phaser from 'phaser';

const INK = 0x35253f;
const CREAM = 0xffedce;
const ROSE = 0xe98798;
const GOLD = 0xf7c85f;
const BLUE = 0x78b8d6;

export function drawCountingAnimal(g: Phaser.GameObjects.Graphics, animal: number, x: number, y: number, scale: number): void {
  g.save(); g.translateCanvas(x, y); g.scaleCanvas(scale, scale); g.lineStyle(4, INK, 1);
  if (animal === 0) {
    g.fillStyle(ROSE, 1);
    for (const ear of [-17, 17]) { g.fillEllipse(ear, -17, 21, 41); g.strokeEllipse(ear, -17, 21, 41); }
    g.fillStyle(CREAM, 0.8);
    for (const ear of [-17, 17]) g.fillEllipse(ear, -20, 9, 23);
    g.fillStyle(ROSE, 1); g.fillEllipse(0, 11, 64, 51); g.strokeEllipse(0, 11, 64, 51);
    g.fillStyle(CREAM, 0.9); g.fillEllipse(0, 22, 30, 17);
    g.fillStyle(INK, 1); g.fillCircle(-11, 8, 4); g.fillCircle(11, 8, 4); g.fillCircle(0, 19, 3.5);
  } else if (animal === 1) {
    g.fillStyle(GOLD, 1); g.fillEllipse(-7, 0, 60, 67); g.strokeEllipse(-7, 0, 60, 67);
    g.fillStyle(0xffa44f, 1); g.fillEllipse(24, 9, 25, 16); g.strokeEllipse(24, 9, 25, 16);
    g.fillStyle(INK, 1); g.fillCircle(4, -10, 5);
    g.fillStyle(CREAM, 0.8); g.fillEllipse(-20, 12, 12, 8);
  } else {
    g.fillStyle(BLUE, 1); g.fillTriangle(-36, -22, -9, 0, -36, 22); g.strokeTriangle(-36, -22, -9, 0, -36, 22);
    g.fillEllipse(9, 0, 54, 57); g.strokeEllipse(9, 0, 54, 57);
    g.fillStyle(CREAM, 0.8); g.fillEllipse(3, 10, 27, 16);
    g.fillStyle(INK, 1); g.fillCircle(21, -6, 5);
  }
  g.restore();
}
