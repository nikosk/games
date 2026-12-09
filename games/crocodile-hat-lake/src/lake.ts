export type Point = { x: number; y: number };

export const world = { width: 3640, height: 2470, x: 1820, y: 1235 };
const radiusX = 1550;
const radiusY = 1010;

function shoreline(angle: number) {
  return 1 + .051 * Math.sin(angle * 3 + .8)
    + .03 * Math.cos(angle * 5 - .9) + .014 * Math.sin(angle * 9 + .4);
}

export function shorePoint(angle: number, offset = 0): Point {
  const edge = shoreline(angle) + offset / radiusY;
  return { x: world.x + Math.cos(angle) * radiusX * edge, y: world.y + Math.sin(angle) * radiusY * edge };
}

export function lakeDistance(x: number, y: number) {
  const u = (x - world.x) / radiusX;
  const v = (y - world.y) / radiusY;
  return (Math.hypot(u, v) - shoreline(Math.atan2(v, u))) * radiusY;
}

export function keepInLake(x: number, y: number): Point {
  if (lakeDistance(x, y) <= -35) return { x, y };
  return shorePoint(Math.atan2((y - world.y) / radiusY, (x - world.x) / radiusX), -35);
}

export function lakePath(ctx: CanvasRenderingContext2D, offset = 0) {
  ctx.beginPath();
  for (let i = 0; i <= 144; i++) {
    const { x, y } = shorePoint(i * Math.PI / 72, offset);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

export const home = shorePoint(2.42, -105);
export const cabin = shorePoint(2.42, 44);
export const start = { x: home.x + 185, y: home.y + 32 };

const hatPositions = [
  [1060, 1810], [1255, 1940], [1505, 2050], [1780, 1940], [2000, 2100], [2240, 2000], [2550, 1890],
  [770, 1510], [1020, 1475], [1315, 1600], [1590, 1615], [1895, 1590], [2210, 1665], [2495, 1560], [2820, 1640], [3060, 1430],
  [570, 1190], [875, 1050], [1160, 1215], [1535, 1210], [1825, 1150], [2080, 1285], [2360, 1160], [2680, 1220], [3075, 1085],
  [990, 755], [1280, 875], [1555, 775], [1850, 845], [2110, 684], [2450, 755], [2780, 865],
  [1275, 530], [1550, 469], [1850, 491], [2215, 420], [2520, 535],
] as const;

export const hats = hatPositions.map(([x, y], i) => ({
  x, y, kind: i % 8, color: (i * 3 + Math.floor(i / 5)) % 6, collected: false,
}));
