import { shuffle, type Rng } from '../../rng';

export interface FindAllLevel {
  cols: number;
  rows: number;
  /** Symbols on the board, including the one to find. */
  symbolCount: number;
  minTargets: number;
  maxTargets: number;
}

const levels: readonly FindAllLevel[] = [
  { cols: 3, rows: 3, symbolCount: 2, minTargets: 2, maxTargets: 3 },
  { cols: 4, rows: 3, symbolCount: 3, minTargets: 3, maxTargets: 4 },
  { cols: 4, rows: 4, symbolCount: 3, minTargets: 4, maxTargets: 5 },
  { cols: 5, rows: 4, symbolCount: 4, minTargets: 4, maxTargets: 6 },
  { cols: 5, rows: 5, symbolCount: 5, minTargets: 5, maxTargets: 7 },
];

export const maxLevel = levels.length - 1;

export function findAllLevel(level: number): FindAllLevel {
  return levels[Math.max(0, Math.min(maxLevel, level))]!;
}

export interface FindAllPuzzle {
  cols: number;
  rows: number;
  grid: string[];
  target: string;
  /** Cell indexes holding the target. */
  answer: number[];
}

export function generateFindAll(level: FindAllLevel, pool: readonly string[], rng: Rng): FindAllPuzzle {
  const { cols, rows } = level;
  const size = cols * rows;
  const symbols = shuffle(rng, pool).slice(0, Math.min(level.symbolCount, pool.length));
  const [target, ...others] = symbols;
  if (!target || others.length === 0) throw new Error('need at least two symbols');
  const count = level.minTargets + Math.floor(rng() * (level.maxTargets - level.minTargets + 1));

  const grid: string[] = [];
  for (let i = 0; i < size; i++) grid.push(i < count ? target : others[i % others.length]!);
  const mixed = shuffle(rng, grid);
  const answer = mixed.flatMap((s, i) => (s === target ? [i] : []));
  return { cols, rows, grid: mixed, target, answer };
}
