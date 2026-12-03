import { describe, expect, it } from 'vitest';
import { E, N, S, W } from '../src/game/moonWorkshop';
import { lightsMatch, switchedLights } from '../src/game/toyLights';
import { FINALE_LIGHT_WIRING } from '../src/game/toyshopFinale';
import {
  DIVE_LIMIT, MOSAIC_TARGET, UNDERSEA_ROUNDS, diveReady, diveStep, makeDive, makeMosaic,
  pearlTotal, reefGoals, shiftMosaic, turnCompass,
} from '../src/game/underseaTheatre';

describe('Undersea Theatre rounds', () => {
  for (const [round, setup] of UNDERSEA_ROUNDS.entries()) {
    it(`round ${round + 1} has one pair of trays that supplies both pearl counts`, () => {
      const solutions = setup.pearls.flatMap((_, i) => setup.pearls.flatMap((_, j) =>
        j > i && pearlTotal(setup.pearls, [i, j]).every((amount, colour) => amount === setup.pearlGoal[colour])
          ? [[i, j]] : [],
      ));
      expect(solutions).toHaveLength(1);
    });

    it(`round ${round + 1} can visit both buoys and dock within the plan strip`, () => {
      const board = makeDive(round);
      const paths = [[board.indexOf('S')]];
      for (const path of paths) {
        if (diveReady(board, path)) return;
        if (path.length > DIVE_LIMIT) continue;
        for (const direction of [N, E, S, W] as const) {
          const next = diveStep(board, path.at(-1)!, direction);
          if (next !== undefined) paths.push([...path, next]);
        }
      }
      throw new Error('No plan to visit both buoys and dock');
    });

    it(`round ${round + 1} starts scrambled and can solve the mosaic in six shifts`, () => {
      const board = makeMosaic(round);
      const visited = new Set([board.join()]);
      const states = [{ board, depth: 0 }];
      expect(board).not.toEqual(MOSAIC_TARGET);
      for (const state of states) {
        if (state.board.every((mark, i) => mark === MOSAIC_TARGET[i])) return;
        if (state.depth === 6) continue;
        for (const axis of ['row', 'column'] as const) {
          for (let i = 0; i < 3; i++) {
            const next = [...state.board];
            shiftMosaic(next, [axis, i]);
            if (visited.has(next.join())) continue;
            visited.add(next.join());
            states.push({ board: next, depth: state.depth + 1 });
          }
        }
      }
      throw new Error('No short route to the mosaic target');
    });

    it(`round ${round + 1} requires at least three switch changes between the two light patterns`, () => {
      const goals = reefGoals(round, FINALE_LIGHT_WIRING);
      const configurations = goals.map((target) => {
        const solutions = [];
        for (let mask = 0; mask < 2 ** FINALE_LIGHT_WIRING.length; mask++) {
          const wires = FINALE_LIGHT_WIRING.map((_, i) => i).filter((i) => (mask & (1 << i)) !== 0);
          if (lightsMatch(switchedLights(FINALE_LIGHT_WIRING, wires), target)) solutions.push(wires);
        }
        expect(solutions).toHaveLength(1);
        return solutions[0]!;
      });
      const [a, b] = configurations;
      const changed = [...a!.filter((i) => !b!.includes(i)), ...b!.filter((i) => !a!.includes(i))];
      expect(changed.length).toBeGreaterThanOrEqual(3);
    });

    it(`round ${round + 1} can align all four counter-turning compasses`, () => {
      const dials = [0, 0, 0, 0];
      setup.dials.forEach((value, i) => {
        for (let steps = 0; dials[i] !== value && steps < 4; steps++) turnCompass(dials, i);
      });
      expect(dials).toEqual(setup.dials);
    });
  }
});
