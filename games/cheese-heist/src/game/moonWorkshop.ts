import type { WorkshopExtra } from './moonWorkshopExtras';

export type WorkshopStation = 'garland' | 'basket' | 'track' | 'constellation' | WorkshopExtra;
export const WORKSHOP_STATIONS: readonly WorkshopStation[] = [
  'garland', 'basket', 'track', 'constellation', 'mirror', 'mail', 'gearbox', 'lanterns',
];

export const GARLANDS = [
  { pattern: [0, 1, 2], holes: [4, 8] },
  { pattern: [2, 0, 1], holes: [5, 7] },
  { pattern: [1, 2, 0], holes: [3, 8] },
] as const;

export const BASKETS = [
  { target: 7, groups: [1, 4, 5, 3] },
  { target: 8, groups: [5, 2, 3, 4] },
  { target: 6, groups: [3, 5, 2, 1] },
] as const;

// Positions on a four-column, three-row board, in drawing order.
export const CONSTELLATIONS = [[1, 6, 8], [0, 5, 11], [3, 5, 10]] as const;

export function garlandSymbol(pattern: readonly number[], index: number): number {
  return pattern[index % pattern.length]!;
}

export function basketMatches(groups: readonly number[], target: number, picked: readonly number[]): boolean {
  return picked.length === 2 && picked[0] !== picked[1] && groups[picked[0]!]! + groups[picked[1]!]! === target;
}

export function constellationMatches(model: readonly number[], stars: ReadonlySet<number>): boolean {
  return stars.size === model.length && model.every((position) => stars.has(position));
}

// Compass directions in clockwise order. Track pieces have exactly two ports.
export const N = 0;
export const E = 1;
export const S = 2;
export const W = 3;
export type Direction = 0 | 1 | 2 | 3;
export type Ports = readonly [Direction, Direction];
export interface TrackTile {
  readonly col: number;
  readonly row: number;
  readonly ports: Ports;
  readonly turnable?: boolean;
}
export interface Track {
  readonly startRow: number;
  readonly endRow: number;
  readonly tiles: readonly TrackTile[];
}
export const GRID_STEPS = [[0, -1], [1, 0], [0, 1], [-1, 0]] as const;

export function rotatePorts(ports: Ports): Ports {
  return [((ports[0] + 1) % 4) as Direction, ((ports[1] + 1) % 4) as Direction];
}

export function makeTrack(round: number): Track {
  const flip = round % 2 !== 0;
  const startRow = flip ? 0 : 1;
  const endRow = 1 - startRow;
  const bendFirst = flip ? S : N;
  const bendSecond = flip ? N : S;
  return {
    startRow, endRow,
    tiles: [
      { col: 0, row: startRow, ports: [W, E] },
      { col: 1, row: startRow, ports: rotatePorts([W, bendFirst]), turnable: true },
      { col: 1, row: endRow, ports: rotatePorts(rotatePorts([bendSecond, E])), turnable: true },
      { col: 2, row: endRow, ports: round === 0 ? [W, E] : [N, S], turnable: round !== 0 },
      { col: 3, row: endRow, ports: [W, E] },
    ],
  };
}

/** Follow only connected rails. A gap or a loop cannot send the train to the gate. */
export function traceTrack({ startRow, endRow, tiles }: Track): readonly (TrackTile & { enter: Direction; exit: Direction })[] | undefined {
  const path: (TrackTile & { enter: Direction; exit: Direction })[] = [];
  let col = 0;
  let row = startRow;
  let enter: Direction = W;
  while (path.length < tiles.length) {
    const tile = tiles.find((item) => item.col === col && item.row === row);
    if (!tile?.ports.includes(enter) || path.some((item) => item.col === col && item.row === row)) return undefined;
    const exit = tile.ports[0] === enter ? tile.ports[1] : tile.ports[0];
    path.push({ ...tile, enter, exit });
    const [dx, dy] = GRID_STEPS[exit];
    col += dx;
    row += dy;
    if (col === 4 && row === endRow && exit === E) return path;
    enter = ((exit + 2) % 4) as Direction;
  }
  return undefined;
}
