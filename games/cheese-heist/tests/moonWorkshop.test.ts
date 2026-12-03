import { expect, it } from 'vitest';
import {
  BASKETS, CONSTELLATIONS, GARLANDS, basketMatches, constellationMatches, garlandSymbol,
  makeTrack, rotatePorts, traceTrack, type TrackTile,
} from '../src/game/moonWorkshop';

it('leaves a visible example of every symbol and two different holes in each garland', () => {
  for (const { pattern, holes } of GARLANDS) {
    const gaps: readonly number[] = holes;
    const visible = Array.from({ length: 9 }, (_, i) => i)
      .filter((i) => !gaps.includes(i)).map((i) => garlandSymbol(pattern, i));
    expect(new Set(visible)).toEqual(new Set(pattern));
    expect(garlandSymbol(pattern, holes[0])).not.toBe(garlandSymbol(pattern, holes[1]));
  }
});

it('gives each basket exactly one pair of different cards that sums to its target', () => {
  for (const { target, groups } of BASKETS) {
    let matches = 0;
    groups.forEach((value, i) => {
      expect(value).toBeGreaterThanOrEqual(1);
      expect(value).toBeLessThanOrEqual(5);
      expect(basketMatches(groups, target, [i])).toBe(false);
      for (let j = i + 1; j < groups.length; j++) if (basketMatches(groups, target, [i, j])) matches++;
    });
    expect(matches).toBe(1);
  }
  expect(basketMatches([3], 6, [0, 0])).toBe(false);
});

it('accepts constellation stars in any order, but not a partial match or extra stars', () => {
  for (const model of CONSTELLATIONS) {
    expect(model.every((position) => position >= 0 && position < 12)).toBe(true);
    expect(constellationMatches(model, new Set([...model].reverse()))).toBe(true);
    expect(constellationMatches(model, new Set(model.slice(1)))).toBe(false);
    expect(constellationMatches(model, new Set([...model, 12]))).toBe(false);
  }
});

it.each([0, 1, 2])('has exactly one physical route in track round %i, and starts disconnected', (round) => {
  const track = makeTrack(round);
  expect(traceTrack(track)).toBeUndefined();
  const solutions: TrackTile[][] = [];
  const tryTiles = (placed: TrackTile[]): void => {
    const tile = track.tiles[placed.length];
    if (!tile) {
      if (traceTrack({ ...track, tiles: placed })) solutions.push(placed);
      return;
    }
    let ports = tile.ports;
    const straight = (ports[0] + 2) % 4 === ports[1];
    const turns = !tile.turnable ? 1 : straight ? 2 : 4;
    for (let i = 0; i < turns; i++) {
      tryTiles([...placed, { ...tile, ports }]);
      ports = rotatePorts(ports);
    }
  };
  tryTiles([]);
  expect(solutions).toHaveLength(1);
  const path = traceTrack({ ...track, tiles: solutions[0]! });
  expect(path?.map((tile) => tile.col)).toEqual([0, 1, 1, 2, 3]);
  expect(path?.at(-1)?.row).toBe(track.endRow);
});
