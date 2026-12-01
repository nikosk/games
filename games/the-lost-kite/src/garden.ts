import type { Obstacle, Point } from './wind';

type Puzzle = { target: Point; demo: Point[]; obstacle?: Obstacle; source?: Point; instruction: string };
export const puzzles: Record<'fig' | 'hedge', Puzzle> = {
  fig: {
    target: { x: 750, y: 262 },
    demo: [{ x: 455, y: 425 }, { x: 565, y: 373 }, { x: 750, y: 262 }],
    instruction: 'Draw wind toward the ribbon',
  },
  hedge: {
    target: { x: 823, y: 316 },
    obstacle: { left: 473, top: 254, right: 722, bottom: 423 },
    source: { x: 298, y: 385 },
    demo: [{ x: 298, y: 385 }, { x: 365, y: 289 }, { x: 432, y: 214 }, { x: 542, y: 190 }, { x: 737, y: 205 }, { x: 823, y: 316 }],
    instruction: 'Draw from the swirl around the hedge',
  },
};
