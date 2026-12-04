import { shuffle, type Rng } from '../../rng';

export interface NextLevel {
  /** Pattern units written with letters, e.g. 'AAB'. Each letter is a different symbol. */
  units: readonly string[];
  choices: number;
}

const levels: readonly NextLevel[] = [
  { units: ['AB'], choices: 2 },
  { units: ['AB'], choices: 3 },
  { units: ['AAB', 'ABB'], choices: 3 },
  { units: ['ABC', 'AAB', 'ABB'], choices: 3 },
  { units: ['ABC', 'AABB', 'ABCC', 'ABB'], choices: 4 },
];

export const maxLevel = levels.length - 1;

export function nextLevel(level: number): NextLevel {
  return levels[Math.max(0, Math.min(maxLevel, level))]!;
}

export interface NextPuzzle {
  /** The pattern shown before the empty slot. */
  shown: string[];
  answer: string;
  /** Buttons to choose from, answer included, in random order. */
  choices: string[];
}

export function generateNext(level: NextLevel, pool: readonly string[], rng: Rng): NextPuzzle {
  const unit = shuffle(rng, level.units)[0]!;
  const letters = [...new Set(unit)];
  const symbols = shuffle(rng, pool);
  const symbolFor = new Map(letters.map((l, i) => [l, symbols[i]!]));
  const pattern = [...unit].map((l) => symbolFor.get(l)!);

  // Show the unit twice, plus part of a third time on longer levels, so the rule is clear.
  const extra = Math.floor(rng() * Math.min(unit.length, unit.length > 3 ? 2 : unit.length));
  const length = unit.length * 2 + extra;
  const shown = Array.from({ length }, (_, i) => pattern[i % pattern.length]!);
  const answer = pattern[length % pattern.length]!;

  // Use the pattern's own symbols as choices first so guessing "the new one" never works.
  const options = [...new Set([answer, ...shuffle(rng, pattern), ...symbols])].slice(0, level.choices);
  return { shown, answer, choices: shuffle(rng, options) };
}
