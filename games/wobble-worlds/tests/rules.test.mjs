import { test } from "node:test";
import assert from "node:assert/strict";
import { add, remove, tripStats, sandbox } from "../src/rules.ts";
test("Build one ship up across six trips using taps", () => {
  const ship = [];
  const builds = [[0], [1], [4, 0], [6, 2, 2, 1], [3, 3], [5, 1, 1, 2]];
  builds.forEach((list, i) => {
    for (const kind of list) add(ship, kind);
    const stats = tripStats(ship, i);
    assert.ok(stats.arrived, JSON.stringify({ ship, stats }));
  });
});
test("Keep free play open and allow silly builds", () => {
  const ship = [];
  assert.equal(tripStats(ship, 0).high, 0);
  add(ship, 2, -2);
  assert.ok(tripStats(ship, 0).loose);
  add(ship, 0, -1);
  assert.ok(tripStats(ship, 0).spin);
  add(ship, 0, 1);
  add(ship, 2, 2);
  assert.ok(tripStats(ship, 0).arrived);
  assert.ok(!tripStats(ship, sandbox).arrived);
});
test("Passengers count once, and taking a part out closes the gap", () => {
  const ship = [];
  for (const kind of [0, 5, 1, 0]) add(ship, kind, 0);
  remove(ship, ship[0]);
  assert.deepEqual(
    ship.map((p) => p.row),
    [0, 1, 2],
  );
  assert.deepEqual(tripStats(ship, 5).missing, [4, 3, 3]);
});
test("Fuel alone still gives a hop, and a wing steadies a leaning build", () => {
  const ship = [];
  add(ship, 1, 0);
  assert.equal(tripStats(ship, 0).high, 0);
  add(ship, 0, 1);
  assert.ok(tripStats(ship, 0).spin);
  add(ship, 3, -1);
  assert.equal(tripStats(ship, 0).spin, 0);
  assert.equal(tripStats(ship, 1).high, 7);
  assert.deepEqual(tripStats(ship, 2).missing, [4]);
});
test("Filling all slots never overwrites a piece", () => {
  const ship = [];
  for (let i = 0; i < 20; i++) add(ship, i % 7);
  const full = structuredClone(ship);
  add(ship, 1);
  assert.equal(ship.length, 20);
  assert.deepEqual(ship, full);
});
test("Tapping two boosters puts them on opposite sides", () => {
  const ship = [];
  add(ship, 2);
  assert.ok(tripStats(ship, sandbox).spin);
  add(ship, 2);
  assert.deepEqual(
    ship.map((p) => p.col),
    [-1, 1],
  );
  assert.equal(tripStats(ship, sandbox).spin, 0);
});
