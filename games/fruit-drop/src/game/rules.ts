export const FRUITS = ['apple', 'banana', 'orange', 'grape', 'strawberry'] as const;
export type Fruit = (typeof FRUITS)[number];

export const ROW_COUNT = 4;
export const COLUMN_COUNT = 4;
export const CELL_COUNT = ROW_COUNT * COLUMN_COUNT;

export interface Swap {
  readonly first: number;
  readonly second: number;
}

export interface Movement {
  readonly from: number;
  readonly to: number;
  readonly fruit: Fruit;
}

export interface AddedFruit {
  readonly index: number;
  readonly fruit: Fruit;
}

export interface CollapseResult {
  readonly board: Fruit[];
  readonly movements: readonly Movement[];
  readonly added: readonly AddedFruit[];
}

export function cellIndex(row: number, column: number): number {
  return row * COLUMN_COUNT + column;
}

export function rowOf(index: number): number {
  return Math.floor(index / COLUMN_COUNT);
}

export function columnOf(index: number): number {
  return index % COLUMN_COUNT;
}

function isCell(index: number): boolean {
  return Number.isInteger(index) && index >= 0 && index < CELL_COUNT;
}

export function areNeighbors(first: number, second: number): boolean {
  if (!isCell(first) || !isCell(second) || first === second) return false;
  return Math.abs(rowOf(first) - rowOf(second)) + Math.abs(columnOf(first) - columnOf(second)) === 1;
}

export function swapFruits(board: readonly Fruit[], first: number, second: number): Fruit[] | undefined {
  if (board.length !== CELL_COUNT || !areNeighbors(first, second)) return undefined;
  const swapped = [...board];
  swapped[first] = board[second]!;
  swapped[second] = board[first]!;
  return swapped;
}

/** Return every cell in a horizontal or vertical run of at least three. */
export function findMatches(board: readonly Fruit[]): number[] {
  if (board.length !== CELL_COUNT) return [];
  const matches = new Set<number>();

  for (let row = 0; row < ROW_COUNT; row += 1) {
    let start = 0;
    for (let column = 1; column <= COLUMN_COUNT; column += 1) {
      const first = board[cellIndex(row, start)];
      const current = column < COLUMN_COUNT ? board[cellIndex(row, column)] : undefined;
      if (first !== undefined && current === first) continue;
      if (first !== undefined && column - start >= 3) {
        for (let at = start; at < column; at += 1) matches.add(cellIndex(row, at));
      }
      start = column;
    }
  }

  for (let column = 0; column < COLUMN_COUNT; column += 1) {
    let start = 0;
    for (let row = 1; row <= ROW_COUNT; row += 1) {
      const first = board[cellIndex(start, column)];
      const current = row < ROW_COUNT ? board[cellIndex(row, column)] : undefined;
      if (first !== undefined && current === first) continue;
      if (first !== undefined && row - start >= 3) {
        for (let at = start; at < row; at += 1) matches.add(cellIndex(at, column));
      }
      start = row;
    }
  }

  return [...matches].sort((a, b) => a - b);
}

export function isValidSwap(board: readonly Fruit[], first: number, second: number): boolean {
  const swapped = swapFruits(board, first, second);
  if (!swapped) return false;
  return findMatches(swapped).some((index) => index === first || index === second);
}

/** Find all useful swaps, looking only right and down so each pair appears once. */
export function findHints(board: readonly Fruit[]): Swap[] {
  const hints: Swap[] = [];
  for (let row = 0; row < ROW_COUNT; row += 1) {
    for (let column = 0; column < COLUMN_COUNT; column += 1) {
      const first = cellIndex(row, column);
      const candidates = [
        column + 1 < COLUMN_COUNT ? cellIndex(row, column + 1) : -1,
        row + 1 < ROW_COUNT ? cellIndex(row + 1, column) : -1,
      ];
      for (const second of candidates) {
        if (isValidSwap(board, first, second)) hints.push({ first, second });
      }
    }
  }
  return hints;
}

function checkedFruitCount(fruitCount: number): number {
  if (!Number.isInteger(fruitCount) || fruitCount < 4 || fruitCount > FRUITS.length) {
    throw new RangeError(`Fruit count must be between 4 and ${FRUITS.length}.`);
  }
  return fruitCount;
}

function randomFruit(random: () => number, fruitCount: number): Fruit {
  const index = Math.max(0, Math.min(fruitCount - 1, Math.floor(random() * fruitCount)));
  return FRUITS[index]!;
}

/** Build a stable board with no starting matches and at least one useful swap. */
export function createBoard(random: () => number = Math.random, fruitCount = 4): Fruit[] {
  checkedFruitCount(fruitCount);

  for (let attempt = 0; attempt < 100; attempt += 1) {
    const board: Fruit[] = [];
    for (let row = 0; row < ROW_COUNT; row += 1) {
      for (let column = 0; column < COLUMN_COUNT; column += 1) {
        const blocked = new Set<Fruit>();
        if (column >= 2) {
          const first = board[cellIndex(row, column - 2)];
          const second = board[cellIndex(row, column - 1)];
          if (first !== undefined && first === second) blocked.add(first);
        }
        if (row >= 2) {
          const first = board[cellIndex(row - 2, column)];
          const second = board[cellIndex(row - 1, column)];
          if (first !== undefined && first === second) blocked.add(first);
        }
        const choices = FRUITS.slice(0, fruitCount).filter((fruit) => !blocked.has(fruit));
        const index = Math.max(0, Math.min(choices.length - 1, Math.floor(random() * choices.length)));
        board.push(choices[index]!);
      }
    }
    if (findHints(board).length > 0) return board;
  }

  // A deterministic stable board with a useful swap at cells 2 and 6.
  const [apple, banana, orange, grape] = FRUITS;
  return [
    apple!, apple!, banana!, orange!,
    banana!, orange!, apple!, grape!,
    orange!, grape!, banana!, apple!,
    grape!, apple!, orange!, banana!,
  ];
}

/** Clear cells, drop survivors within each column, and fill the top with new fruit. */
export function collapseAndRefill(
  board: readonly Fruit[],
  cleared: readonly number[],
  random: () => number = Math.random,
  fruitCount = 4,
): CollapseResult {
  checkedFruitCount(fruitCount);
  if (board.length !== CELL_COUNT) throw new RangeError('A board must have sixteen cells.');
  const clearedCells = new Set(cleared.filter(isCell));
  const next = [...board];
  const movements: Movement[] = [];
  const added: AddedFruit[] = [];

  for (let column = 0; column < COLUMN_COUNT; column += 1) {
    let writeRow = ROW_COUNT - 1;
    for (let readRow = ROW_COUNT - 1; readRow >= 0; readRow -= 1) {
      const from = cellIndex(readRow, column);
      if (clearedCells.has(from)) continue;
      const to = cellIndex(writeRow, column);
      const fruit = board[from]!;
      next[to] = fruit;
      movements.push({ from, to, fruit });
      writeRow -= 1;
    }
    for (let row = writeRow; row >= 0; row -= 1) {
      const index = cellIndex(row, column);
      const fruit = randomFruit(random, fruitCount);
      next[index] = fruit;
      added.push({ index, fruit });
    }
  }

  return { board: next, movements, added };
}
