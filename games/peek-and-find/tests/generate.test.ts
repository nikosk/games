import { describe, expect, it } from 'vitest';
import { findAll, generateSearch, maxLevel, searchLevel } from '../src/puzzles/sequence-search/generate';
import { makeRng } from '../src/rng';
import { themes } from '../src/themes';

describe('sequence search generator', () => {
  for (const theme of themes) {
    for (let level = 0; level <= maxLevel; level++) {
      it(`hides exactly one copy (${theme.id}, level ${level})`, () => {
        const settings = searchLevel(level);
        for (let seed = 1; seed <= 60; seed++) {
          const p = generateSearch(settings, theme.symbols, makeRng(seed * 977 + level));
          expect(p.grid).toHaveLength(p.cols * p.rows);
          expect(p.target).toHaveLength(settings.length);
          expect(new Set(p.target).size).toBe(p.target.length);
          expect(findAll(p.grid, p.cols, p.rows, p.target)).toEqual([p.answer]);
        }
      });
    }
  }

  it('also works with rows and columns swapped for portrait', () => {
    const s = searchLevel(maxLevel - 1);
    const p = generateSearch({ ...s, cols: s.rows, rows: s.cols }, themes[0]!.symbols, makeRng(5));
    expect(findAll(p.grid, p.cols, p.rows, p.target)).toHaveLength(1);
  });
});
