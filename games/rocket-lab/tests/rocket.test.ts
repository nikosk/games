import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fly, missions, type Kind, type Rocket } from '../src/rocket.ts';

const [space, orbit, moon, mars] = missions as [typeof missions[0], typeof missions[0], typeof missions[0], typeof missions[0]];
const moonRocket = (): Rocket => ({
  stages: [{ parts: ['bigTank', 'smallEngine'] }, { parts: ['bigTank', 'smallEngine', 'smallTank', 'smallTank'] }, { parts: ['boosters', 'bigEngine', 'bigTank'] }],
  extras: ['legs'],
});
const marsRocket = (): Rocket => ({
  stages: [{ parts: ['bigTank', 'smallEngine'] }, { parts: ['bigTank', 'smallEngine'] }, { parts: ['boosters', 'boosters', 'bigTank', 'smallEngine', 'smallTank'] }],
  extras: ['legs', 'chute', 'shield'],
});

test('the starter rocket hops but needs fuel to reach space', () => {
  assert.equal(fly({ stages: [{ parts: ['smallEngine'] }], extras: [] }, space).fail, 'fuel');
  assert.equal(fly({ stages: [{ parts: ['bigTank', 'bigEngine'] }], extras: [] }, space).fail, undefined);
});

test('a big stack with a small engine is too heavy to leave the pad', () => {
  const r = fly({ stages: [{ parts: ['bigTank', 'bigTank', 'bigTank', 'smallEngine'] }], extras: [] }, space);
  assert.equal(r.fail, 'heavy');
  assert.equal(r.reach, 0);
});

test('no single stage reaches orbit, however it is packed', () => {
  const pieces: Kind[] = ['smallTank', 'bigTank', 'smallEngine', 'bigEngine', 'boosters'];
  let best = 0;
  const limits = [6, 6, 4, 4, 2];
  const counts = [0, 0, 0, 0, 0];
  const walk = (i: number) => {
    if (i === pieces.length) {
      const parts = pieces.flatMap((k, j) => Array<Kind>(counts[j]!).fill(k));
      const r = fly({ stages: [{ parts }], extras: [] }, orbit);
      assert.notEqual(r.fail, undefined);
      best = Math.max(best, r.reach);
      return;
    }
    for (counts[i] = 0; counts[i]! <= limits[i]!; counts[i]!++) if (pieces.slice(0, i).reduce((n, _, j) => n + counts[j]!, 0) + counts[i]! <= 10) walk(i + 1);
    counts[i] = 0;
  };
  walk(0);
  assert.ok(best > 0.6, 'one stage should still get most of the way');
  assert.equal(fly({ stages: [{ parts: ['bigTank', 'smallEngine'] }, { parts: ['boosters'] }], extras: [] }, orbit).fail, undefined);
});

test('the Moon needs legs, Mars needs a heat shield, and a parachute saves Mars fuel', () => {
  assert.equal(fly(moonRocket(), moon).fail, undefined);
  assert.equal(fly({ ...moonRocket(), extras: [] }, moon).fail, 'legs');
  assert.equal(fly(marsRocket(), mars).fail, undefined);
  assert.equal(fly({ ...marsRocket(), extras: ['legs', 'chute'] }, mars).fail, 'burn');
  const noChute = fly({ ...marsRocket(), extras: ['legs', 'shield'] }, mars);
  assert.equal(noChute.fail, 'fuel');
});

test('parachutes do nothing on the airless Moon', () => {
  const a = fly(moonRocket(), moon), b = fly({ ...moonRocket(), extras: ['legs', 'chute'] }, moon);
  assert.ok(b.reach <= a.reach);
});

test('each stage colours its own stretch of the route, bottom stage first', () => {
  const r = fly(moonRocket(), moon);
  assert.deepEqual(r.segments.map((s) => s.stage), [2, 1, 0]);
  for (let i = 1; i < r.segments.length; i++) assert.equal(r.segments[i]!.from, r.segments[i - 1]!.to);
  assert.equal(r.segments.at(-1)!.to, moon.legs.length);
});
