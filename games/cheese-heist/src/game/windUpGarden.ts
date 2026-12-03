export type GardenFlower = 1 | 2 | 3;

const FLOWER_BED: readonly (GardenFlower | null)[] = [
  3, 1, 2, 3,
  null, 2, 1, null,
  1, 3, 2, 3,
];
const BEE_CLUES = [2, 3, 2, 1] as const;
export const BED_COLUMNS = 4;

export function makeBeeTrail(round: number) {
  const mirror = (cell: number): number =>
    round % 2 === 0 ? cell : cell + BED_COLUMNS - 1 - 2 * (cell % BED_COLUMNS);
  const bloom = (flower: GardenFlower): GardenFlower => ((flower - 1 + round) % 3 + 1) as GardenFlower;
  return {
    flowers: FLOWER_BED.map((_, cell) => {
      const flower = FLOWER_BED[mirror(cell)] ?? null;
      return flower === null ? null : bloom(flower);
    }),
    clues: BEE_CLUES.map(bloom),
    start: mirror(4),
    finish: mirror(7),
  };
}

export function beeNeighbors(cell: number, flowerCount: number): number[] {
  return [cell - BED_COLUMNS, cell + BED_COLUMNS, cell - 1, cell + 1].filter((next) =>
    next >= 0 && next < flowerCount && (
      Math.abs(cell - next) === BED_COLUMNS || Math.floor(cell / BED_COLUMNS) === Math.floor(next / BED_COLUMNS)
    ),
  );
}

export const GARDEN_ROUNDS = [
  { pots: [1, 3, 2], blooms: [2, 1, 3], wheels: [1, 3], frogs: [0, 2, 1] },
  { pots: [2, 1, 3], blooms: [3, 2, 1], wheels: [2, 1], frogs: [2, 0, 2] },
  { pots: [3, 2, 1], blooms: [1, 3, 2], wheels: [3, 2], frogs: [1, 2, 0] },
] as const;
