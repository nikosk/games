export const PAPER_WIDTH = 1440;
export const PAPER_HEIGHT = 1000;
export const STAMP_NAMES = ['Rainbow', 'Star', 'Heart', 'Butterfly', 'Flower', 'Cat'] as const;
export const STAMP_CELL = 192;

export type Point = readonly [x: number, y: number];
export interface Stroke {
  readonly kind: 'stroke';
  readonly tool: 'brush' | 'erase';
  readonly color: string;
  readonly size: number;
  readonly mirror: boolean;
  readonly mirrorX?: number | undefined;
  readonly points: Point[];
}
export interface Stamp {
  readonly kind: 'stamp';
  readonly sticker: number;
  readonly size: number;
  readonly mirror: boolean;
  readonly mirrorX?: number | undefined;
  readonly point: Point;
}
export type DrawingMark = Stroke | Stamp | { readonly kind: 'clear' };
export type InkMark = Stroke | Stamp;
export type Bounds = { left: number; top: number; right: number; bottom: number };

export function mirrorAxis(mark: InkMark): number { return mark.mirrorX ?? PAPER_WIDTH / 2; }

const inkBounds = new WeakMap<InkMark, Bounds>();

export function markBounds(mark: InkMark): Bounds {
  const cached = inkBounds.get(mark);
  if (cached) return cached;
  const points = mark.kind === 'stroke' ? mark.points : [mark.point];
  let left = Infinity;
  let right = -Infinity;
  let top = Infinity;
  let bottom = -Infinity;
  for (const [x, y] of points) {
    left = Math.min(left, x);
    right = Math.max(right, x);
    top = Math.min(top, y);
    bottom = Math.max(bottom, y);
  }
  if (mark.mirror) {
    const axis = mirrorAxis(mark);
    [left, right] = [Math.min(left, 2 * axis - right), Math.max(right, 2 * axis - left)];
  }
  const radius = mark.size / 2;
  const bounds = { left: left - radius, right: right + radius, top: top - radius, bottom: bottom + radius };
  inkBounds.set(mark, bounds);
  return bounds;
}

export function pictureBounds(marks: readonly DrawingMark[]): Bounds | undefined {
  let result: Bounds | undefined;
  for (const mark of marks) {
    if (mark.kind === 'clear') { result = undefined; continue; }
    if (mark.kind === 'stroke' && mark.tool === 'erase') continue;
    const bounds = markBounds(mark);
    result = result ? {
      left: Math.min(result.left, bounds.left), top: Math.min(result.top, bounds.top),
      right: Math.max(result.right, bounds.right), bottom: Math.max(result.bottom, bounds.bottom),
    } : bounds;
  }
  return result;
}

export function exportFrame(bounds: Bounds): Bounds & { scale: number; width: number; height: number } {
  const padding = 24;
  const left = Math.floor(bounds.left - padding);
  const top = Math.floor(bounds.top - padding);
  const right = Math.ceil(bounds.right + padding);
  const bottom = Math.ceil(bounds.bottom + padding);
  const scale = Math.min(1, 4096 / Math.max(right - left, bottom - top));
  return {
    left, top, right, bottom, scale,
    width: Math.min(4096, Math.ceil((right - left) * scale)),
    height: Math.min(4096, Math.ceil((bottom - top) * scale)),
  };
}

export class DrawingHistory {
  private readonly future: DrawingMark[] = [];

  constructor(private readonly past: DrawingMark[] = []) {}

  get marks(): readonly DrawingMark[] { return this.past; }
  get canUndo(): boolean { return this.past.length > 0; }
  get canRedo(): boolean { return this.future.length > 0; }
  get hasDrawing(): boolean {
    const last = this.past.at(-1);
    return last !== undefined && last.kind !== 'clear';
  }

  visibleMarks(): readonly DrawingMark[] {
    let index = this.past.length;
    while (--index >= 0 && this.past[index]?.kind !== 'clear') { /* Find the most recent new page. */ }
    return this.past.slice(index + 1);
  }

  add(mark: DrawingMark): void {
    this.past.push(mark);
    this.future.length = 0;
  }

  undo(): boolean {
    const mark = this.past.pop();
    if (!mark) return false;
    this.future.push(mark);
    return true;
  }

  redo(): boolean {
    const mark = this.future.pop();
    if (!mark) return false;
    this.past.push(mark);
    return true;
  }
}

function isPoint(value: unknown): value is Point {
  return Array.isArray(value) && value.length === 2 && value.every(Number.isFinite);
}

function isDrawingMark(value: unknown): value is DrawingMark {
  if (typeof value !== 'object' || value === null) return false;
  const mark = value as Record<string, unknown>;
  if (mark.kind === 'clear') return true;
  if (typeof mark.size !== 'number' || !Number.isFinite(mark.size) || mark.size <= 0 || typeof mark.mirror !== 'boolean') return false;
  if (mark.mirrorX !== undefined && !Number.isFinite(mark.mirrorX)) return false;
  if (mark.kind === 'stamp') {
    return typeof mark.sticker === 'number' && Number.isInteger(mark.sticker)
      && mark.sticker >= 0 && mark.sticker < STAMP_NAMES.length && isPoint(mark.point);
  }
  return mark.kind === 'stroke' && (mark.tool === 'brush' || mark.tool === 'erase')
    && typeof mark.color === 'string' && /^#[\da-f]{6}$/i.test(mark.color)
    && Array.isArray(mark.points) && mark.points.length > 0 && mark.points.every(isPoint);
}

export function readDrawing(raw: string | null): DrawingMark[] {
  if (!raw) return [];
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? value.filter(isDrawingMark) : [];
  } catch {
    return [];
  }
}
