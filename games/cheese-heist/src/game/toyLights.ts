/** Each selected switch flips its connected lights. Shared lights flip twice. */
export function switchedLights(wiring: readonly (readonly number[])[], active: Iterable<number>): Set<number> {
  const lit = new Set<number>();
  for (const index of active) {
    for (const lamp of wiring[index]!) {
      if (!lit.delete(lamp)) lit.add(lamp);
    }
  }
  return lit;
}

export function lightsMatch(lit: ReadonlySet<number>, target: readonly number[]): boolean {
  return lit.size === target.length && target.every((lamp) => lit.has(lamp));
}
