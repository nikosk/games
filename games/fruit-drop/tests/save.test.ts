import { describe, expect, it } from 'vitest';
import { LEVELS } from '../src/game/levels';
import { loadSave, parseSave, SAVE_KEY, storeSave, type SaveStorage } from '../src/game/save';

class MemoryStorage implements SaveStorage {
  value: string | null = null;
  getItem(key: string): string | null {
    return key === SAVE_KEY ? this.value : null;
  }
  setItem(key: string, value: string): void {
    if (key === SAVE_KEY) this.value = value;
  }
}

describe('saved progress', () => {
  it('uses a fresh save for missing or corrupt data', () => {
    expect(parseSave(null)).toEqual({ completed: [], muted: false });
    expect(parseSave('{nope')).toEqual({ completed: [], muted: false });
  });

  it('filters invalid levels and duplicate completions', () => {
    const save = parseSave(JSON.stringify({ completed: [0, 0, -1, 99, 1.5, '2', 2], muted: true }));
    expect(save).toEqual({ completed: [0, 2], muted: true });
  });

  it('round-trips through storage', () => {
    const storage = new MemoryStorage();
    storeSave(storage, { completed: [0, 2], muted: true });
    expect(loadSave(storage)).toEqual({ completed: [0, 2], muted: true });
  });

  it('keeps playing when storage is unavailable', () => {
    const storage: SaveStorage = {
      getItem: () => { throw new Error('blocked'); },
      setItem: () => { throw new Error('blocked'); },
    };
    expect(loadSave(storage)).toEqual({ completed: [], muted: false });
    expect(() => storeSave(storage, { completed: [0], muted: false })).not.toThrow();
  });

  it('accepts every real level index', () => {
    const completed = LEVELS.map((_level, index) => index);
    expect(parseSave(JSON.stringify({ completed })).completed).toEqual(completed);
  });
});
