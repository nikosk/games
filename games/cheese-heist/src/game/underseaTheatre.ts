import { GRID_STEPS, type Direction } from './moonWorkshop';
import { switchedLights } from './toyLights';

type Pearls = readonly [ivory: number, coral: number];

export const UNDERSEA_ROUNDS = [
  {
    shells: [2, 0, 3, 1, 0, 2, 1, 3], pearlGoal: [3, 4], pearls: [[0, 2], [2, 1], [1, 3], [2, 3]],
    echo: [0, 3, 1, 2, 0], ribbons: [[0, 1, 2, 1], [2, 0, 0, 1]], gaps: [5, 7, 4, 6], dials: [2, 1, 2, 1],
  },
  {
    shells: [1, 3, 1, 2, 0, 3, 2, 0], pearlGoal: [4, 3], pearls: [[2, 2], [3, 0], [1, 3], [0, 2]],
    echo: [2, 1, 3, 0, 3], ribbons: [[2, 0, 1, 0], [1, 2, 2, 0]], gaps: [4, 6, 5, 7], dials: [1, 0, 2, 1],
  },
  {
    shells: [3, 0, 2, 0, 1, 2, 3, 1], pearlGoal: [4, 4], pearls: [[2, 1], [3, 1], [2, 3], [1, 2]],
    echo: [3, 0, 2, 1, 2], ribbons: [[1, 1, 0, 2], [0, 2, 1, 2]], gaps: [5, 6, 5, 7], dials: [3, 1, 3, 2],
  },
] as const;

export function pearlTotal(groups: readonly Pearls[], selected: Iterable<number>): Pearls {
  let ivory = 0;
  let coral = 0;
  for (const index of selected) {
    const [white, pink] = groups[index]!;
    ivory += white;
    coral += pink;
  }
  return [ivory, coral];
}

export const DIVE_COLUMNS = 4;
export const DIVE_LIMIT = 8;
const DIVES = [
  ['S.A.', '.#.B', '...G'],
  ['S.#.', 'A..#', '..BG'],
  ['S...', '.#A.', '..BG'],
] as const;

export function makeDive(round: number): string[] {
  return [...DIVES[round % DIVES.length]!.join('')];
}

export function diveStep(board: readonly string[], cell: number, direction: Direction): number | undefined {
  const [dx, dy] = GRID_STEPS[direction];
  const col = cell % DIVE_COLUMNS + dx;
  const row = Math.floor(cell / DIVE_COLUMNS) + dy;
  if (col < 0 || col >= DIVE_COLUMNS || row < 0) return undefined;
  const target = row * DIVE_COLUMNS + col;
  return target < board.length && board[target] !== '#' ? target : undefined;
}

export function diveReady(board: readonly string[], route: readonly number[]): boolean {
  return board[route.at(-1)!] === 'G' && ['A', 'B'].every((mark) => route.includes(board.indexOf(mark)));
}

export const MOSAIC_TARGET = [0, 1, 2, 1, 3, 0, 3, 2, 1] as const;
export type MosaicMove = readonly [axis: 'row' | 'column', index: number];
const MOSAIC_SCRAMBLES = [
  [['row', 0], ['column', 2]],
  [['column', 0], ['row', 2], ['column', 1]],
  [['row', 1], ['column', 2], ['row', 0]],
] as const;

export function shiftMosaic(board: number[], [axis, index]: MosaicMove, step = 1): void {
  const cells = axis === 'row' ? [index * 3, index * 3 + 1, index * 3 + 2] : [index, index + 3, index + 6];
  const values = cells.map((cell) => board[cell]!);
  cells.forEach((cell, offset) => { board[cell] = values[(offset - step + 3) % 3]!; });
}

export function makeMosaic(round: number): number[] {
  const board: number[] = [...MOSAIC_TARGET];
  for (const move of MOSAIC_SCRAMBLES[round % MOSAIC_SCRAMBLES.length]!) shiftMosaic(board, move);
  return board;
}

const REEF_PROGRAMS = [
  [[0, 2, 4], [1, 3, 4]],
  [[0, 1, 2, 3], [1, 3, 4]],
  [[1, 3, 4], [0, 1, 2, 3]],
] as const;

export function reefGoals(round: number, wiring: readonly (readonly number[])[]): [number[], number[]] {
  const [first, second] = REEF_PROGRAMS[round % REEF_PROGRAMS.length]!;
  return [[...switchedLights(wiring, first)], [...switchedLights(wiring, second)]];
}

export function turnCompass(dials: number[], index: number): void {
  dials[index] = (dials[index]! + 1) % 4;
  if (index + 1 < dials.length) dials[index + 1] = (dials[index + 1]! + 3) % 4;
}
