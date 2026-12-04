import Matter from 'matter-js';

type Point = [number, number];
type Paint = [string, string, string?];
const ink = '#342440';

function item(name: string, color: string, outline: Point[], paint: Paint[]) {
  const vertices = outline.map(([x, y]) => ({ x, y }));
  const center = Matter.Vertices.centre(vertices);
  const shell = new Path2D(outline.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x} ${y}`).join(' ') + 'Z');
  return {
    name, color, vertices, center, shell,
    details: paint.map(([d, fill, stroke]) => ({ path: new Path2D(d), fill, stroke })),
    radius: Math.max(...vertices.map(({ x, y }) => Math.hypot(x - center.x, y - center.y))),
  };
}

export const loot = [
  item('Toaster', '#ec785f', [[-41, -11], [-33, -21], [27, -21], [40, -10], [38, 19], [-37, 19]], [
    ['M-41 -11 L-32 -19 H26 L37 -11 Z', '#ffb28d'],
    ['M-23 -16 H22 L26 -13 H-26 Z', ink],
    ['M-36 11 H36 V17 H-36 Z', '#b34a59'],
    ['M26 -7 H32 V7 H26 Z', '#a54355'],
    ['M26 -2 H36 V2 H26 Z', '#ffe6ad', ink],
    ['M-29 -3 Q-19 -9 -12 -3', 'none', '#ffc2a3'],
  ]),
  item('Traffic cone', '#f69155', [[-6, -34], [7, -34], [26, 22], [28, 29], [-28, 29], [-26, 22]], [
    ['M-10 -19 H11 L16 -5 H-15 Z M-19 6 H20 L25 19 H-24 Z', '#fff0cc'],
    ['M5 -31 L24 23 H14 L2 -31 Z', '#b349514a'],
    ['M-28 23 H28 V29 H-28 Z', '#b95349', ink],
  ]),
  item('Rubber duck', '#ffc858', [[-39, 3], [-28, -6], [7, -26], [24, -23], [39, -7], [32, 12], [20, 23], [-23, 23]], [
    ['M-38 4 Q-31 -8 -20 1 L-9 3 Q-14 -7 -8 -18 Q-3 -28 12 -27 Q29 -25 30 -9 L39 -8 Q39 0 30 3 Q34 19 20 23 H-23 Q-36 19 -38 4 Z', '#ffc858', ink],
    ['M-23 23 L20 23 Q31 17 31 9 Q22 17 12 17 H-17 Q-28 15 -35 10 Z', '#f5a84c'],
    ['M23 -8 Q30 -12 39 -8 Q38 1 27 2 Z', '#ee874b', ink],
    ['M14 -15 A2.7 2.7 0 1 0 14 -9 A2.7 2.7 0 1 0 14 -15', ink],
    ['M-22 6 Q-9 3 2 7 Q-5 17 -16 13', '#ffe183', '#c68542'],
  ]),
  item('Paint tin', '#75c7bf', [[-30, -24], [30, -24], [28, 24], [-28, 24]], [
    ['M-25 -7 H27 L26 8 H-26 Z', '#a2ddd0'],
    ['M-29 -22 H29 L28 -16 H-28 Z M-27 18 H27 V23 H-27 Z', '#b7eee0', ink],
    ['M-23 -9 Q-2 16 24 -9', 'none', ink],
    ['M-12 0 Q-3 6 8 2', 'none', '#ffe1a2'],
  ]),
  item('Cereal box', '#a393de', [[-23, -35], [24, -35], [24, 35], [-24, 35]], [
    ['M-23 -34 H24 V-23 H-23 Z', '#c4b5ef'],
    ['M16 -35 H24 V35 H16 Z', '#7563ac'],
    ['M-18 25 L-9 12 L-12 4 L-2 8 L7 1 L6 11 L13 18 L3 20 L-4 30 L-7 21 Z', '#f6d78e'],
    ['M-15 -15 H9 M-15 -9 H4', 'none', '#f2def6'],
  ]),
  item('Alarm clock', '#86a2ee', [[-31, -15], [-25, -24], [24, -24], [31, -15], [30, 11], [19, 28], [-20, 28], [-30, 11]], [
    ['M-31 -15 Q-34 -29 -14 -28 L-11 -22 M11 -22 L14 -28 Q34 -29 31 -15', '#bdd4ff', ink],
    ['M-20 27 L-17 19 M20 27 L17 19', 'none', ink],
    ['M0 -23 A24 24 0 1 1 0 25 A24 24 0 1 1 0 -23', '#ffe8c9', ink],
    ['M-9 -6 L0 2 L10 -1 M0 -17 V-14 M17 0 H14 M0 18 V15 M-17 0 H-14', 'none', ink],
  ]),
];

export type Loot = typeof loot[number];

export function drawLoot(ctx: CanvasRenderingContext2D, piece: Loot, x: number, y: number, angle: number, preview = false): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.translate(-piece.center.x, -piece.center.y);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.lineWidth = 2.6;
  ctx.fillStyle = piece.color;
  ctx.strokeStyle = ink;
  if (preview) {
    ctx.globalAlpha = .26;
    ctx.strokeStyle = '#fff0c8';
    ctx.lineWidth = 8;
    ctx.stroke(piece.shell);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.6;
  }
  // The duck's curved silhouette is drawn by its first detail.
  if (piece.name !== 'Rubber duck') {
    ctx.fill(piece.shell);
    ctx.stroke(piece.shell);
  }
  ctx.lineWidth = 2;
  for (const { path, fill, stroke } of piece.details) {
    if (fill !== 'none') {
      ctx.fillStyle = fill;
      ctx.fill(path);
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.stroke(path);
    }
  }
  ctx.restore();
}
