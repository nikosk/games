import { test } from "node:test";
import assert from "node:assert/strict";
import { chase, distance, radius, yards } from "../src/chase.ts";
const tick = 1 / 60;

test("A 3 can eat 2 and 4 and turn the tables on a 7", () => {
  const g = chase(1);
  for (const n of [2, 4, 7]) {
    const rival = g.monsters.find((m) => m !== g.hero && m.n === n);
    const before = g.hero.n;
    rival.x = g.hero.x + 55;
    rival.y = g.hero.y;
    g.step(tick);
    assert.equal(g.hero.n, before + n);
  }
  assert.equal(g.monsters.length, 1);
});
test("Getting spat out keeps your size and gives you a head start", () => {
  const g = chase(1),
    rival = g.monsters.at(-1);
  rival.x = g.hero.x + 65;
  rival.y = g.hero.y;
  g.step(tick);
  assert.equal(g.chewing, rival);
  for (let i = 0; i < 75; i++) g.step(tick);
  assert.ok(!g.chewing && g.safe);
  assert.equal(g.hero.n, 3);
  assert.ok(distance(g.hero, rival) > 125);
});
test("Rivals can eat each other and berries keep an equal-size endgame playable", () => {
  const g = chase(2);
  g.monsters.splice(3);
  g.hero.n = 3;
  const [, a, b] = g.monsters;
  for (let i = 0; i < 125; i++) g.step(tick);
  a.x = 900;
  a.y = 390;
  b.x = 952;
  b.y = 390;
  g.step(tick);
  assert.equal(g.monsters.length, 2);
  assert.equal(b.n, 3);
  assert.ok(g.berries.length);
  Object.assign(g.hero, g.berries[0]);
  g.step(tick);
  assert.equal(g.hero.n, 4);
});
test("Rocks block a chase and stop a direct crossing", () => {
  const g = chase(1),
    r = g.rocks[0];
  g.hero.x = r.x - 140;
  g.hero.y = r.y;
  const monster = g.monsters.at(-1);
  monster.x = r.x + 140;
  monster.y = r.y;
  g.step(tick);
  assert.notEqual(monster.pose, 2);
  for (let i = 0; i < 20; i++) g.step(tick, { x: r.x + 200, y: r.y });
  assert.ok(distance(g.hero, r) >= r.r + radius(g.hero.n) - 0.01);
});
for (const [i, yard] of yards.entries())
  test(
    "Playground " + (i + 1) + " starts with reachable food and space to move",
    () => {
      const g = chase(i);
      assert.ok(g.monsters.some((m) => m.n < g.hero.n));
      for (const m of g.monsters) {
        for (const r of g.rocks) assert.ok(distance(m, r) > radius(m.n) + r.r);
        for (const n of g.monsters)
          if (n !== m) assert.ok(distance(m, n) > radius(m.n) + radius(n.n));
      }
    },
  );
