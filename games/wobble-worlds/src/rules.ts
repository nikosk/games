// Towers and rockets use remaining capacity. Frogs and monsters grow.
export const levels = [
  [
    [[3], [1, 2]],
    [[5], [2, 1, 2]],
    [
      [3, 4],
      [2, 3, 2],
    ],
    [
      [6, 4],
      [4, 3, 1, 2],
    ],
    [
      [5, 7, 3],
      [2, 4, 3, 1, 5],
    ],
  ],
  [
    [[], [6, 4]],
    [[], [3, 5, 2]],
    [[], [2, 1, 4, 3]],
    [[], [7, 6, 3, 4]],
    [[], [5, 3, 6, 2, 4]],
  ],
  [
    [[2], [1, 2]],
    [[2], [3, 1, 2]],
    [[3], [2, -1, 3]],
    [[2], [4, 1, -2, 2]],
    [[3], [4, -2, 2, 1]],
  ],
  [
    [[4], [1, 3]],
    [[6], [2, 3, 1]],
    [
      [4, 5],
      [2, 4, 3],
    ],
    [
      [7, 5],
      [3, 5, 1, 3],
    ],
    [
      [6, 8, 4],
      [4, 5, 3, 2, 4],
    ],
  ],
] as const;
export function combine(world: number, a: number, b: number) {
  if (world === 1) return a + b > 10 ? null : (a + b) % 10;
  if (world === 2) return b < a && a + b > 0 ? a + b : null;
  return b > a ? null : a - b;
}
