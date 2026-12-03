import { describe, expect, it } from 'vitest';
import { lightsMatch, switchedLights } from '../src/game/toyLights';
import { GARDEN_LIGHT_TARGET, GARDEN_LIGHT_WIRING, beeNeighbors, makeBeeTrail } from '../src/game/windUpGarden';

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

describe('Wind-Up Garden fireflies', () => {
  it('cancels a shared lamp when both connected switches are on', () => {
    expect([...switchedLights(GARDEN_LIGHT_WIRING, [0, 1])]).toEqual([0, 1, 3, 4]);
  });

  it('has a single combination that lights the whole row', () => {
    const solutions: number[][] = [];
    for (let mask = 0; mask < 2 ** GARDEN_LIGHT_WIRING.length; mask++) {
      const active = GARDEN_LIGHT_WIRING.map((_, i) => i).filter((i) => (mask & (1 << i)) !== 0);
      if (lightsMatch(switchedLights(GARDEN_LIGHT_WIRING, active), GARDEN_LIGHT_TARGET)) solutions.push(active);
    }
    expect(solutions).toEqual([[0, 1, 2]]);
  });
});
