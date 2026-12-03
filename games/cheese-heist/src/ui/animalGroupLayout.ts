// All three icons fit in the same square, including their outlines.
export const ANIMAL_ICON_SIZE = 80;
const GAP = 32;
const MAX_SIZE = 112;

/** Keep generous gaps between icons, even when a group needs two rows. */
export function layoutAnimalGroup(count: number, width: number, height: number, maxSize = MAX_SIZE) {
  const rows = count < 4 ? [count] : count === 4 ? [2, 2] : [3, 2];
  const columns = rows[0]!;
  const size = Math.min(
    maxSize,
    (width - (columns - 1) * GAP) / columns,
    (height - (rows.length - 1) * GAP) / rows.length,
  );
  const step = size + GAP;
  const positions = rows.flatMap((length, row) => Array.from({ length }, (_, column) => ({
    x: (column - (length - 1) / 2) * step,
    y: (row - (rows.length - 1) / 2) * step,
  })));
  return { size, positions };
}
