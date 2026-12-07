import { expect, it } from 'vitest';
import { readTilt, tiltInput } from '../src/tilt';

function tablet(roll: number, pitch: number, orientation: number) {
  const rotation = orientation * Math.PI / 180;
  const right = -Math.sin(roll) * 9.81;
  const up = Math.sin(pitch) * Math.cos(roll) * 9.81;
  const face = Math.cos(pitch) * Math.cos(roll) * 9.81;
  return readTilt(right * Math.cos(rotation) + up * Math.sin(rotation),
    -right * Math.sin(rotation) + up * Math.cos(rotation), face, orientation);
}

it.each([0, 90, 180, 270])('keeps roll and pitch independent at screen angle %d', (orientation) => {
  const neutral = tablet(0, 0.8, orientation);
  const bank = tiltInput(tablet(0.2, 0.8, orientation), neutral);
  expect(bank.x).toBeGreaterThan(0.6);
  expect(bank.y).toBe(0);
  const climb = tiltInput(tablet(0, 0.95, orientation), neutral);
  expect(climb.x).toBe(0);
  expect(climb.y).toBeGreaterThan(0.6);
  const diveLeft = tiltInput(tablet(-0.2, 0.65, orientation), neutral);
  expect(diveLeft.x).toBeLessThan(-0.6);
  expect(diveLeft.y).toBeLessThan(-0.6);
});

it('ignores small movements around a comfortable starting position', () => {
  const neutral = tablet(0.12, 0.8, 90);
  expect(tiltInput(tablet(0.13, 0.79, 90), neutral)).toEqual({ x: 0, y: 0 });
});
