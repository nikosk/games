import { test } from "node:test";
import assert from "node:assert/strict";
import { levels, combine } from "../src/rules.ts";
function solve(w, a, b) {
  if (!b.length) return w === 2 || !a.length;
  return b.some((v, i) => {
    const rest = b.filter((_, k) => k !== i);
    return (w === 1 ? rest : a).some((n, j) => {
      const x = combine(w, n, v);
      if (x === null) return false;
      const next = (w === 1 ? rest : a).filter((_, k) => k !== j);
      if (x) next.push(x);
      return w === 1 ? solve(w, [], next) : solve(w, next, rest);
    });
  });
}
test("all islands can be cleared", () =>
  levels.forEach((levels, w) =>
    levels.forEach(([a, b]) => assert.ok(solve(w, a, b))),
  ));
