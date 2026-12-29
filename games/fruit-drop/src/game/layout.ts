import { columnOf, rowOf } from './rules';

export interface Point {
  readonly x: number;
  readonly y: number;
}

export interface Rect extends Point {
  readonly size: number;
}

export interface GameLayout {
  readonly width: number;
  readonly height: number;
  readonly top: number;
  readonly bottom: number;
  readonly frameX: number;
  readonly frameY: number;
  readonly frameSize: number;
  readonly pad: number;
  readonly gridSize: number;
  readonly gap: number;
  readonly cell: number;
}

export function createGameLayout(width: number, height: number): GameLayout {
  const top = Math.max(64, Math.min(96, height * 0.11));
  const bottom = Math.max(64, Math.min(96, height * 0.11));
  const availableHeight = Math.max(140, height - top - bottom - 12);
  const frameSize = Math.max(140, Math.min(width - 20, availableHeight, 720));
  const pad = frameSize * 0.025;
  const gridSize = frameSize - pad * 2;
  const gap = gridSize * 0.018;
  const cell = (gridSize - gap * 3) / 4;

  return {
    width,
    height,
    top,
    bottom,
    frameX: (width - frameSize) / 2,
    frameY: top + Math.max(0, (height - top - bottom - frameSize) / 2),
    frameSize,
    pad,
    gridSize,
    gap,
    cell,
  };
}

export function cellRectangle(layout: GameLayout, index: number): Rect {
  return {
    x: layout.frameX + layout.pad + columnOf(index) * (layout.cell + layout.gap),
    y: layout.frameY + layout.pad + rowOf(index) * (layout.cell + layout.gap),
    size: layout.cell,
  };
}

export function cellCenter(layout: GameLayout, index: number): Point {
  const rect = cellRectangle(layout, index);
  return { x: rect.x + rect.size / 2, y: rect.y + rect.size / 2 };
}
