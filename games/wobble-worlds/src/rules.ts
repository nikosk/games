export const rockets = [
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
] as const;
export function combine(a: number, b: number) {
  return b > a ? null : a - b;
}
