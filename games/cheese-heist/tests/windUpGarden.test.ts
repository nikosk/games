import { describe, expect, it } from 'vitest';
import { beeNeighbors, makeBeeTrail } from '../src/game/windUpGarden';

describe('Wind-Up Garden bee trail', () => {
  it('only offers flowers one step away on the board', () => {
    expect(beeNeighbors(3, 12)).toEqual([7, 2]);
    expect(beeNeighbors(8, 12)).toEqual([4, 9]);
  });

  it('has a single valid next flower at each step and ends beside the goal', () => {
    for (let round = 0; round < 6; round++) {
      const { flowers, start, finish, clues } = makeBeeTrail(round);
      let cell = start;
      const visited = new Set([start]);
      for (const clue of clues) {
        const choices = beeNeighbors(cell, flowers.length)
          .filter((neighbor) => !visited.has(neighbor) && flowers[neighbor] === clue);
        expect(choices).toHaveLength(1);
        cell = choices[0]!;
        visited.add(cell);
      }
      expect(beeNeighbors(cell, flowers.length)).toContain(finish);
    }
  });
});
