export type Point = { x: number; y: number };
export type Obstacle = { left: number; top: number; right: number; bottom: number };
export type Contact = { kind: 'miss' | 'blocked' | 'ribbon' | 'no-breeze'; trail: Point[] };

export const distance = (a: Point, b: Point): number => Math.hypot(a.x - b.x, a.y - b.y);

export function pathLength(points: readonly Point[]): number {
  return points.slice(1).reduce((total, point, index) => total + distance(points[index]!, point), 0);
}

export function pointAlong(points: readonly Point[], length: number): Point {
  for (let i = 1; i < points.length; i++) {
    const from = points[i - 1]!;
    const to = points[i]!;
    const step = distance(from, to);
    if (step > 0 && length <= step) {
      const t = Math.max(0, length) / step;
      return { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t };
    }
    length -= step;
  }
  return points.at(-1) ?? { x: 0, y: 0 };
}

export function traceGust(points: readonly Point[], target: Point, obstacle?: Obstacle, source?: Point): Contact {
  const path = [...points];
  const length = pathLength(path);
  if (length < 22) return { kind: 'miss', trail: path };
  if (source && distance(source, path[0]!) > 130) return { kind: 'no-breeze', trail: path.slice(0, 3) };
  const last = path.at(-1)!;
  const previous = pointAlong(path, Math.max(0, length - 35));
  const tailLength = distance(previous, last);
  if (tailLength > 1) {
    const reach = obstacle ? 67 : 163;
    path.push({ x: last.x + (last.x - previous.x) / tailLength * reach, y: last.y + (last.y - previous.y) / tailLength * reach });
  }
  const radius = obstacle ? 53 : 91;
  const trail = [path[0]!];
  for (let i = 1; i < path.length; i++) {
    const from = path[i - 1]!;
    const to = path[i]!;
    const steps = Math.max(1, Math.ceil(distance(from, to) / 9));
    for (let step = 1; step <= steps; step++) {
      const t = step / steps;
      const point = { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t };
      trail.push(point);
      if (obstacle && point.x > obstacle.left && point.x < obstacle.right && point.y > obstacle.top && point.y < obstacle.bottom) {
        return { kind: 'blocked', trail };
      }
      if (distance(point, target) <= radius) return { kind: 'ribbon', trail };
    }
  }
  return { kind: 'miss', trail };
}
