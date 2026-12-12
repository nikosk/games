import { test } from "node:test";
import assert from "node:assert/strict";
import { pond, ponds, launch, canClear } from "../src/pond.ts";
// Each flick selects an index among the remaining frogs, then pulls back by x,y.
// prettier-ignore
const routes = [
  [[0, 150, 0]],
  [[0, 152, -34]],
  [[0, 150, 0]],
  [[0, 150, -57], [0, 150, 0]],
  [[0, 160, 0], [1, -135, 0]],
  [[2, -118, 84], [6, 50, -136], [1, 144, 13], [1, -38, -140], [1, -38, -140], [0, 103, 103]],
  [[7, 93, 111], [3, 93, 111], [0, 93, 111], [1, -19, 34], [2, 119, -83], [0, -104, 2], [1, -103, -103]],
  [[7, -35, -141], [5, 131, 61], [3, 126, -72], [3, -5, 72], [0, -27, -54], [0, 111, 93], [0, -143, 25]],
  [[0, 25, 143], [8, -50, 136], [7, 144, 13], [0, 136, -50], [2, 38, 140], [1, -25, 98], [0, -143, -25]],
  [[6, -143, -25], [5, 83, -119], [5, -126, -73], [1, 38, 140], [0, 143, 25], [0, -136, 50]],
  [[6, -61, 131], [8, 79, -122], [4, -144, -19], [4, 13, -144], [1, -140, 38], [1, -73, -126]],
  [[5, 38, 140], [2, 144, 13], [7, 111, -93], [0, 144, -15], [3, 54, -135], [1, -141, -34]],
  [[12, 61, -131], [7, -136, -50], [7, 103, 103], [4, -126, -73], [1, -93, -111], [1, 140, -38]],
  [[1, -136, -50], [3, -10, 145], [6, -105, -100], [4, -136, -50], [2, 103, -103], [3, 44, 30], [2, 97, 14], [3, 119, -83], [0, 103, 103]],
  [[16, -38, -140], [5, -143, -25], [3, -126, 73], [1, 93, 111], [1, -126, 73], [2, 144, -13], [1, -77, -9], [0, 57, -47], [0, 103, -103]]
];
function flick(p, i, x, y) {
  launch(p.frogs[i], { x, y });
  for (let i = 0; i < 1000 && p.moving; i++) p.step();
  assert.equal(p.moving, false);
  assert.ok(canClear(p.frogs.map((f) => f.n)));
}
ponds.forEach((layout, i) =>
  test("Clear pond " + (i + 1), () => {
    const p = pond(i);
    assert.ok(canClear(p.frogs.map((f) => f.n)));
    for (const shot of routes[i]) flick(p, ...shot);
    assert.equal(p.frogs.length, 0);
    assert.equal(
      p.events.filter((e) => e.a + e.b === 10).length,
      layout.frogs.reduce((a, f) => a + f[2], 0) / 10,
    );
  }),
);
test("Misses never use up a turn", () => {
  const p = pond(0);
  for (let i = 0; i < 30; i++) flick(p, 0, 0, i % 2 ? 25 : -25);
  assert.equal(p.frogs.length, 4);
  flick(p, 0, 150, 0);
  assert.equal(p.frogs.length, 0);
});
test("Over ten bounces and leaves the frogs in play", () => {
  const p = pond(0);
  p.frogs[2].n = 7;
  p.frogs[3].n = 3;
  flick(p, 1, 62, 0);
  assert.deepEqual(
    p.frogs.map((f) => f.n),
    [4, 6, 7, 3],
  );
  assert.equal(p.events.length, 0);
});
test("Merging 4 and 3 would strand 6 and 7", () => {
  const p = pond(0);
  const [a, b, c] = p.frogs;
  assert.ok(p.matches(a, b));
  assert.ok(!p.matches(a, c));
  assert.equal(canClear([9, 7, 4]), false);
  assert.equal(canClear([2, 4, 3, 7, 4]), true);
});
test("Bank preview points to the frog that merges", () => {
  const p = pond(3);
  const target = p.trace(p.frogs[0], { x: 150, y: -57 }).target;
  assert.equal(target?.n, 2);
  flick(p, 0, 150, -57);
  assert.equal(p.events[0].b, 2);
});
