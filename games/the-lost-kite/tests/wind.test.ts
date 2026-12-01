import { test } from 'node:test';
import assert from 'node:assert/strict';
import { puzzles } from '../src/garden.ts';
import { traceGust } from '../src/wind.ts';

const { target, obstacle, source, demo } = puzzles.hedge;
assert.ok(source && obstacle);

test('one long move cannot jump over the hedge, but a curved gust can', () => {
  assert.equal(traceGust([source, target], target, obstacle, source).kind, 'blocked');
  assert.equal(traceGust(demo, target, obstacle, source).kind, 'ribbon');
  assert.equal(traceGust([source, { x: 420, y: 493 }, { x: 750, y: 480 }, target], target, obstacle, source).kind, 'ribbon');
});

test('a broad swipe aimed just short of the first ribbon reaches it', () => {
  const fig = puzzles.fig.target;
  assert.equal(traceGust([{ x: 340, y: 440 }, { x: 620, y: 320 }], fig).kind, 'ribbon');
  assert.equal(traceGust([fig], fig).kind, 'miss');
});

test('the hedge cannot be bypassed by drawing only on the far side', () => {
  assert.equal(traceGust([{ x: 780, y: 490 }, target], target, obstacle, source).kind, 'no-breeze');
});
