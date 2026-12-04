import type { PuzzleKind } from '../types';
import { generateSearch, maxLevel, searchLevel } from './generate';

const HINT_AFTER_MS = 7000;

/** Find a short row of animals or shapes hidden in a grid. */
export const sequenceSearch: PuzzleKind = {
  id: 'sequence-search',
  maxLevel,
  start(root, ctx) {
    const base = searchLevel(ctx.level);
    const portrait = window.innerHeight > window.innerWidth;
    const level = portrait && base.cols > base.rows ? { ...base, cols: base.rows, rows: base.cols } : base;
    const puzzle = generateSearch(level, ctx.theme.symbols, ctx.rng);
    const { cols, rows } = puzzle;

    root.innerHTML = `
      <div class="search">
        <div class="target" aria-label="Find these">
          ${puzzle.target.map((s) => `<div class="target-item">${ctx.theme.render(s)}</div>`).join('<div class="target-dot"></div>')}
        </div>
        <div class="board-area"><div class="board" role="grid"></div></div>
      </div>`;
    const area = root.querySelector<HTMLElement>('.board-area')!;
    const board = root.querySelector<HTMLElement>('.board')!;
    const targetItems = [...root.querySelectorAll<HTMLElement>('.target-item')];
    board.style.gridTemplateColumns = `repeat(${cols}, var(--cell))`;

    const cells = puzzle.grid.map((symbol, i) => {
      const cell = document.createElement('button');
      cell.className = 'cell';
      cell.dataset.index = String(i);
      cell.innerHTML = ctx.theme.render(symbol);
      cell.style.animationDelay = `${(i % cols) * 30 + Math.floor(i / cols) * 30}ms`;
      board.append(cell);
      return cell;
    });

    const found = new Set<number>();
    let done = false;
    let hintTimer = 0;
    const timers: number[] = [];

    const resize = () => {
      const gap = 10;
      const w = area.clientWidth;
      const h = area.clientHeight;
      const size = Math.floor(Math.min((w - gap * (cols - 1)) / cols, (h - gap * (rows - 1)) / rows, 170));
      board.style.setProperty('--cell', `${Math.max(size, 30)}px`);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(area);
    resize();

    const scheduleHint = () => {
      window.clearTimeout(hintTimer);
      cells.forEach((c) => c.classList.remove('hint'));
      if (done) return;
      hintTimer = window.setTimeout(() => {
        const next = puzzle.answer.find((cell) => !found.has(cell));
        if (next !== undefined) cells[next]!.classList.add('hint');
      }, HINT_AFTER_MS);
    };
    scheduleHint();

    const restart = (el: HTMLElement, cls: string) => {
      el.classList.remove(cls);
      void el.offsetWidth;
      el.classList.add(cls);
    };

    const touch = (index: number, fromDrag: boolean) => {
      if (done) return;
      const cell = cells[index];
      if (!cell) return;
      const step = puzzle.answer.indexOf(index);
      if (step < 0) {
        if (!fromDrag) {
          restart(cell, 'wiggle');
          ctx.sound.miss();
          scheduleHint();
        }
        return;
      }
      if (found.has(index)) return;
      found.add(index);
      cell.classList.add('found');
      restart(targetItems[step]!, 'got');
      ctx.sound.found(found.size - 1);
      scheduleHint();
      if (found.size === puzzle.answer.length) {
        done = true;
        window.clearTimeout(hintTimer);
        puzzle.answer.forEach((c, i) => {
          timers.push(window.setTimeout(() => restart(cells[c]!, 'cheer'), 250 + i * 110));
        });
        timers.push(window.setTimeout(() => ctx.solved(), 300));
      }
    };

    let dragging = false;
    let lastDragCell = -1;
    const cellAt = (e: PointerEvent) => {
      const el = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>('.cell');
      return el && board.contains(el) ? Number(el.dataset.index) : -1;
    };
    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastDragCell = cellAt(e);
      if (lastDragCell >= 0) touch(lastDragCell, false);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const index = cellAt(e);
      if (index >= 0 && index !== lastDragCell) {
        lastDragCell = index;
        touch(index, true);
      }
    };
    const onUp = () => {
      dragging = false;
    };
    const onKey = (e: KeyboardEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('.cell');
      if (el && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        touch(Number(el.dataset.index), false);
      }
    };
    board.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    board.addEventListener('keydown', onKey);

    return () => {
      observer.disconnect();
      window.clearTimeout(hintTimer);
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  },
};
