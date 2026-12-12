import { test } from "node:test";
import assert from "node:assert/strict";
import { pond, ponds, launch, canClear } from "../src/pond.ts";
const routes = [
  [[4, 150, 0]],
  [[2, 152, -34]],
  [[3, 150, 0]],
  [
    [8, 150, -57],
    [5, 150, 0],
  ],
  [
    [2, 160, 0],
    [1, -135, 0],
  ],
];
function flick(p, n, x, y) {
  const f = p.frogs.find((f) => f.n === n);
  const predicted = p.trace(f, { x, y }).target?.n;
  const count = p.events.length;
  launch(f, { x, y });
  for (let i = 0; i < 1000 && p.moving; i++) p.step();
  assert.equal(p.moving, false);
  assert.equal(p.events[count]?.b, predicted);
}
ponds.forEach((layout, i) =>
  test("Clear pond " + (i + 1) + " within its flick limit", () => {
    const p = pond(i);
    assert.ok(canClear(p.frogs.map((f) => f.n)));
    assert.ok(routes[i].length <= layout.flicks);
    for (const shot of routes[i]) flick(p, ...shot);
    assert.equal(p.sunk, false);
    assert.equal(p.frogs.length, 0);
    assert.equal(
      p.events.filter((e) => e.a + e.b === 10).length,
      layout.frogs.reduce((a, f) => a + f[2], 0) / 10,
    );
  }),
);
test("Over ten sinks without a splash", () => {
  const p = pond(0);
  p.frogs[0].n = 8;
  flick(p, 8, 150, 0);
  assert.ok(p.sunk);
  assert.equal(p.events.length, 1);
  assert.equal(p.frogs.length, 2);
});
test("Spot stranded groups even when the total is a multiple of ten", () => {
  assert.equal(canClear([9, 7, 4]), false);
  assert.equal(canClear([2, 4, 3, 7, 4]), true);
});
