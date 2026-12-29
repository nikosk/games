import { describe, expect, it } from 'vitest';
import {
  areNeighbors,
  CELL_COUNT,
  collapseAndRefill,
  createBoard,
  findHints,
  findMatches,
  isValidSwap,
  swapFruits,
  type Fruit,
} from '../src/game/rules';

const apple = 'apple' as const;
const banana = 'banana' as const;
const orange = 'orange' as const;
const grape = 'grape' as const;

function stableBoard(): Fruit[] {
  return [
    apple, apple, banana, orange,
    banana, orange, apple, grape,
    orange, grape, banana, apple,
    grape, apple, orange, banana,
  ];
}

function seededRandom(seed: number): () => number {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

describe('board creation', () => {
  it.each([4, 5])('creates a stable, playable board with %i fruit types', (fruitCount) => {
    for (let seed = 1; seed <= 20; seed += 1) {
      const board = createBoard(seededRandom(seed), fruitCount);
      expect(board).toHaveLength(CELL_COUNT);
      expect(findMatches(board)).toEqual([]);
      expect(findHints(board).length).toBeGreaterThan(0);
      expect(board.every((fruit) => ['apple', 'banana', 'orange', 'grape', 'strawberry'].slice(0, fruitCount).includes(fruit))).toBe(true);
    }
  });

  it('is deterministic with the same random source', () => {
    expect(createBoard(seededRandom(42))).toEqual(createBoard(seededRandom(42)));
  });

  it('rejects unsupported fruit counts', () => {
    expect(() => createBoard(Math.random, 3)).toThrow(RangeError);
    expect(() => createBoard(Math.random, 6)).toThrow(RangeError);
  });

  it.each([0, 0.999999])('still creates a playable board when random returns %f', (value) => {
    const board = createBoard(() => value);
    expect(findMatches(board)).toEqual([]);
    expect(findHints(board).length).toBeGreaterThan(0);
  });
});

describe('matching and swapping', () => {
  it('finds horizontal and vertical runs without duplicate overlap cells', () => {
    const board: Fruit[] = [
      banana, banana, apple, orange,
      apple, apple, apple, orange,
      orange, grape, apple, banana,
      grape, orange, orange, banana,
    ];
    expect(findMatches(board)).toEqual([2, 4, 5, 6, 10]);
  });

  it('includes every cell in a run of four', () => {
    const board = stableBoard();
    board.splice(0, 4, apple, apple, apple, apple);
    expect(findMatches(board)).toEqual([0, 1, 2, 3]);
  });

  it('ignores malformed boards', () => {
    expect(findMatches([apple, apple, apple])).toEqual([]);
  });

  it('accepts only orthogonal in-board neighbors', () => {
    expect(areNeighbors(0, 1)).toBe(true);
    expect(areNeighbors(0, 4)).toBe(true);
    expect(areNeighbors(0, 5)).toBe(false);
    expect(areNeighbors(3, 4)).toBe(false);
    expect(areNeighbors(0, 0)).toBe(false);
    expect(areNeighbors(-1, 0)).toBe(false);
    expect(areNeighbors(0, 16)).toBe(false);
  });

  it('swaps a copy and rejects invalid pairs', () => {
    const board = stableBoard();
    const swapped = swapFruits(board, 2, 6)!;
    expect(swapped).not.toBe(board);
    expect(swapped[2]).toBe(apple);
    expect(swapped[6]).toBe(banana);
    expect(board[2]).toBe(banana);
    expect(swapFruits(board, 0, 5)).toBeUndefined();
  });

  it('allows a swap only when it makes a match involving a swapped cell', () => {
    const board = stableBoard();
    expect(isValidSwap(board, 2, 6)).toBe(true);
    expect(isValidSwap(board, 0, 1)).toBe(false);
    expect(isValidSwap(board, 0, 5)).toBe(false);
    expect(findHints(board)).toContainEqual({ first: 2, second: 6 });
  });

  it('lists each useful pair only once', () => {
    const hints = findHints(createBoard(seededRandom(7)));
    const keys = hints.map((hint) => [hint.first, hint.second].sort((a, b) => a - b).join('-'));
    expect(new Set(keys).size).toBe(keys.length);
  });
});

describe('falling fruit', () => {
  it('drops survivors and refills cleared bottom cells', () => {
    const board: Fruit[] = [
      apple, banana, orange, grape,
      banana, orange, grape, apple,
      orange, grape, apple, banana,
      grape, apple, banana, orange,
    ];
    const result = collapseAndRefill(board, [12, 13, 14, 15], () => 0, 4);
    expect(result.board).toEqual([
      apple, apple, apple, apple,
      apple, banana, orange, grape,
      banana, orange, grape, apple,
      orange, grape, apple, banana,
    ]);
    expect(result.movements).toHaveLength(12);
    expect(result.movements).toContainEqual({ from: 8, to: 12, fruit: orange });
    expect(result.added.map((added) => added.index)).toEqual([0, 1, 2, 3]);
    expect(board[12]).toBe(grape);
  });

  it('refills every cell when the whole board clears', () => {
    const result = collapseAndRefill(stableBoard(), Array.from({ length: 16 }, (_, index) => index), () => 0.99, 4);
    expect(result.movements).toEqual([]);
    expect(result.added).toHaveLength(16);
    expect(result.board.every((fruit) => fruit === grape)).toBe(true);
  });

  it('rejects a malformed board', () => {
    expect(() => collapseAndRefill([apple], [], Math.random, 4)).toThrow(RangeError);
  });
});
