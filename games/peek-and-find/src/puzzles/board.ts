/** A tappable grid of symbol cards, shared by grid-based puzzles. */
export interface Board {
  cells: HTMLButtonElement[];
  destroy(): void;
}

export function createBoard(
  area: HTMLElement,
  cols: number,
  rows: number,
  html: readonly string[],
  /** fromDrag is true when a finger slid onto the cell rather than pressing it. */
  onTouch: (index: number, fromDrag: boolean) => void,
): Board {
  const board = document.createElement('div');
  board.className = 'board';
  board.setAttribute('role', 'grid');
  board.style.gridTemplateColumns = `repeat(${cols}, var(--cell))`;
  area.append(board);

  const cells = html.map((content, i) => {
    const cell = document.createElement('button');
    cell.className = 'cell';
    cell.dataset.index = String(i);
    cell.innerHTML = content;
    cell.style.animationDelay = `${((i % cols) + Math.floor(i / cols)) * 30}ms`;
    board.append(cell);
    return cell;
  });

  const resize = () => {
    const gap = 10;
    const size = Math.floor(
      Math.min((area.clientWidth - gap * (cols - 1)) / cols, (area.clientHeight - gap * (rows - 1)) / rows, 170),
    );
    board.style.setProperty('--cell', `${Math.max(size, 30)}px`);
  };
  const observer = new ResizeObserver(resize);
  observer.observe(area);
  resize();

  let dragging = false;
  let lastCell = -1;
  const cellAt = (e: PointerEvent) => {
    const el = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>('.cell');
    return el && board.contains(el) ? Number(el.dataset.index) : -1;
  };
  const onDown = (e: PointerEvent) => {
    dragging = true;
    lastCell = cellAt(e);
    if (lastCell >= 0) onTouch(lastCell, false);
  };
  const onMove = (e: PointerEvent) => {
    if (!dragging) return;
    const index = cellAt(e);
    if (index >= 0 && index !== lastCell) {
      lastCell = index;
      onTouch(index, true);
    }
  };
  const onUp = () => {
    dragging = false;
  };
  const onKey = (e: KeyboardEvent) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>('.cell');
    if (el && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onTouch(Number(el.dataset.index), false);
    }
  };
  board.addEventListener('pointerdown', onDown);
  board.addEventListener('keydown', onKey);
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', onUp);

  return {
    cells,
    destroy() {
      observer.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    },
  };
}

/** Restarts a one-shot CSS animation class. */
export function replay(el: HTMLElement, cls: string): void {
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
}

/** Pulses a helpful element after the child has been stuck for a while. */
export function createHinter(pick: () => HTMLElement | undefined, delay = 7000) {
  let timer = 0;
  let current: HTMLElement | undefined;
  const clear = () => {
    window.clearTimeout(timer);
    current?.classList.remove('hint');
    current = undefined;
  };
  return {
    reset() {
      clear();
      timer = window.setTimeout(() => {
        current = pick();
        current?.classList.add('hint');
      }, delay);
    },
    stop: clear,
  };
}

/** Swaps cols and rows so wide boards stand up on a portrait screen. */
export function fitOrientation<T extends { cols: number; rows: number }>(level: T): T {
  const portrait = window.innerHeight > window.innerWidth;
  return portrait && level.cols > level.rows ? { ...level, cols: level.rows, rows: level.cols } : level;
}
