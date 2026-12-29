import { LEVELS } from './levels';

export const SAVE_KEY = 'fruit-drop-v1';

export interface SaveData {
  readonly completed: readonly number[];
  readonly muted: boolean;
}

export interface SaveStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export function parseSave(raw: string | null): SaveData {
  if (!raw) return { completed: [], muted: false };
  try {
    const value = JSON.parse(raw) as Partial<SaveData>;
    const completed = Array.isArray(value.completed)
      ? [...new Set(value.completed.filter((index): index is number => (
        Number.isInteger(index) && index >= 0 && index < LEVELS.length
      )))]
      : [];
    return { completed, muted: value.muted === true };
  } catch {
    return { completed: [], muted: false };
  }
}

export function loadSave(storage: SaveStorage): SaveData {
  try {
    return parseSave(storage.getItem(SAVE_KEY));
  } catch {
    return { completed: [], muted: false };
  }
}

export function storeSave(storage: SaveStorage, save: SaveData): void {
  try {
    storage.setItem(SAVE_KEY, JSON.stringify(save));
  } catch {
    // The game still works when storage is unavailable.
  }
}
