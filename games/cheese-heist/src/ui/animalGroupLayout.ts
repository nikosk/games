// Bounds of the drawn rabbit, duck and fish, including their outlines.
export const ANIMAL_BOUNDS = [
  { left: -23, right: 23, top: -60, bottom: 42 },
  { left: -24, right: 24, top: -41, bottom: 29 },
  { left: -42, right: 30, top: -19, bottom: 19 },
] as const;

const GAP = 26;

/** Lay out the visible silhouettes, not their drawing origins. Keep the gap even when the art shrinks. */
export function layoutAnimalGroup(animal: number, count: number, width: number, height: number) {
  const { left, right, top, bottom } = ANIMAL_BOUNDS[animal]!;
  const rows = count < 4 ? [count] : count === 4 ? [2, 2] : [3, 2];
  const columns = rows[0]!;
  const scale = Math.min(
    0.95,
    (width - (columns - 1) * GAP) / (columns * (right - left)),
    (height - (rows.length - 1) * GAP) / (rows.length * (bottom - top)),
  );
  const stepX = (right - left) * scale + GAP;
  const stepY = (bottom - top) * scale + GAP;
  const offsetX = (left + right) * scale / 2;
  const offsetY = (top + bottom) * scale / 2;
  const positions = rows.flatMap((size, row) => Array.from({ length: size }, (_, column) => ({
    x: (column - (size - 1) / 2) * stepX - offsetX,
    y: (row - (rows.length - 1) / 2) * stepY - offsetY,
  })));
  return { scale, positions };
}
