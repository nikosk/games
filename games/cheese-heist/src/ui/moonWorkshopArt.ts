import Phaser from 'phaser';
import type { WorkshopStation } from '../game/moonWorkshop';

type Graphics = Phaser.GameObjects.Graphics;
export const NIGHT = 0x141d3b;
export const INK = 0x212947;
export const PANEL = 0x2d3d60;
export const CREAM = 0xffedcc;
export const GOLD = 0xffcb6e;
export const ROSE = 0xed96a0;
export const BLUE = 0x85bee9;
export const TEAL = 0x83dbc8;

export const FELT_CHARM_TEXTURE = 'workshop-felt-charms';
export const FELT_CHARM_FRAME = 128;

export function feltCharm(scene: Phaser.Scene, symbol: number, size: number): Phaser.GameObjects.Image {
  return scene.add.image(0, 0, FELT_CHARM_TEXTURE, symbol).setDisplaySize(size, size);
}

export function plate(g: Graphics, width: number, height: number, fill: number, edge: number, radius = 23): void {
  g.fillStyle(NIGHT, 0.6); g.fillRoundedRect(-width / 2, -height / 2 + 5, width, height, radius);
  g.fillStyle(fill); g.fillRoundedRect(-width / 2, -height / 2, width, height, radius);
  g.lineStyle(4, edge); g.strokeRoundedRect(-width / 2, -height / 2, width, height, radius);
}

export function star(g: Graphics, x: number, y: number, size: number, color = GOLD): void {
  const points = Array.from({ length: 10 }, (_, i) => {
    const angle = i * Math.PI / 5 - Math.PI / 2;
    const radius = size * (i % 2 === 0 ? 1 : 0.48);
    return new Phaser.Geom.Point(x + radius * Math.cos(angle), y + radius * Math.sin(angle));
  });
  g.fillStyle(color); g.fillPoints(points, true);
}

export function charm(g: Graphics, symbol: number, x: number, y: number, size: number, background: number): void {
  if (symbol === 0) {
    g.fillStyle(GOLD); g.fillCircle(x, y, size);
    g.fillStyle(background); g.fillCircle(x + size * 0.47, y - size * 0.26, size * 0.85);
    g.fillStyle(CREAM, 0.56); g.fillCircle(x - size * 0.53, y + size * 0.13, size * 0.09);
  } else if (symbol === 1) {
    star(g, x, y, size, ROSE);
    star(g, x - size * 0.08, y - size * 0.08, size * 0.32, CREAM);
  } else {
    g.fillStyle(BLUE); g.fillCircle(x, y, size * 0.76);
    g.lineStyle(Math.max(2, size * 0.16), TEAL); g.strokeEllipse(x, y + size * 0.14, size * 2.25, size * 0.55);
    g.fillStyle(CREAM, 0.65); g.fillCircle(x - size * 0.24, y - size * 0.35, size * 0.1);
  }
}

export function trainDrawing(g: Graphics, x: number, y: number, scale = 1): void {
  g.save(); g.translateCanvas(x, y); g.scaleCanvas(scale, scale);
  g.fillStyle(INK); g.fillRoundedRect(-47, -32, 94, 58, 12);
  g.fillStyle(BLUE); g.fillRoundedRect(-42, -38, 40, 52, 7);
  g.fillStyle(CREAM); g.fillRoundedRect(-35, -31, 24, 20, 5);
  g.fillStyle(TEAL); g.fillRoundedRect(-4, -20, 48, 34, 12);
  g.fillStyle(GOLD); g.fillRect(22, -32, 13, 18); g.fillRoundedRect(18, -36, 21, 7, 3);
  g.fillStyle(ROSE); g.fillRoundedRect(-46, 9, 94, 10, 4);
  for (const wheel of [-27, 24]) {
    g.fillStyle(INK); g.fillCircle(wheel, 18, 14);
    g.fillStyle(GOLD); g.fillCircle(wheel, 18, 8);
  }
  g.restore();
}

export function basketDrawing(g: Graphics, x: number, y: number, scale = 1): void {
  g.save(); g.translateCanvas(x, y); g.scaleCanvas(scale, scale);
  g.lineStyle(10, GOLD); g.strokeEllipse(0, -13, 105, 78);
  g.fillStyle(0x9a6548); g.fillRoundedRect(-63, -13, 126, 62, 18);
  g.fillStyle(GOLD); g.fillRoundedRect(-66, -17, 132, 13, 6);
  g.lineStyle(4, 0xd89562);
  for (const stripe of [-38, -19, 0, 19, 38]) g.lineBetween(stripe - 5, 1, stripe + 3, 43);
  g.restore();
}

