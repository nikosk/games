export const parts = [
  { name: "Engine", pic: 1, power: 5, weight: 0 },
  { name: "Fuel", pic: 2, power: 0, weight: 0 },
  { name: "Booster", pic: 3, power: 3, weight: 0 },
  { name: "Wing", pic: 4, power: 0, weight: 0 },
  { name: "Pip", pic: 5, power: 0, weight: 2 },
  { name: "Pop", pic: 6, power: 0, weight: 3 },
  { name: "Cargo", pic: 15, power: 0, weight: 4 },
] as const;
export const trips = [
  { name: "Clouds", height: 3, bring: [] },
  { name: "Rainbow", height: 7, bring: [] },
  { name: "Moon", height: 10, bring: [4] },
  { name: "Cheese Planet", height: 13, bring: [6] },
  { name: "Saturn", height: 16, bring: [3, 3] },
  { name: "Deep Space", height: 22, bring: [4, 5, 3, 3] },
  { name: "Free play", height: 0, bring: [] },
];
export type Piece = { kind: number; col: number; row: number };
export const sandbox = trips.length - 1;
export const rows = 4;
export function heightAt(ship: Piece[], col: number) {
  return ship.filter((p) => p.col === col).length;
}
// The toy stacks are magnetic. The centre stack carries the cockpit.
export function add(ship: Piece[], kind: number, col?: number) {
  const order = [2, 3].includes(kind) ? [-1, 1, -2, 2, 0] : [0, -1, 1, -2, 2];
  const free = order.filter((c) => heightAt(ship, c) < rows);
  if (!free.length) return;
  const lean = ship.reduce((sum, p) => sum + p.col, 0);
  if (free[0] !== 0 && lean !== 0)
    free.sort((a, b) => Math.abs(a + lean) - Math.abs(b + lean));
  const dest =
    col === undefined
      ? free[0]!
      : free.sort((a, b) => Math.abs(a - col) - Math.abs(b - col))[0]!;
  ship.push({ kind, col: dest, row: heightAt(ship, dest) });
}
export function remove(ship: Piece[], piece: Piece) {
  ship.splice(ship.indexOf(piece), 1);
  for (const p of ship) if (p.col === piece.col && p.row > piece.row) p.row--;
}
export function tripStats(ship: Piece[], level: number) {
  const trip = trips[level]!;
  let power = 0,
    weight = 2,
    fuel = 0,
    wings = 0,
    lean = 0;
  const missing = trip.bring.slice();
  for (const { kind, col } of ship) {
    const part = parts[kind]!;
    power += part.power;
    weight += part.weight;
    if (kind === 1) fuel += 4;
    if (kind === 3) wings++;
    lean += col;
    const i = missing.indexOf(kind);
    if (i >= 0) missing.splice(i, 1);
  }
  const loose = ship.some(
    (p) => Math.abs(p.col) === 2 && !heightAt(ship, Math.sign(p.col)),
  );
  const spin = Math.sign(lean) * Math.max(0, Math.abs(lean) - 2 * wings);
  const reach = power > weight ? power - weight + fuel : 0;
  const high = Math.min(reach, loose ? 2 : spin ? 4 : Infinity);
  const arrived =
    level !== sandbox &&
    high >= trip.height &&
    !missing.length &&
    !spin &&
    !loose;
  const tip = loose
    ? "Join the gaps"
    : power <= weight
      ? "Add more power"
      : spin
        ? "Add a wing or balance both sides"
        : missing.length
          ? "Bring " + parts[missing[0]!]!.name
          : high < trip.height
            ? "Add fuel or power"
            : "Ready!";
  return { power, weight, fuel, spin, loose, high, missing, arrived, tip };
}
