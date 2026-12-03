export type WorkshopExtra = 'mirror' | 'mail' | 'gearbox' | 'lanterns';

// Two symbols (moon and star) are enough; null is a blank pane in the model.
export type MirrorMark = 0 | 1 | null;
export const MIRRORS: ReadonlyArray<{ model: readonly MirrorMark[]; etched: readonly number[] }> = [
  { model: [0, null, 1, null, 1, 0, 1, 0, null], etched: [0, 4] },
  { model: [1, 0, null, 0, null, 1, null, 1, 0], etched: [1, 7] },
  { model: [null, 1, 0, 1, 0, null, 0, null, 1], etched: [2, 8] },
];

export function mirrorCell(index: number): number {
  return Math.floor(index / 3) * 3 + 2 - index % 3;
}

export function mirrorMatches(model: readonly MirrorMark[], reflection: readonly MirrorMark[]): boolean {
  return reflection.length === model.length && model.every((value, i) => value === reflection[mirrorCell(i)]);
}

export const MAIL_ROUNDS = [
  { doors: [0, 3, 1, 2], parcels: [2, 1, 0, 3] },
  { doors: [3, 2, 1, 0], parcels: [1, 0, 3, 2] },
  { doors: [2, 0, 3, 1], parcels: [0, 3, 2, 1] },
] as const;

export function mailMark(id: number) {
  return { color: Math.floor(id / 2), symbol: id % 2 };
}

export function mailMatches(parcel: number, door: number): boolean {
  const a = mailMark(parcel);
  const b = mailMark(door);
  return a.color === b.color && a.symbol === b.symbol;
}

export type Cell = readonly [number, number];
export const TRAY_WIDTH = 4;
export const TRAY_HEIGHT = 3;
export const GEARBOXES: ReadonlyArray<readonly (readonly Cell[])[]> = [
  [
    [[0, 0], [0, 1], [1, 1]],
    [[0, 0], [1, 0], [1, 1], [2, 0]],
    [[0, 1], [0, 2], [1, 0], [1, 1], [1, 2]],
  ],
  [
    [[0, 0], [1, 0], [1, 1]],
    [[0, 1], [1, 0], [1, 1], [2, 1]],
    [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1]],
  ],
];

export function trayCells(piece: readonly Cell[], [x, y]: Cell): Cell[] {
  return piece.map(([dx, dy]) => [x + dx, y + dy]);
}

export function fitsTray(piece: readonly Cell[], anchor: Cell, occupied: readonly Cell[]): boolean {
  return trayCells(piece, anchor).every(([x, y]) => x >= 0 && x < TRAY_WIDTH && y >= 0 && y < TRAY_HEIGHT
    && !occupied.some(([otherX, otherY]) => x === otherX && y === otherY));
}

export const LANTERN_COUNT = 5;
export const LANTERN_ROUNDS = [
  [[0, 2, 4], [0, 1, 2], [1, 3], [1, 4]],
  [[2, 4], [0, 2, 3], [1, 2], [0, 1, 3]],
  [[0, 3], [1, 3, 4], [0, 1, 4], [0, 2]],
] as const;

export function litLanterns(wiring: readonly (readonly number[])[], switches: readonly number[]): ReadonlySet<number> {
  return new Set(switches.flatMap((id) => wiring[id] ?? []));
}

export function lanternsSolved(wiring: readonly (readonly number[])[], switches: readonly number[]): boolean {
  return switches.length === 2 && new Set(switches).size === 2 && litLanterns(wiring, switches).size === LANTERN_COUNT;
}
