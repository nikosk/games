import { createBoard, createHinter, fitOrientation, replay } from '../board';
import type { PuzzleKind } from '../types';
import { generateSearch, maxLevel, searchLevel } from './generate';

/** Find a short row of animals or shapes hidden in a grid. */
export const sequenceSearch: PuzzleKind = {
  id: 'sequence-search',
  maxLevel,
  start(root, ctx) {
    const puzzle = generateSearch(fitOrientation(searchLevel(ctx.level)), ctx.theme.symbols, ctx.rng);

    root.innerHTML = `
      <div class="search">
        <div class="target" aria-label="Find these">
          ${puzzle.target.map((s) => `<div class="target-item">${ctx.theme.render(s)}</div>`).join('<div class="target-dot"></div>')}
        </div>
        <div class="board-area"></div>
      </div>`;
    const targetItems = [...root.querySelectorAll<HTMLElement>('.target-item')];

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
        const step = puzzle.answer.indexOf(index);
        if (step < 0) {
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
        replay(targetItems[step]!, 'got');
        ctx.sound.found(found.size - 1);
        hinter.reset();
        if (found.size === puzzle.answer.length) {
          done = true;
          hinter.stop();
          puzzle.answer.forEach((c, i) => {
            timers.push(window.setTimeout(() => replay(board.cells[c]!, 'cheer'), 250 + i * 110));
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
