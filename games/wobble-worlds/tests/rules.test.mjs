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

function balloons(cols) {
  return cols.map((col) => ({ col, row: -1, kind: P.Balloon }));
}
test("a balanced chair rises vertically, mirrored balloons tilt and drift in opposite directions", () => {
  const centre = tripStats(balloons([-1, 0, 1]), 0).motion;
  const right = tripStats(balloons([0, 1, 2]), 0);
  const left = tripStats(balloons([0, -1, -2]), 0);
  assert.ok(right.arrived && left.arrived);
  assert.ok(centre.last.y < 0);
  assert.ok(Math.abs(centre.last.x) < 1e-6);
  assert.ok(Math.abs(centre.peak) < 1e-6);
  for (const t of [0.8, 1.5, 2.7]) {
    const a = right.motion.at(t),
      b = left.motion.at(t);
    assert.ok(a.angle < 0 && a.x < 0);
    assert.ok(Math.abs(a.x + b.x) < 1e-6);
    assert.ok(Math.abs(a.angle + b.angle) < 1e-6);
    assert.ok(Math.abs(a.y - b.y) < 1e-6);
  }
});
test("a passenger under the offset lift counterbalances it and slows the climb", () => {
  const ship = balloons([0, 1, 2]);
  const light = tripStats(ship, 0).motion;
  const loaded = tripStats(
    [...ship, { kind: P.Pip, col: 2, row: 0 }],
    0,
  ).motion;
  assert.ok(Math.abs(loaded.peak) < Math.abs(light.peak));
  assert.ok(loaded.last.y > light.last.y);
});
test("off-centre rotors turn thrust sideways", () => {
  const build = (col) =>
    tripStats([{ kind: P.Rotor, row: -1, col }], 2).motion.last;
  assert.ok(Math.abs(build(0).x) < 1e-6);
  assert.ok(build(1).x < 0 && build(-1).x > 0);
});
