import { gridNeighbors } from './tileGrid';
import { switchedLights } from './toyLights';

export const FINALE_ROUNDS = [
  { parade: [2, 0, 3, 1], chorus: [0, 2, 1, 0, 2], groups: [2, 3, 4, 6], balance: 7, dials: [2, 0, 1] },
  { parade: [1, 3, 0, 2], chorus: [2, 1, 2, 0, 1], groups: [1, 3, 4, 5], balance: 8, dials: [1, 3, 1] },
  { parade: [3, 1, 2, 0], chorus: [1, 0, 2, 2, 1], groups: [2, 3, 5, 6], balance: 9, dials: [3, 0, 2] },
] as const;

export const FINALE_MIRRORS = [
  [0, null, 2, 1, 2, null, 0, 1, null],
  [null, 1, 0, 2, 0, null, 2, null, 1],
  [2, 0, null, null, 1, 2, 1, null, 0],
] as const;

export const CRATE_GOAL = [0, 1, 2, 3, 4, null] as const;
const CRATE_SCRAMBLES = [[4, 1, 0, 3, 4], [2, 1, 4, 3, 0], [4, 3, 0, 1, 2, 5]] as const;

export function slideCrate(pieces: Array<number | null>, cell: number): boolean {
  const empty = pieces.indexOf(null);
  if (!gridNeighbors(empty, 3, pieces.length).includes(cell)) return false;
  pieces[empty] = pieces[cell]!;
  pieces[cell] = null;
  return true;
}

export function makeCrate(round: number): Array<number | null> {
  const pieces = [...CRATE_GOAL] as Array<number | null>;
  for (const cell of CRATE_SCRAMBLES[round % CRATE_SCRAMBLES.length]!) slideCrate(pieces, cell);
  return pieces;
}

export function makeToyTrail(round: number): string[] {
  const layouts = [
    ['S.#.', '#.A.', 'B..G'],
    ['B.#G', '..A.', 'S.#.'],
    ['#.AG', '#..#', 'B.S.'],
  ] as const;
  return layouts[round % layouts.length]!.flatMap((row) => [...row]);
}

export const FINALE_LIGHT_WIRING = [[0, 1, 2], [1, 3], [2, 4, 5], [0, 3, 4], [1, 5]] as const;
const FINALE_LIGHT_SOLUTIONS = [[0, 2, 4], [1, 3, 4], [0, 1, 2, 3]] as const;

export function finaleLightTarget(round: number): number[] {
  return [...switchedLights(FINALE_LIGHT_WIRING, FINALE_LIGHT_SOLUTIONS[round % FINALE_LIGHT_SOLUTIONS.length]!)];
}

export function turnLinkedDial(dials: number[], index: number): void {
  dials[index] = (dials[index]! + 1) % 4;
  if (index + 1 < dials.length) dials[index + 1] = (dials[index + 1]! + 1) % 4;
}
