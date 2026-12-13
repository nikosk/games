import { launch } from "../src/flight.ts";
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
    while (stats.hint !== undefined && ship.length < 20) {
      assert.ok(trip.tray.includes(stats.hint));
      add(ship, stats.hint);
      stats = tripStats(ship, level);
    }
    assert.ok(launch(ship, level).advance(3).wonAt, trip.name);
    assert.equal(launch(ship, sandbox).advance(3).wonAt, undefined);
    remove(ship, ship.at(-1));
    assert.ok(tripStats(ship, level).hint !== undefined);
  }
});
test("A passenger needs extra balloons", () => {
  const ship = [];
  for (let i = 0; i < 3; i++) add(ship, P.Balloon);
  assert.ok(launch(ship, 0).advance(3).wonAt);
  add(ship, P.Pip);
  assert.ok(!launch(ship, 0).advance(3).wonAt);
  add(ship, P.Balloon);
  assert.ok(launch(ship, 0).advance(3).wonAt);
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
  assert.equal(launch(ship, 0).advance(3).wonAt, undefined);
  remove(ship, ship[2]);
  add(ship, P.Balloon, -1, 0);
  assert.ok(launch(ship, 0).advance(3).wonAt);
  assert.equal(new Set(ship.map((p) => p.col)).size, 3);
});
test("an elephant chills a lightly heated airship", () => {
  const ship = [];
  for (const k of [P.Blimp, P.Heat, P.Fan, P.Elephant]) add(ship, k);
  assert.ok(launch(ship, 5).advance(2).heat < 0.1);
});
test("another engine can run the tank dry even with enough lift", () => {
  const ship = [];
  for (const k of [P.Engine, P.Fuel, P.Engine, P.Engine, P.Engine])
    add(ship, k);
  assert.equal(launch(ship, 7).advance(2.2).fuel, 0);
  add(ship, P.Fuel);
  assert.ok(launch(ship, 7).advance(2.2).fuel > 0);
});

function balloons(cols) {
  return cols.map((col) => ({ col, row: -1, kind: P.Balloon }));
}
test("a balanced chair rises vertically, mirrored balloons tilt and drift in opposite directions", () => {
  const centre = launch(balloons([-1, 0, 1]), 0).advance(1.6);
  const right = launch(balloons([0, 1, 2]), 0).advance(1.6);
  const left = launch(balloons([0, -1, -2]), 0).advance(1.6);
  assert.ok(centre.altitude > 300 && Math.abs(centre.origin.x) < 2);
  assert.ok(right.angle < -0.3 && right.origin.x < -20);
  assert.ok(Math.abs(right.angle + left.angle) < 0.01);
  assert.ok(Math.abs(right.origin.x + left.origin.x) < 2);
});
test("pulling during ascent changes the outcome with identical parts", () => {
  const ship = balloons([-1, 0]);
  const a = launch(ship, 0),
    b = launch(ship, 0);
  assert.deepEqual(a.advance(0.5), b.advance(0.5));
  assert.equal(a.advance(3).wonAt, undefined);
  assert.ok(b.advance(3, { x: 0, y: -160 }).wonAt);
});
test("tethers lag behind a sudden pull and then swing", () => {
  const w = launch(balloons([0, -1, 1]), 0);
  w.advance(0.65);
  const offset = (p) => p.balloons[0].position.x - p.balloons[0].anchor.x;
  const tug = offset(w.advance(0.88, { x: 175, y: 0 }));
  assert.ok(tug < -3);
  assert.ok(offset(w.advance(1.4)) > tug);
});
test("an unpowered chair lands on the floor", () => {
  const p = launch([], 0).advance(2);
  assert.ok(p.impact > 0);
  assert.ok(Math.abs(p.ground - p.origin.y - 41) < 2);
});
test("a passenger under the offset lift counterbalances it and slows the climb", () => {
  const ship = balloons([0, 1, 2]);
  const light = launch(ship, 0).advance(1.6);
  const loaded = launch([...ship, { kind: P.Pip, col: 2, row: 0 }], 0).advance(
    1.6,
  );
  assert.ok(Math.abs(loaded.angle) < Math.abs(light.angle));
  assert.ok(loaded.altitude < light.altitude);
});
test("off-centre rotors turn thrust sideways", () => {
  const build = (col) =>
    launch([{ kind: P.Rotor, row: -1, col }], 2).advance(0.8).origin;
  assert.ok(Math.abs(build(0).x) < 1);
  assert.ok(build(1).x < 0 && build(-1).x > 0);
});
