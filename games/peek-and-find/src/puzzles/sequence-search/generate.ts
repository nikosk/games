import { shuffle, type Rng } from '../../rng';

export type Dir = readonly [dx: number, dy: number];

const RIGHT: Dir = [1, 0];
const DOWN: Dir = [0, 1];
const DOWN_RIGHT: Dir = [1, 1];
const DOWN_LEFT: Dir = [-1, 1];
const ALL_DIRS: readonly Dir[] = [
  [1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1],
];

export interface SearchLevel {
  cols: number;
  rows: number;
  length: number;
  symbolCount: number;
  dirs: readonly Dir[];
}

const levels: readonly SearchLevel[] = [
  { cols: 3, rows: 3, length: 2, symbolCount: 3, dirs: [RIGHT] },
  { cols: 4, rows: 3, length: 2, symbolCount: 4, dirs: [RIGHT] },
  { cols: 4, rows: 3, length: 2, symbolCount: 4, dirs: [RIGHT, DOWN] },
  { cols: 4, rows: 4, length: 3, symbolCount: 4, dirs: [RIGHT, DOWN] },
  { cols: 5, rows: 4, length: 3, symbolCount: 5, dirs: [RIGHT, DOWN] },
  { cols: 5, rows: 5, length: 3, symbolCount: 6, dirs: [RIGHT, DOWN, DOWN_RIGHT, DOWN_LEFT] },
];

export const maxLevel = levels.length - 1;

export function searchLevel(level: number): SearchLevel {
  return levels[Math.max(0, Math.min(maxLevel, level))]!;
}

export interface SearchPuzzle {
  cols: number;
  rows: number;
  /** Symbol per cell, row by row. */
  grid: string[];
  /** The sequence to find, in reading order. */
  target: string[];
  /** Cell indexes of the hidden sequence, matching target order. */
  answer: number[];
}

/** Every place the target appears, in any of the 8 directions. */
export function findAll(grid: readonly string[], cols: number, rows: number, target: readonly string[]): number[][] {
  const found: number[][] = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      for (const [dx, dy] of ALL_DIRS) {
        const cells: number[] = [];
        for (let i = 0; i < target.length; i++) {
          const cx = x + dx * i;
          const cy = y + dy * i;
          if (cx < 0 || cy < 0 || cx >= cols || cy >= rows) break;
          const cell = cy * cols + cx;
          if (grid[cell] !== target[i]) break;
          cells.push(cell);
        }
        if (cells.length === target.length) found.push(cells);
      }
    }
  }
  return found;
}

/**
 * Hides one copy of a short sequence in a grid and fills the rest so the
 * sequence appears nowhere else (forwards, backwards or any direction).
 */
export function generateSearch(level: SearchLevel, pool: readonly string[], rng: Rng): SearchPuzzle {
  for (let attempt = 0; attempt < 500; attempt++) {
    const puzzle = tryGenerate(level, pool, rng);
    if (puzzle) return puzzle;
  }
  throw new Error('could not generate a search puzzle');
}

function tryGenerate(level: SearchLevel, pool: readonly string[], rng: Rng): SearchPuzzle | undefined {
  const { cols, rows, length } = level;
  const symbols = shuffle(rng, pool).slice(0, Math.min(level.symbolCount, pool.length));
  const target = symbols.slice(0, length);

  const starts: { x: number; y: number; dir: Dir }[] = [];
  for (const dir of level.dirs) {
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const ex = x + dir[0] * (length - 1);
        const ey = y + dir[1] * (length - 1);
        if (ex >= 0 && ey >= 0 && ex < cols && ey < rows) starts.push({ x, y, dir });
      }
    }
  }
  const start = shuffle(rng, starts)[0];
  if (!start) return undefined;

  const grid: (string | undefined)[] = new Array(cols * rows).fill(undefined);
  const answer: number[] = [];
  target.forEach((symbol, i) => {
    const cell = (start.y + start.dir[1] * i) * cols + start.x + start.dir[0] * i;
    grid[cell] = symbol;
    answer.push(cell);
  });

  // Fill the rest one cell at a time, never completing a second copy.
  // Prefer symbols already rare on the board so it looks varied.
  for (const cell of shuffle(rng, grid.map((_, i) => i).filter((i) => grid[i] === undefined))) {
    const counts = new Map(symbols.map((s) => [s, grid.filter((g) => g === s).length]));
    const choices = shuffle(rng, symbols).sort((a, b) => counts.get(a)! - counts.get(b)!);
    let placed = false;
    for (const symbol of choices) {
      grid[cell] = symbol;
      if (findAll(grid as string[], cols, rows, target).length === 1) {
        placed = true;
        break;
      }
    }
    if (!placed) return undefined;
  }

  return { cols, rows, grid: grid as string[], target, answer };
}
