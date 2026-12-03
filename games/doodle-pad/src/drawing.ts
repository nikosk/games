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
  readonly points: Point[];
}
export interface Stamp {
  readonly kind: 'stamp';
  readonly sticker: number;
  readonly size: number;
  readonly mirror: boolean;
  readonly point: Point;
}
export type DrawingMark = Stroke | Stamp | { readonly kind: 'clear' };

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
  return Array.isArray(value) && value.length === 2
    && Number.isFinite(value[0]) && Number.isFinite(value[1])
    && value[0] >= 0 && value[0] <= PAPER_WIDTH && value[1] >= 0 && value[1] <= PAPER_HEIGHT;
}

function isDrawingMark(value: unknown): value is DrawingMark {
  if (typeof value !== 'object' || value === null) return false;
  const mark = value as Record<string, unknown>;
  if (mark.kind === 'clear') return true;
  if (typeof mark.size !== 'number' || !Number.isFinite(mark.size) || mark.size <= 0 || typeof mark.mirror !== 'boolean') return false;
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

export function paperPoint(clientX: number, clientY: number, bounds: DOMRectReadOnly): Point {
  const x = Math.round((clientX - bounds.left) * PAPER_WIDTH / bounds.width);
  const y = Math.round((clientY - bounds.top) * PAPER_HEIGHT / bounds.height);
  return [Math.max(0, Math.min(PAPER_WIDTH, x)), Math.max(0, Math.min(PAPER_HEIGHT, y))];
}
