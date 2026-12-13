import { test } from "node:test";
import assert from "node:assert/strict";
import {
  add,
  remove,
  tripStats,
  sandbox,
  trips,
  Part as P,
} from "../src/rules.ts";

test("Every trip can be built with taps using its picture hints", () => {
  for (const [level, trip] of trips.entries()) {
    const ship = [];
    assert.ok(trip.tray.length >= 5 && trip.tray.length <= 8);
    let stats = tripStats(ship, level);
    while (!stats.arrived && ship.length < 20) {
      assert.ok(trip.tray.includes(stats.hint));
      add(ship, stats.hint);
      stats = tripStats(ship, level);
    }
    assert.ok(stats.arrived, trip.name);
    assert.ok(!tripStats(ship, sandbox).arrived);
    remove(ship, ship.at(-1));
    assert.ok(!tripStats(ship, level).arrived);
  }
});
test("A passenger needs extra balloons", () => {
  const ship = [];
  for (let i = 0; i < 3; i++) add(ship, P.Balloon);
  assert.ok(tripStats(ship, 0).arrived);
  add(ship, P.Pip);
  assert.ok(!tripStats(ship, 0).arrived);
  add(ship, P.Balloon);
  assert.ok(tripStats(ship, 0).arrived);
});
test("Extra lift cannot replace a rescue hook", () => {
  const ship = [];
  for (const kind of [P.Rotor, P.Rotor, P.Skids]) add(ship, kind);
  assert.deepEqual(tripStats(ship, 2).missing, [P.Hook]);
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
  add(ship, 2);
  assert.deepEqual(
    ship.map((p) => p.col),
    [-1, 1],
  );
});
