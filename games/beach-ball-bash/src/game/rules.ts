export interface Vec {
  x: number;
  y: number;
}

export interface BlockSpec {
  dx: number;
  dy: number;
  w: number;
  h: number;
}

export interface LevelDef {
  par: number;
  blocks: BlockSpec[];
}

export const LEVELS: readonly LevelDef[] = [
  {
    par: 1,
    blocks: [
      { dx: 0, dy: 0, w: 64, h: 40 },
      { dx: 72, dy: 0, w: 64, h: 40 },
      { dx: 36, dy: 40, w: 64, h: 40 },
      { dx: 0, dy: 80, w: 64, h: 40 },
      { dx: 72, dy: 80, w: 64, h: 40 },
    ],
  },
];

export function launchVelocity(drag: Vec, maxDrag: number, maxSpeed: number): Vec {
  const length = Math.hypot(drag.x, drag.y);
  if (length === 0) return { x: 0, y: 0 };
  const clamp = Math.min(length, maxDrag) / length;
  const power = maxSpeed / maxDrag;
  return { x: 0 - drag.x * clamp * power, y: 0 - drag.y * clamp * power };
}

export function aimPoints(start: Vec, velocity: Vec, gravity: number, step = 1 / 20, count = 14): Vec[] {
  const points: Vec[] = [];
  let x = start.x;
  let y = start.y;
  let vx = velocity.x;
  let vy = velocity.y;
  for (let i = 0; i < count; i++) {
    points.push({ x, y });
    vy += gravity * step;
    x += vx * step;
    y += vy * step;
  }
  return points;
}

export function starsForThrows(throws: number, par: number): number {
  if (throws <= par) return 3;
  if (throws <= par + 2) return 2;
  return 1;
}

export interface BlockState {
  startX: number;
  startY: number;
  x: number;
  y: number;
}

export function isBlockDown(block: BlockState, groundY: number, threshold = 36): boolean {
  const moved = Math.hypot(block.x - block.startX, block.y - block.startY);
  return moved > threshold || block.y > groundY - 12;
}

export function isCastleToppled(blocks: readonly BlockState[], groundY: number, fraction = 0.6): boolean {
  if (blocks.length === 0) return false;
  const down = blocks.filter((block) => isBlockDown(block, groundY)).length;
  return down >= Math.ceil(blocks.length * fraction);
}
