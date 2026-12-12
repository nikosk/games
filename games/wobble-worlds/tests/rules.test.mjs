import { test } from "node:test";
import assert from "node:assert/strict";
import { rockets, combine } from "../src/rules.ts";
function solve(a, b) {
  if (!b.length) return !a.length;
  return b.some((v, i) => {
    const rest = b.filter((_, k) => k !== i);
    return a.some((n, j) => {
      const x = combine(n, v);
      if (x === null) return false;
      const next = a.filter((_, k) => k !== j);
      if (x) next.push(x);
      return solve(next, rest);
    });
  });
}
test("rocket island can be cleared", () =>
  rockets.forEach(([a, b]) => assert.ok(solve(a, b))));
