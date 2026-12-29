import { describe, expect, it } from 'vitest';
import {
  collectFruits,
  createProgress,
  firstIncompleteLevel,
  isLevelComplete,
  LEVELS,
} from '../src/game/levels';
import { FRUITS } from '../src/game/rules';

describe('level goals', () => {
  it('starts every fruit at zero', () => {
    const progress = createProgress();
    for (const fruit of FRUITS) expect(progress[fruit]).toBe(0);
  });

  it('counts only pictured goals and caps them at the basket amount', () => {
    const level = LEVELS[0]!;
    const progress = { ...createProgress(), apple: 5, banana: 2 };
    const next = collectFruits(progress, ['apple', 'apple', 'banana', 'orange'], level);
    expect(next.apple).toBe(6);
    expect(next.banana).toBe(2);
    expect(next.orange).toBe(0);
    expect(progress.apple).toBe(5);
    expect(isLevelComplete(next, level)).toBe(true);
  });

  it('requires every goal in a multi-fruit level', () => {
    const level = LEVELS[2]!;
    const progress = { ...createProgress(), orange: 4, apple: 3 };
    expect(isLevelComplete(progress, level)).toBe(false);
    expect(isLevelComplete({ ...progress, apple: 4 }, level)).toBe(true);
  });

  it('chooses the first unfinished level and replays after all are finished', () => {
    expect(firstIncompleteLevel([])).toBe(0);
    expect(firstIncompleteLevel([0, 1])).toBe(2);
    expect(firstIncompleteLevel(LEVELS.map((_level, index) => index))).toBe(0);
  });
});
