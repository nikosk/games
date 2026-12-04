import { COLORS, brickCells, brickPivot, buildBounds, footprint, type Brick, type PlacedBrick } from './blocks';

export function paintBrick(
  ctx: CanvasRenderingContext2D, brick: Brick, x: number, y: number,
  { angle = 0, faded = false, selected = false }: { angle?: number; faded?: boolean; selected?: boolean } = {},
): void {
  const cells = brickCells(brick);
  ctx.save();
  ctx.translate(x, y);
  if (angle) {
    const [pivotX, pivotY] = brickPivot(cells);
    ctx.translate(pivotX, pivotY);
    ctx.rotate(angle);
    ctx.translate(-pivotX, -pivotY);
  }
  if (faded) ctx.globalAlpha = 0.53;
  if (selected) {
    for (const [outset, fill] of [[0.08, '#645278'], [0.05, '#fff3cd']] as const) {
      ctx.beginPath();
      for (const [x, y] of cells) ctx.roundRect(x - outset, y - outset, 1 + outset * 2, 1 + outset * 2, 0.15);
      ctx.fillStyle = fill;
      ctx.fill();
    }
  }
  for (const [dx, dy] of cells) {
    ctx.beginPath();
    ctx.roundRect(dx + 0.014, dy + 0.014, 0.972, 0.972, 0.125);
    ctx.fillStyle = COLORS[brick.color]!;
    ctx.fill();
    ctx.strokeStyle = '#392b4a60';
    ctx.lineWidth = 0.034;
    ctx.stroke();
    ctx.fillStyle = '#ffffff52';
    ctx.beginPath();
    ctx.roundRect(dx + 0.14, dy + 0.1, 0.65, 0.105, 0.045);
    ctx.fill();
    ctx.fillStyle = '#37294b19';
    ctx.beginPath();
    ctx.roundRect(dx + 0.13, dy + 0.79, 0.73, 0.10, 0.045);
    ctx.fill();
  }
  ctx.restore();
}

export function paintBrickPreview(canvas: HTMLCanvasElement, brick: Brick): void {
  const ctx = canvas.getContext('2d')!;
  const { width, height } = footprint(brickCells(brick));
  const scale = Math.min(20, (canvas.width - 10) / width, (canvas.height - 6) / height);
  ctx.resetTransform();
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, (canvas.width - width * scale) / 2, (canvas.height - height * scale) / 2);
  paintBrick(ctx, brick, 0, 0);
}

export function paintThumbnail(canvas: HTMLCanvasElement, bricks: readonly PlacedBrick[]): void {
  const ctx = canvas.getContext('2d')!;
  const { width, height } = canvas;
  ctx.fillStyle = '#e8eaf7';
  ctx.fillRect(0, 0, width, height);
  const bounds = buildBounds(bricks);
  if (!bounds) return;
  const scale = Math.min(24, (width - 16) / (bounds.right - bounds.left), (height - 13) / (bounds.bottom - bounds.top));
  const midX = (bounds.right + bounds.left) / 2;
  const midY = (bounds.bottom + bounds.top) / 2;
  ctx.setTransform(scale, 0, 0, scale, width / 2 - midX * scale, height / 2 - midY * scale);
  for (const brick of bricks) paintBrick(ctx, brick, brick.x, brick.y, { angle: brick.angle ?? 0 });
}