export function stationIcon(g: Graphics, station: WorkshopStation, x: number, y: number, background: number): void {
  if (station === 'garland') {
    g.lineStyle(4, CREAM, 0.7); g.lineBetween(x - 64, y - 25, x + 64, y - 25);
    for (let i = 0; i < 3; i++) charm(g, i, x - 43 + i * 43, y + 3, 16, background);
  } else if (station === 'basket') {
    basketDrawing(g, x, y + 1, 0.75);
    star(g, x, y + 15, 16, CREAM);
  } else if (station === 'track') trainDrawing(g, x, y + 5, 1.15);
  else if (station === 'constellation') {
    g.lineStyle(4, BLUE); g.strokePoints([
      new Phaser.Geom.Point(x - 52, y + 21), new Phaser.Geom.Point(x - 13, y - 26), new Phaser.Geom.Point(x + 48, y + 9),
    ]);
    star(g, x - 52, y + 21, 17); star(g, x - 13, y - 26, 19); star(g, x + 48, y + 9, 17);
  } else if (station === 'mirror') {
    g.fillStyle(NIGHT); g.fillRoundedRect(x - 52, y - 34, 104, 68, 16);
    g.lineStyle(3, TEAL); g.strokeRoundedRect(x - 52, y - 34, 104, 68, 16);
    g.lineBetween(x, y - 38, x, y + 38);
    star(g, x - 25, y + 2, 15, GOLD); star(g, x + 25, y + 2, 15, GOLD);
  } else if (station === 'mail') {
    g.fillStyle(ROSE); g.fillRoundedRect(x - 47, y - 30, 94, 60, 12);
    g.lineStyle(4, CREAM); g.strokePoints([
      new Phaser.Geom.Point(x - 42, y - 23), new Phaser.Geom.Point(x, y + 7), new Phaser.Geom.Point(x + 42, y - 23),
    ]);
    star(g, x, y + 6, 14);
  } else if (station === 'gearbox') {
    for (const [dx, dy, color] of [[-36, -22, BLUE], [-36, 8, BLUE], [-6, 8, BLUE], [-6, -22, GOLD], [24, -22, GOLD], [24, 8, TEAL]] as const) {
      g.fillStyle(color); g.fillRoundedRect(x + dx - 11, y + dy, 27, 27, 6);
    }
  } else {
    lantern(g, x - 36, y + 1, BLUE, true, 0.6);
    lantern(g, x, y + 1, GOLD, true, 0.72);
    lantern(g, x + 36, y + 1, ROSE, true, 0.6);
  }
}

export function lantern(g: Graphics, x: number, y: number, color: number, lit: boolean, scale = 1): void {
  g.save(); g.translateCanvas(x, y); g.scaleCanvas(scale, scale);
  if (lit) { g.fillStyle(color, 0.18); g.fillCircle(0, 0, 48); }
  g.lineStyle(4, color, 0.8); g.strokeCircle(0, -32, 8);
  g.fillStyle(lit ? color : NIGHT); g.fillRoundedRect(-21, -25, 42, 51, 10);
  g.lineStyle(3, color, 0.95); g.strokeRoundedRect(-21, -25, 42, 51, 10);
  g.fillStyle(lit ? CREAM : 0x637b9b); g.fillRoundedRect(-23, -27, 46, 8, 4); g.fillRoundedRect(-23, 21, 46, 8, 4);
  if (lit) star(g, 0, 0, 13, CREAM);
  else { g.fillStyle(color, 0.32); g.fillCircle(0, 0, 5); }
  g.restore();
}

export function drawWorkshopRoom(g: Graphics): void {
  g.fillStyle(NIGHT); g.fillRect(-240, -170, 1760, 1060);
  g.fillStyle(0x263552); g.fillRect(0, 0, 1280, 526);
  for (let i = 0; i < 17; i++) {
    g.lineStyle(2, 0x627797, 0.15); g.lineBetween(i * 80, 0, i * 80, 526);
    g.lineStyle(7, 0x171f36, 0.2); g.lineBetween(i * 80 + 7, 0, i * 80 + 7, 526);
  }
  // Tall arched windows and little pinpricks of light outside.
  for (const cx of [235, 1045]) {
    g.fillStyle(0x526581); g.fillRoundedRect(cx - 145, 105, 290, 381, 130);
    g.fillStyle(NIGHT); g.fillRoundedRect(cx - 133, 117, 266, 357, 122);
    g.fillStyle(0x4c5681, 0.35); g.fillEllipse(cx, 205, 217, 153);
    for (let i = 0; i < 16; i++) {
      const x = cx - 96 + ((i * 43) % 192);
      const y = 174 + ((i * 59) % 171);
      star(g, x, y, i % 4 === 0 ? 8 : 3, i % 3 === 0 ? BLUE : CREAM);
    }
    g.lineStyle(6, 0x526581); g.lineBetween(cx, 120, cx, 431);
    g.lineBetween(cx - 132, 235, cx + 132, 235);
  }
  g.fillStyle(0x6a484b); g.fillRect(0, 522, 1280, 198);
  g.fillStyle(0x48354b); g.fillEllipse(640, 643, 702, 140);
  g.fillStyle(0x45496a); g.fillEllipse(640, 637, 626, 108);
  g.lineStyle(3, 0xd5996f, 0.45); g.lineBetween(0, 524, 1280, 524);
  g.lineStyle(3, 0xb68068, 0.3); g.lineBetween(0, 679, 1280, 679);
  for (let i = -4; i <= 4; i++) g.lineBetween(640 + i * 87, 524, 640 + i * 216, 720);
  for (const x of [126, 1154]) {
    g.lineStyle(4, GOLD, 0.62); g.lineBetween(x, 0, x, 107);
    g.fillStyle(GOLD, 0.12); g.fillCircle(x, 132, 46);
    g.fillStyle(0xbb8359); g.fillRoundedRect(x - 18, 104, 36, 55, 12);
    g.fillStyle(GOLD); g.fillRoundedRect(x - 11, 112, 22, 38, 9);
  }
}
