// The first seven ids belong to rockets saved by the original workshop.
export enum Part {
  Engine,
  Fuel,
  Booster,
  Fin,
  Pip,
  Pop,
  Cargo,
  Balloon,
  Envelope,
  Heat,
  Rotor,
  Skids,
  Prop,
  Wheels,
  Wing,
  Blimp,
  Fan,
  Jet,
  Sweep,
  Ring,
  Cell,
  Solar,
  Crystal,
  Heart,
  Bear,
  Flag,
  Gift,
  Elephant,
  Satellite,
  Legs,
  Hook,
  Alien,
}
const {
  Engine,
  Fuel,
  Booster,
  Fin,
  Pip,
  Pop,
  Cargo,
  Balloon,
  Envelope,
  Heat,
  Rotor,
  Skids,
  Prop,
  Wheels,
  Wing,
  Blimp,
  Fan,
  Jet,
  Sweep,
  Ring,
  Cell,
  Solar,
  Crystal,
  Heart,
  Bear,
  Flag,
  Gift,
  Elephant,
  Satellite,
  Legs,
  Hook,
  Alien,
} = Part;
function part(pic: number, lift = 0, weight = 0) {
  return { pic, lift, weight };
}
export const parts = [
  part(1, 5),
  part(2),
  part(3, 4),
  part(4),
  part(5, 0, 2),
  part(6, 0, 3),
  part(15, 0, 4),
  part(32, 2),
  part(33, 5),
  part(34, 2),
  part(35, 4),
  part(36),
  part(37, 5),
  part(38),
  part(39, 2),
  part(40, 8),
  part(41, 3),
  part(42, 5),
  part(43, 2),
  part(44, 6),
  part(45, 2),
  part(46, 4),
  part(47, 8),
  part(28),
  part(29, 0, 1),
  part(30),
  part(31, 0, 2),
  part(53, 0, 8),
  part(55, 0, 4),
  part(56),
  part(61),
  part(58, 0, 2),
];
function trip(
  name: string,
  goal: number,
  target: number,
  tray: Part[],
  bring: Part[],
) {
  return { name, goal, target, tray, bring };
}
export const trips = [
  trip("Balloon chair", 48, 6, [Balloon, Bear, Pip, Heart, Flag], []),
  trip(
    "Hot-air balloon",
    8,
    7,
    [Envelope, Heat, Pip, Bear, Flag, Heart],
    [Envelope, Heat, Pip],
  ),
  trip(
    "Bunny rescue",
    49,
    8,
    [Rotor, Skids, Hook, Pop, Heart, Flag],
    [Rotor, Skids, Hook],
  ),
  trip(
    "Across the sea",
    51,
    9,
    [Prop, Wing, Wheels, Pip, Flag, Bear],
    [Wing, Wing, Prop, Wheels],
  ),
  trip(
    "Toy delivery",
    52,
    8,
    [Prop, Wing, Cargo, Gift, Bear, Wheels, Heart],
    [Wing, Cargo, Gift, Bear],
  ),
  trip(
    "Elephant airlift",
    59,
    10,
    [Blimp, Fan, Elephant, Hook, Flag, Pop],
    [Blimp, Fan, Hook, Elephant],
  ),
  trip(
    "Rainbow race",
    9,
    14,
    [Jet, Sweep, Pop, Wheels, Heart, Flag],
    [Sweep, Sweep, Jet, Pop],
  ),
  trip(
    "Moon rocket",
    10,
    17,
    [Engine, Fuel, Booster, Fin, Pip, Flag, Pop],
    [Engine, Fuel, Fin, Pip, Flag],
  ),
  trip(
    "Alien rescue",
    54,
    16,
    [Ring, Cell, Hook, Pop, Heart, Alien],
    [Ring, Cell, Cell, Hook, Pop],
  ),
  trip(
    "Satellite launch",
    55,
    20,
    [Booster, Fuel, Engine, Satellite, Fin, Pip, Cargo],
    [Booster, Booster, Fuel, Engine, Satellite],
  ),
  trip(
    "Saturn explorer",
    12,
    22,
    [Engine, Solar, Legs, Fuel, Pip, Pop, Flag],
    [Solar, Solar, Legs, Pip, Pop],
  ),
  trip(
    "Galaxy portal",
    57,
    27,
    [Crystal, Cell, Sweep, Alien, Satellite, Heart, Flag],
    [Crystal, Cell, Sweep, Alien, Satellite],
  ),
];
export const sandbox = trips.length;
export type Piece = { kind: Part; col: number; row: number };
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
  const mission = trips[level],
    missing = mission?.bring.slice() ?? [];
  let lift = 0,
    weight = 0;
  const count = (k: Part) => ship.filter((p) => p.kind === k).length;
  for (const { kind } of ship) {
    const p = parts[kind]!;
    lift += p.lift;
    weight += p.weight;
    const i = missing.indexOf(kind);
    if (i >= 0) missing.splice(i, 1);
  }
  if (!count(Envelope)) lift -= count(Heat) * 2;
  if (count(Engine) || count(Booster)) lift += count(Fuel) * 4;
  const power = Math.max(0, lift - weight);
  const target = mission?.target ?? 20;
  const arrived = !!mission && !missing.length && power >= target;
  const hint =
    missing[0] ??
    (level === 1
      ? Heat
      : level === 9
        ? Engine
        : level === 10 && count(Engine) > 1
          ? Fuel
          : mission?.tray[0]);
  return { power, weight, target, missing, arrived, hint };
}
