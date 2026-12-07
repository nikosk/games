import { expect, it } from 'vitest';
import { Shake } from '../src/meadow';

it('requires a return stroke and ignores duplicate and expired samples', () => {
  const shake = new Shake();
  expect(shake.sample(7,0,0,0)).toBe(false);
  expect(shake.sample(7,0,0,0)).toBe(false);
  expect(shake.sample(-7,0,0,700)).toBe(false);
  expect(shake.sample(7,0,0,800)).toBe(true);
  expect(shake.sample(0,0,1,810)).toBe(false);
});
