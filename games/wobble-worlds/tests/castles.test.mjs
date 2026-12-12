import { test } from "node:test";
import assert from "node:assert/strict";
import Matter from "matter-js";
import { buildFort, forts, toppled } from "../src/castles.ts";

for (const [level, fort] of forts.entries()) {
  test("Castle " + (level + 1) + " stands until its supports break", () => {
    const { engine, blocks } = buildFort(level);
    const roofs = blocks.filter((b) => b.roof);
    const settle = () => {
      for (let i = 0; i < 360; i++) Matter.Engine.update(engine, 1000 / 120);
    };
    settle();
    assert.equal(roofs.length, fort.towers.length);
    assert.ok(!roofs.some(toppled));
    for (const [x] of fort.towers) {
      const support = blocks.find(
        (b) => b.hp && Math.abs(b.body.position.x - (x - 70)) < 1,
      );
      Matter.Composite.remove(engine.world, support.body);
    }
    settle();
    assert.ok(roofs.every(toppled));
  });
}
