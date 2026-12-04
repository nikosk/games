import { createBoard, createHinter, fitOrientation, replay } from '../board';
import type { PuzzleKind } from '../types';
import { findAllLevel, generateFindAll, maxLevel } from './generate';

/** Tap every copy of one animal or shape. */
export const findAll: PuzzleKind = {
  id: 'find-all',
  maxLevel,
  start(root, ctx) {
    const puzzle = generateFindAll(fitOrientation(findAllLevel(ctx.level)), ctx.theme.symbols, ctx.rng);

    root.innerHTML = `
      <div class="search">
        <div class="target" aria-label="Find every one">
          <div class="target-item">${ctx.theme.render(puzzle.target)}</div>
          <div class="tally">${puzzle.answer.map(() => '<span></span>').join('')}</div>
        </div>
        <div class="board-area"></div>
      </div>`;
    const targetItem = root.querySelector<HTMLElement>('.target-item')!;
    const marks = [...root.querySelectorAll<HTMLElement>('.tally span')];

    const found = new Set<number>();
    const timers: number[] = [];
    let done = false;

    const board = createBoard(
      root.querySelector<HTMLElement>('.board-area')!,
      puzzle.cols,
      puzzle.rows,
      puzzle.grid.map((s) => ctx.theme.render(s)),
      (index, fromDrag) => {
        if (done) return;
        const cell = board.cells[index]!;
        if (puzzle.grid[index] !== puzzle.target) {
          if (!fromDrag) {
            replay(cell, 'wiggle');
            ctx.sound.miss();
            hinter.reset();
          }
          return;
        }
        if (found.has(index)) return;
        found.add(index);
        cell.classList.add('found');
        const mark = marks[found.size - 1]!;
        mark.innerHTML = ctx.theme.render(puzzle.target);
        replay(mark, 'filled');
        replay(targetItem, 'bob');
        ctx.sound.found(found.size - 1);
        hinter.reset();
        if (found.size === puzzle.answer.length) {
          done = true;
          hinter.stop();
          puzzle.answer.forEach((c, i) => {
            timers.push(window.setTimeout(() => replay(board.cells[c]!, 'cheer'), 250 + i * 90));
          });
          timers.push(window.setTimeout(() => ctx.solved(), 300));
        }
      },
    );

    const hinter = createHinter(() => {
      const next = puzzle.answer.find((cell) => !found.has(cell));
      return next === undefined ? undefined : board.cells[next];
    });
    hinter.reset();

    return () => {
      board.destroy();
      hinter.stop();
      timers.forEach((t) => window.clearTimeout(t));
    };
  },
};
