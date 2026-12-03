export function gridNeighbors(cell: number, columns: number, count: number): number[] {
  const row = Math.floor(cell / columns);
  return [cell - columns, cell + columns, cell - 1, cell + 1].filter((next) =>
    next >= 0 && next < count && (
      Math.abs(cell - next) === columns || Math.floor(next / columns) === row
    ),
  );
}
