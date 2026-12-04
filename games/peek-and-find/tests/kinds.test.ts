import { describe, expect, it } from 'vitest';
import { findAllLevel, generateFindAll, maxLevel as findMax } from '../src/puzzles/find-all/generate';
import { generateNext, maxLevel as nextMax, nextLevel } from '../src/puzzles/next-in-line/generate';
import { makeRng } from '../src/rng';
import { themes } from '../src/themes';

describe('find them all', () => {
  for (let level = 0; level <= findMax; level++) {
    it(`places the right number of targets (level ${level})`, () => {
      const s = findAllLevel(level);
      for (let seed = 1; seed <= 50; seed++) {
        const p = generateFindAll(s, themes[0]!.symbols, makeRng(seed));
        expect(p.grid).toHaveLength(s.cols * s.rows);
        expect(p.answer.length).toBeGreaterThanOrEqual(s.minTargets);
        expect(p.answer.length).toBeLessThanOrEqual(s.maxTargets);
        expect(p.answer.every((i) => p.grid[i] === p.target)).toBe(true);
        expect(p.grid.filter((g) => g === p.target)).toHaveLength(p.answer.length);
        expect(new Set(p.grid).size).toBe(Math.min(s.symbolCount, s.cols * s.rows));
      }
    });
  }
});

describe('what comes next', () => {
  for (let level = 0; level <= nextMax; level++) {
    it(`builds a clear repeating pattern (level ${level})`, () => {
      const s = nextLevel(level);
      for (const theme of themes) {
        for (let seed = 1; seed <= 50; seed++) {
          const p = generateNext(s, theme.symbols, makeRng(seed * 31 + level));
          const full = [...p.shown, p.answer];
          const unitLength = s.units.find((u) => {
            const period = u.length;
            return full.every((x, i) => i < period || x === full[i - period]) && p.shown.length >= period * 2;
          });
          expect(unitLength).toBeDefined();
          expect(p.choices).toHaveLength(s.choices);
          expect(new Set(p.choices).size).toBe(s.choices);
          expect(p.choices.filter((c) => c === p.answer)).toHaveLength(1);
        }
      }
    });
  }
});
