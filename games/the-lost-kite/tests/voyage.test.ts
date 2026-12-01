import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Voyage } from '../src/voyage.ts';

test('the boat needs different sail orientations for the crossing and the dock', () => {
  const boat = new Voyage('harbor');
  assert.equal(boat.draw(boat.demo).advance, undefined);
  boat.tap(boat.sailPoint(), 0);
  boat.apply(boat.draw(boat.demo), 0);
  assert.equal(boat.step, 1);
  assert.equal(boat.draw(boat.demo).advance, undefined);
  boat.tap(boat.sailPoint(), 0);
  assert.equal(boat.draw(boat.demo).finish, true);
});

test('a wrong chime resets the tune and the demonstrated order opens the gate', () => {
  const hill = new Voyage('hill');
  for (let i = 0; i < 2; i++) hill.apply(hill.draw(hill.demo), 0);
  assert.equal(hill.step, 2);
  const wrong = hill.draw([{ x: 265, y: 390 }, { x: 430, y: 292 }]);
  assert.equal(wrong.advance, false);
  hill.apply(wrong, 0);
  assert.equal(hill.step, 0);
  for (let i = 0; i < 2; i++) hill.apply(hill.draw(hill.demo), 0);
  assert.equal(hill.draw(hill.demo).finish, true);
});

test('the final gust needs to carry the kite around the tree', () => {
  const kite = new Voyage('flight');
  kite.apply(kite.draw(kite.demo), 0);
  assert.equal(kite.step, 1);
  const direct = kite.draw([kite.demo[0]!, kite.demo.at(-1)!]);
  assert.equal(direct.advance, undefined);
  assert.equal(kite.draw(kite.demo).finish, true);
});
