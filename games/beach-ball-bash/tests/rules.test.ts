import { describe, expect, it } from 'vitest';
import {
  LEVELS,
  aimPoints,
  isBlockDown,
  isCastleToppled,
  launchVelocity,
  starsForThrows,
  type BlockState,
} from '../src/game/rules';

describe('launchVelocity', () => {
  it('launches opposite to the drag, scaled by power', () => {
    const v = launchVelocity({ x: -100, y: 0 }, 160, 960);
    expect(v.x).toBe(600);
    expect(v.y).toBe(0);
  });

  it('clamps long drags to maxDrag', () => {
    const v = launchVelocity({ x: -1000, y: 0 }, 160, 960);
    expect(v.x).toBe(960);
  });

  it('returns zero for no drag', () => {
    expect(launchVelocity({ x: 0, y: 0 }, 160, 960)).toEqual({ x: 0, y: 0 });
  });
});

describe('aimPoints', () => {
  it('projects a parabola starting at the ball and ending lower with gravity', () => {
    const points = aimPoints({ x: 100, y: 400 }, { x: 500, y: -400 }, 1500, 1 / 20, 14);
    expect(points).toHaveLength(14);
    expect(points[0]).toEqual({ x: 100, y: 400 });
    const last = points[13];
    expect(last).toBeDefined();
    expect(last!.y).toBeGreaterThan(400);
  });
});

describe('starsForThrows', () => {
  it('gives 3 stars at par, 2 within two over par, 1 after that', () => {
    expect(starsForThrows(1, 1)).toBe(3);
    expect(starsForThrows(2, 1)).toBe(2);
    expect(starsForThrows(3, 1)).toBe(2);
    expect(starsForThrows(4, 1)).toBe(1);
  });
});

describe('isBlockDown', () => {
  const groundY = 480;

  it('is false for an untouched block', () => {
    const block: BlockState = { startX: 600, startY: 440, x: 600, y: 440 };
    expect(isBlockDown(block, groundY)).toBe(false);
  });

  it('is true when the block moved beyond the threshold', () => {
    const block: BlockState = { startX: 600, startY: 440, x: 645, y: 444 };
    expect(isBlockDown(block, groundY)).toBe(true);
  });

  it('is true when the block fell onto the sand', () => {
    const block: BlockState = { startX: 600, startY: 440, x: 600, y: 475 };
    expect(isBlockDown(block, groundY)).toBe(true);
  });
});

describe('isCastleToppled', () => {
  const groundY = 480;
  const down: BlockState = { startX: 0, startY: 0, x: 60, y: 10 };
  const up: BlockState = { startX: 0, startY: 0, x: 0, y: 0 };

  it('is false for an empty castle', () => {
    expect(isCastleToppled([], groundY)).toBe(false);
  });

  it('is false when fewer than 60% of blocks are down', () => {
    expect(isCastleToppled([down, down, up, up], groundY)).toBe(false);
  });

  it('is true when 60% or more of blocks are down', () => {
    expect(isCastleToppled([down, down, down, up], groundY)).toBe(true);
  });
});

describe('LEVELS', () => {
  it('starts with a five-block castle', () => {
    expect(LEVELS[0]?.blocks).toHaveLength(5);
  });
});
