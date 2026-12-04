import { describe, expect, it } from 'vitest';
import { brickCells, buildBounds, cellKey, footprint, nextBrick, placementAt, type PlacedBrick } from '../src/blocks';

describe('Brick Room', () => {
  const first = nextBrick(123, 0, 0);

  it('rests a piece on the floor, then lifts a tap onto the occupied brick', () => {
    const occupied = new Map<string, PlacedBrick>();
    const floor = placementAt(first, [0, 2], occupied)!;
    expect([floor.x, floor.y]).toEqual([-1, -1]);
    for (const [x, y] of brickCells(floor)) occupied.set(cellKey(floor.x + x, floor.y + y), floor);
    const stacked = placementAt(first, [0, -0.5], occupied)!;
    expect([stacked.x, stacked.y]).toEqual([-1, -2]);
  });

  it('allows unsupported bricks far above the floor and beyond either side', () => {
    const left = placementAt(first, [-10000, -2000], new Map())!;
    const right = placementAt(first, [12000, 0], new Map())!;
    const bounds = buildBounds([left, right])!;
    expect(bounds.left).toBeLessThan(-10000);
    expect(bounds.right).toBeGreaterThan(12000);
    expect(bounds.top).toBe(-2000);
    expect(bounds.bottom).toBe(0);
  });

  it('rotates a rectangle without adding grid cells or going through the floor', () => {
    const turned = { ...first, turn: 1 };
    expect(footprint(brickCells(turned))).toEqual({ width: 1, height: 2 });
    expect(brickCells(turned)).toHaveLength(2);
    expect(placementAt(turned, [0, 4], new Map())?.y).toBe(-2);
    expect(brickCells({ ...first, turn: 4 })).toEqual(brickCells(first));
  });

  it('restores the same next piece from a saved seed, index, and rotation', () => {
    expect(nextBrick(123, 320, 3)).toEqual(nextBrick(123, 320, 3));
    expect(nextBrick(123, 0, 0).shape).toBe(0);
    expect(nextBrick(123, 1, 0).shape).toBe(1);
    expect(nextBrick(123, 2, 0).shape).toBe(2);
  });
});
