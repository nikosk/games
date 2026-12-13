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
test("dragging can change balance without changing the inventory", () => {
  const ship = [];
  for (const col of [1, 2, 3]) add(ship, P.Balloon, col, 0);
  assert.equal(tripStats(ship, 0).mishap, "spin");
  remove(ship, ship[2]);
  add(ship, P.Balloon, -1, 0);
  assert.equal(tripStats(ship, 0).arrived, true);
  assert.equal(new Set(ship.map((p) => p.col)).size, 3);
});
test("an elephant chills a lightly heated airship", () => {
  const ship = [];
  for (const k of [P.Blimp, P.Heat, P.Fan, P.Elephant]) add(ship, k);
  assert.equal(tripStats(ship, 5).mishap, "cold");
});
test("another engine can run the tank dry even with enough lift", () => {
  const ship = [];
  for (const k of [P.Engine, P.Fuel, P.Engine, P.Engine, P.Engine])
    add(ship, k);
  assert.equal(tripStats(ship, 7).mishap, "dry");
  add(ship, P.Fuel);
  assert.notEqual(tripStats(ship, 7).mishap, "dry");
});
