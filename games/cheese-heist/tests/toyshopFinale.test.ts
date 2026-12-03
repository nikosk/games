import { describe, expect, it } from 'vitest';
import { gridNeighbors } from '../src/game/tileGrid';
import { lightsMatch, switchedLights } from '../src/game/toyLights';
import {
  CRATE_GOAL, FINALE_LIGHT_WIRING, FINALE_ROUNDS, finaleLightTarget, makeCrate, makeToyTrail,
  slideCrate, turnLinkedDial,
} from '../src/game/toyshopFinale';

describe('Clockwork Carnival rounds', () => {
  for (const [round, setup] of FINALE_ROUNDS.entries()) {
    it(`round ${round + 1} has one pair that balances the scale`, () => {
      const { groups, balance } = setup;
      const pairs = groups.flatMap((first, i) => groups.slice(i + 1).filter((second) => first + second === balance));
      expect(pairs).toHaveLength(1);
    });

    it(`round ${round + 1} has a reachable route through both tickets`, () => {
      const trail = makeToyTrail(round);
      const reachable = new Set([trail.indexOf('S')]);
      for (const cell of reachable) {
        for (const next of gridNeighbors(cell, 4, trail.length)) {
          if (trail[next] !== '#') reachable.add(next);
        }
      }
      for (const mark of ['A', 'B', 'G']) expect(reachable).toContain(trail.indexOf(mark));
    });

    it(`round ${round + 1} starts scrambled and can solve the picture crate`, () => {
      const start = makeCrate(round);
      const pending = [start];
      const visited = new Set([start.join()]);
      expect(start).not.toEqual(CRATE_GOAL);
      for (const state of pending) {
        if (state.every((piece, index) => piece === CRATE_GOAL[index])) return;
        for (const cell of gridNeighbors(state.indexOf(null), 3, state.length)) {
          const next = [...state];
          expect(slideCrate(next, cell)).toBe(true);
          if (visited.has(next.join())) continue;
          visited.add(next.join());
          pending.push(next);
        }
      }
      throw new Error('No route to the crate model');
    });

    it(`round ${round + 1} takes several switches to match its light pattern`, () => {
      const goal = finaleLightTarget(round);
      const solutions: number[][] = [];
      for (let mask = 0; mask < 2 ** FINALE_LIGHT_WIRING.length; mask++) {
        const active = FINALE_LIGHT_WIRING.map((_, i) => i).filter((i) => (mask & (1 << i)) !== 0);
        if (lightsMatch(switchedLights(FINALE_LIGHT_WIRING, active), goal)) solutions.push(active);
      }
      expect(solutions).toHaveLength(1);
      expect(solutions[0]!.length).toBeGreaterThanOrEqual(3);
    });

    it(`round ${round + 1} can align all three linked dials`, () => {
      const positions = [0, 0, 0];
      setup.dials.forEach((value, i) => {
        for (let steps = 0; positions[i] !== value && steps < 4; steps++) turnLinkedDial(positions, i);
      });
      expect(positions).toEqual(setup.dials);
    });
  }
});
