import { describe, expect, it } from 'vitest';
import { cellCenter, cellRectangle, createGameLayout } from '../src/game/layout';

describe('tablet layout', () => {
  it.each([
    [1280, 800],
    [800, 1280],
    [1024, 768],
  ])('keeps the board inside a %ix%i viewport', (width, height) => {
    const layout = createGameLayout(width, height);
    expect(layout.frameX).toBeGreaterThanOrEqual(0);
    expect(layout.frameY).toBeGreaterThanOrEqual(layout.top);
    expect(layout.frameX + layout.frameSize).toBeLessThanOrEqual(width);
    expect(layout.frameY + layout.frameSize).toBeLessThanOrEqual(height - layout.bottom);
    expect(layout.cell).toBeGreaterThan(70);

    const last = cellRectangle(layout, 15);
    expect(last.x + last.size).toBeLessThanOrEqual(layout.frameX + layout.frameSize - layout.pad + 0.001);
    expect(last.y + last.size).toBeLessThanOrEqual(layout.frameY + layout.frameSize - layout.pad + 0.001);
  });

  it('centers every cell in its own rectangle', () => {
    const layout = createGameLayout(1280, 800);
    for (let index = 0; index < 16; index += 1) {
      const rect = cellRectangle(layout, index);
      expect(cellCenter(layout, index)).toEqual({ x: rect.x + rect.size / 2, y: rect.y + rect.size / 2 });
    }
  });
});
