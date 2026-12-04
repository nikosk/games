import { describe, expect, it } from 'vitest';
import { brickCells, buildBounds, footprint, nextBrick } from '../src/blocks';

describe('Brick Room', () => {
  const first = nextBrick(123, 0, 0);

  it('fits a brick turned by the physics simulation', () => {
    const bounds = buildBounds([{ ...first, x: -1, y: -2, angle: Math.PI / 2 }])!;
    expect(bounds.left).toBeCloseTo(-0.5);
    expect(bounds.right).toBeCloseTo(0.5);
    expect(bounds.top).toBeCloseTo(-2.5);
    expect(bounds.bottom).toBeCloseTo(-0.5);
  });

  it('turns the shape in the tray without adding cells', () => {
    const turned = { ...first, turn: 1 };
    expect(footprint(brickCells(turned))).toEqual({ width: 1, height: 2 });
    expect(brickCells(turned)).toHaveLength(2);
    expect(brickCells({ ...first, turn: 4 })).toEqual(brickCells(first));
  });

  it('restores the same next piece from a saved seed, index, and rotation', () => {
    expect(nextBrick(123, 320, 3)).toEqual(nextBrick(123, 320, 3));
    expect(nextBrick(123, 0, 0).shape).toBe(0);
    expect(nextBrick(123, 1, 0).shape).toBe(1);
    expect(nextBrick(123, 2, 0).shape).toBe(2);
  });
});
