import { FRUITS, type Fruit } from './rules';

export interface Goal {
  readonly fruit: Fruit;
  readonly amount: number;
}

export interface Level {
  readonly id: string;
  readonly name: string;
  readonly fruitCount: number;
  readonly goals: readonly Goal[];
  readonly color: string;
}

export const LEVELS: readonly Level[] = [
  { id: 'apple-basket', name: 'Apple Basket', fruitCount: 4, goals: [{ fruit: 'apple', amount: 6 }], color: '#e96b5b' },
  { id: 'banana-bunch', name: 'Banana Bunch', fruitCount: 4, goals: [{ fruit: 'banana', amount: 6 }], color: '#e5b93f' },
  { id: 'orange-picnic', name: 'Orange Picnic', fruitCount: 4, goals: [{ fruit: 'orange', amount: 4 }, { fruit: 'apple', amount: 4 }], color: '#ed9151' },
  { id: 'berry-basket', name: 'Berry Basket', fruitCount: 5, goals: [{ fruit: 'strawberry', amount: 5 }, { fruit: 'grape', amount: 5 }], color: '#a877c8' },
  { id: 'fruit-feast', name: 'Fruit Feast', fruitCount: 5, goals: [{ fruit: 'apple', amount: 4 }, { fruit: 'banana', amount: 4 }, { fruit: 'orange', amount: 4 }], color: '#69a87d' },
];

export type Progress = Record<Fruit, number>;

export function createProgress(): Progress {
  const progress = {} as Progress;
  for (const fruit of FRUITS) progress[fruit] = 0;
  return progress;
}

/** Add cleared fruit to the basket, capping each goal at its pictured amount. */
export function collectFruits(progress: Progress, fruits: readonly Fruit[], level: Level): Progress {
  const next = { ...progress };
  for (const goal of level.goals) {
    const collected = fruits.filter((fruit) => fruit === goal.fruit).length;
    if (collected > 0) {
      next[goal.fruit] = Math.min(goal.amount, progress[goal.fruit] + collected);
    }
  }
  return next;
}

export function isLevelComplete(progress: Progress, level: Level): boolean {
  return level.goals.every((goal) => progress[goal.fruit] >= goal.amount);
}

export function firstIncompleteLevel(completed: readonly number[]): number {
  const index = LEVELS.findIndex((_level, levelIndex) => !completed.includes(levelIndex));
  return index < 0 ? 0 : index;
}
