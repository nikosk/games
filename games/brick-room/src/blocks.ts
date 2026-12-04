export type Cell = readonly [x: number, y: number];
export type Brick = { shape: number; color: number; turn: number };
export type PlacedBrick = Brick & { x: number; y: number; angle?: number };
export type Bounds = { left: number; top: number; right: number; bottom: number };

const SHAPES: readonly { name: string; cells: readonly Cell[] }[] = [
  { name: 'Short bar', cells: [[0, 0], [1, 0]] },
  { name: 'Small square', cells: [[0, 0]] },
  { name: 'Long bar', cells: [[0, 0], [1, 0], [2, 0]] },
  { name: 'Big square', cells: [[0, 0], [1, 0], [0, 1], [1, 1]] },
  { name: 'Small corner', cells: [[0, 0], [0, 1], [1, 1]] },
  { name: 'Wide brick', cells: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]] },
  { name: 'Big corner', cells: [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2]] },
];
export const COLORS = ['#e87983', '#5a9fd3', '#f4c561', '#70b298', '#a88acc', '#e99368'] as const;
export const BRICK_CHOICES = SHAPES.map(({ name }, shape) => ({ name, shape, color: shape % COLORS.length }));

export function nextBrick(seed: number, index: number, turn: number): Brick {
  const mixed = (Math.imul(seed ^ (index + 1), 0x45d9f3b) ^ (index >>> 3)) >>> 0;
  return { shape: index < 3 ? index : (mixed >>> 13) % SHAPES.length, color: (mixed + index) % COLORS.length, turn };
}

export function brickCells(brick: Brick): Cell[] {
  const cells = SHAPES[brick.shape]!.cells.map(([x, y]): Cell => {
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

export function brickPivot(cells: readonly Cell[]): Cell {
  return [
    cells.reduce((sum, [x]) => sum + x + 0.5, 0) / cells.length,
    cells.reduce((sum, [, y]) => sum + y + 0.5, 0) / cells.length,
  ];
}

export function buildBounds(bricks: readonly PlacedBrick[]): Bounds | undefined {
  if (!bricks.length) return undefined;
  let left = Infinity;
  let top = Infinity;
  let right = -Infinity;
  let bottom = -Infinity;
  for (const brick of bricks) {
    const cells = brickCells(brick);
    const [pivotX, pivotY] = brickPivot(cells);
    const cos = Math.cos(brick.angle ?? 0);
    const sin = Math.sin(brick.angle ?? 0);
    for (const [x, y] of cells) {
      for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]] as const) {
        const px = brick.x + pivotX + (x + dx - pivotX) * cos - (y + dy - pivotY) * sin;
        const py = brick.y + pivotY + (x + dx - pivotX) * sin + (y + dy - pivotY) * cos;
        left = Math.min(left, px);
        top = Math.min(top, py);
        right = Math.max(right, px);
        bottom = Math.max(bottom, py);
      }
    }
  }
  return { left, top, right, bottom };
}
