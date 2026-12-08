// Shared cartoon ink so every layer of the garden reads as one drawing.
export const ink = '#2c1e2f';
export function outline(c: CanvasRenderingContext2D, width: number, color = ink) {
  c.lineJoin = 'round'; c.lineCap = 'round';
  c.strokeStyle = color; c.lineWidth = width; c.stroke();
}
export function strokePath(c: CanvasRenderingContext2D, path: Path2D, width: number, color = ink) {
  c.lineJoin = 'round'; c.lineCap = 'round';
  c.strokeStyle = color; c.lineWidth = width; c.stroke(path);
}
