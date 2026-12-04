import { describe, expect, it } from 'vitest';
import { BrickPhysics, brickPose, makePhysicalBrick } from '../src/physics';

const square = { shape: 1, turn: 0, color: 0 };
const bar = { shape: 2, turn: 0, color: 1 };

function settle(physics: BrickPhysics, frames = 600): void {
  for (let frame = 0; frame < frames && physics.active; frame++) physics.step();
  expect(physics.active).toBe(false);
}

describe('brick physics', () => {
  it('extends the floor to distant placements and settles a falling brick', () => {
    const physics = new BrickPhysics();
    const piece = makePhysicalBrick(square);
    expect(physics.positionDrop(piece, [10000, -5])).toBe(true);
    physics.add(piece);
    for (let frame = 0; frame < 12; frame++) physics.step();
    expect(brickPose(piece).y).toBeGreaterThan(-5.4);
    settle(physics);
    expect(brickPose(piece).y).toBeCloseTo(-1, 2);
    expect(brickPose(piece).x).toBeCloseTo(9999.5, 2);
  });

  it('keeps a balanced brick on its support and wakes it when that support is removed', () => {
    const physics = new BrickPhysics();
    const support = makePhysicalBrick(bar, -1.5, -1);
    const top = makePhysicalBrick(square, -0.5, -5);
    physics.add(support);
    physics.add(top);
    settle(physics);
    expect(brickPose(top).y).toBeCloseTo(-2, 1);
    physics.remove(support);
    settle(physics);
    expect(brickPose(top).y).toBeCloseTo(-1, 1);
  });

  it('tips a brick that extends too far past its support', () => {
    const physics = new BrickPhysics([{ ...square, x: -0.5, y: -1 }]);
    const overhang = makePhysicalBrick(bar, 0.15, -3.1);
    physics.add(overhang);
    let tipped = false;
    for (let frame = 0; frame < 100; frame++) {
      physics.step();
      tipped ||= Math.abs(brickPose(overhang).angle ?? 0) > 0.3;
    }
    expect(tipped).toBe(true);
    expect(brickPose(overhang).y).toBeGreaterThan(-2);
  });

  it('reopens a tilted pose and straightens a touched brick', () => {
    const saved = { ...bar, angle: 0.3, x: -1.5, y: -1.6 };
    const physics = new BrickPhysics([saved]);
    const touching = physics.pieceAt([0, -1.1])!;
    const pose = brickPose(touching);
    expect(pose.x).toBeCloseTo(saved.x);
    expect(pose.y).toBeCloseTo(saved.y);
    expect(pose.angle).toBe(saved.angle);
    expect(physics.straighten(touching)).toBe(true);
    expect(brickPose(touching).angle).toBe(0);
    settle(physics);
    expect(brickPose(touching).y).toBeCloseTo(-1, 2);
  });

  it('uses the silhouette of an irregular brick for hit tests and drop clearance', () => {
    const corner = { shape: 4, color: 1, turn: 0, x: 10, y: -2 };
    const physics = new BrickPhysics([corner]);
    expect(physics.pieceAt([11.5, -1.5])).toBeUndefined();
    expect(physics.pieceAt([11.5, -0.5])?.brick.shape).toBe(4);
    const piece = makePhysicalBrick(square);
    expect(physics.positionDrop(piece, [11.5, -1.5])).toBe(true);
    expect(brickPose(piece).y).toBeCloseTo(-2, 5);
  });
});
