export type Cell = readonly [x: number, y: number];
export type Brick = { shape: number; color: number; turn: number };
export type PlacedBrick = Brick & { x: number; y: number };
export type Bounds = { left: number; top: number; right: number; bottom: number };

const SHAPES: readonly (readonly Cell[])[] = [
  [[0, 0], [1, 0]],
  [[0, 0]],
  [[0, 0], [1, 0], [2, 0]],
  [[0, 0], [1, 0], [0, 1], [1, 1]],
  [[0, 0], [0, 1], [1, 1]],
  [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]],
  [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2]],
];
export const COLORS = ['#e87983', '#5a9fd3', '#f4c561', '#70b298', '#a88acc', '#e99368'] as const;
export const cellKey = (x: number, y: number): string => `${x},${y}`;

export function nextBrick(seed: number, index: number, turn: number): Brick {
  const mixed = (Math.imul(seed ^ (index + 1), 0x45d9f3b) ^ (index >>> 3)) >>> 0;
  return { shape: index < 3 ? index : (mixed >>> 13) % SHAPES.length, color: (mixed + index) % COLORS.length, turn };
}

export function brickCells(brick: Brick): Cell[] {
  const cells = SHAPES[brick.shape]!.map(([x, y]): Cell => {
    switch (brick.turn % 4) {
      case 1: return [-y, x];
      case 2: return [-x, -y];
      case 3: return [y, -x];
      default: return [x, y];
    }
  });
  const left = Math.min(...cells.map(([x]) => x));
  const top = Math.min(...cells.map(([, y]) => y));
  return cells.map(([x, y]) => [x - left, y - top]);
}

export function footprint(cells: readonly Cell[]): { width: number; height: number } {
  return { width: Math.max(...cells.map(([x]) => x)) + 1, height: Math.max(...cells.map(([, y]) => y)) + 1 };
}

export function placementAt(brick: Brick, [x, y]: Cell, occupied: ReadonlyMap<string, PlacedBrick>): PlacedBrick | undefined {
  const cells = brickCells(brick);
  const { width, height } = footprint(cells);
  const left = Math.round(x - width / 2);
  const top = Math.min(Math.round(y - height / 2), -height);
  for (let lift = 0; lift <= height; lift++) {
    const row = top - lift;
    if (cells.every(([dx, dy]) => !occupied.has(cellKey(left + dx, row + dy)))) {
      return { ...brick, x: left, y: row };
    }
  }
  return undefined;
}

export function buildBounds(bricks: readonly PlacedBrick[]): Bounds | undefined {
  if (!bricks.length) return undefined;
  let left = Infinity;
  let top = Infinity;
  let right = -Infinity;
  let bottom = -Infinity;
  for (const brick of bricks) {
    const { width, height } = footprint(brickCells(brick));
    left = Math.min(left, brick.x);
    top = Math.min(top, brick.y);
    right = Math.max(right, brick.x + width);
    bottom = Math.max(bottom, brick.y + height);
  }
  return { left, top, right, bottom };
}
