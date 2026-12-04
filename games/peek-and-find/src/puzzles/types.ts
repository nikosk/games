import type { Rng } from '../rng';
import type { Sound } from '../sound';
import type { Theme } from '../themes';

export interface PuzzleContext {
  theme: Theme;
  /** 0-based difficulty, grows as puzzles of this kind are solved. */
  level: number;
  rng: Rng;
  sound: Sound;
  /** Call once when the puzzle is solved. The shell celebrates and moves on. */
  solved(): void;
}

/** A kind of puzzle. Add new kinds to the list in puzzles/index.ts. */
export interface PuzzleKind {
  id: string;
  maxLevel: number;
  /** Builds a fresh puzzle inside root. Returns a cleanup function. */
  start(root: HTMLElement, ctx: PuzzleContext): () => void;
}
