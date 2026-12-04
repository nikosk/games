import { PAPER_HEIGHT, PAPER_WIDTH, type Bounds, type Point } from './drawing';

export type View = { center: Point; zoom: number };
export type Size = { width: number; height: number };

export const HOME_VIEW: View = { center: [PAPER_WIDTH / 2, PAPER_HEIGHT / 2], zoom: 1 };
const MIN_ZOOM = 0.025;
const MAX_ZOOM = 20;

function baseScale(size: Size): number {
  return Math.min(size.width / PAPER_WIDTH, size.height / PAPER_HEIGHT);
}

export function viewScale(view: View, size: Size): number {
  return baseScale(size) * view.zoom;
}

export function screenToWorld([x, y]: Point, view: View, size: Size): Point {
  const scale = viewScale(view, size);
  return [view.center[0] + (x - size.width / 2) / scale, view.center[1] + (y - size.height / 2) / scale];
}

export function moveView(view: View, size: Size, from: Point, to: Point, factor = 1): View {
  const [x, y] = screenToWorld(from, view, size);
  const zoom = Math.max(Math.min(MIN_ZOOM, view.zoom), Math.min(MAX_ZOOM, view.zoom * factor));
  const scale = baseScale(size) * zoom;
  return { center: [x - (to[0] - size.width / 2) / scale, y - (to[1] - size.height / 2) / scale], zoom };
}

export function fitView(bounds: Bounds | undefined, size: Size): View {
  if (!bounds) return HOME_VIEW;
  const { left, top, right, bottom } = bounds;
  const scale = Math.min(size.width * 0.78 / (right - left), size.height * 0.72 / (bottom - top));
  return {
    center: [(left + right) / 2, (top + bottom) / 2],
    zoom: Math.min(1, scale / baseScale(size)),
  };
}

export function readView(raw: string | null): View {
  try {
    const view = JSON.parse(raw ?? 'null') as Partial<View> | null;
    if (view && Array.isArray(view.center) && view.center.length === 2 && view.center.every(Number.isFinite)
        && typeof view.zoom === 'number' && Number.isFinite(view.zoom) && view.zoom > 0 && view.zoom <= MAX_ZOOM) {
      return { center: view.center, zoom: view.zoom };
    }
  } catch { /* An invalid view can be reset independently of the picture. */ }
  return HOME_VIEW;
}
