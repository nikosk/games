import { simulate } from "./flight";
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
  Brick,
  Beam,
  Tail,
  Turbine,
  Duck,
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
  Brick,
  Beam,
  Tail,
  Turbine,
  Duck,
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
  part(68),
  part(69),
  part(70),
  part(71, 4),
  part(79, 0, 1),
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
  trip("Balloon chair", 48, 6, [Balloon, Bear, Pip, Brick, Duck], []),
  trip(
    "Hot-air balloon",
    8,
    7,
    [Envelope, Heat, Pip, Bear, Beam, Heart],
    [Pip],
  ),
  trip(
    "Bunny rescue",
    49,
    8,
    [Rotor, Skids, Hook, Pop, Beam, Tail, Turbine],
    [Hook],
  ),
  trip(
    "Across the sea",
    51,
    9,
    [Prop, Wing, Wheels, Pip, Brick, Tail, Turbine],
    [],
  ),
  trip(
    "Toy delivery",
    52,
    8,
    [Prop, Wing, Cargo, Gift, Bear, Wheels, Tail],
    [Gift, Bear],
  ),
  trip(
    "Elephant airlift",
    59,
    10,
    [Blimp, Fan, Elephant, Hook, Heat, Beam, Pop],
    [Elephant],
  ),
  trip(
    "Rainbow race",
    9,
    14,
    [Jet, Sweep, Pop, Wheels, Fuel, Brick, Tail],
    [Pop],
  ),
  trip(
    "Moon rocket",
    10,
    17,
    [Engine, Fuel, Booster, Fin, Pip, Flag, Pop],
    [Pip, Flag],
  ),
  trip(
    "Alien rescue",
    54,
    16,
    [Ring, Cell, Hook, Pop, Beam, Alien],
    [Hook, Pop],
  ),
  trip(
    "Satellite launch",
    55,
    20,
    [Booster, Fuel, Engine, Satellite, Fin, Pip, Cargo],
    [Satellite],
  ),
  trip(
    "Saturn explorer",
    12,
    22,
    [Engine, Solar, Legs, Fuel, Pip, Pop, Flag],
    [Legs, Pip, Pop],
  ),
  trip(
    "Galaxy portal",
    57,
    27,
    [Crystal, Cell, Sweep, Alien, Satellite, Heart, Flag],
    [Alien, Satellite],
  ),
];
export const sandbox = trips.length;
export type Piece = { kind: Part; col: number; row: number };
export type Cell = Pick<Piece, "col" | "row">;
export const origin = { col: 0, row: 0 };
const distance = (a: Cell, b: Cell) =>
  Math.abs(a.col - b.col) + Math.abs(a.row - b.row);
export function sockets(ship: Piece[]) {
  const occupied = [origin, ...ship];
  const cells: Cell[] = [];
  for (let row = -2; row <= 2; row++)
    for (let col = -3; col <= 3; col++) {
      const cell = { row, col };
      if (Math.min(...occupied.map((p) => distance(p, cell))) === 1)
        cells.push(cell);
    }
  return cells;
}
const overhead = [Balloon, Envelope, Blimp, Rotor, Heat];
const underneath = [
  Skids,
  Wheels,
  Hook,
  Legs,
  Engine,
  Fuel,
  Booster,
  Ring,
  Jet,
  Crystal,
];
function placementBias(ship: Piece[]) {
  return ship.reduce(
    (sum, p) => sum + p.col * (1 + parts[p.kind]!.weight * 0.25),
    0,
  );
}
// Taps favour useful positions. A drag can put any brick on any open stud.
export function snap(ship: Piece[], kind: Part, col?: number, row?: number) {
  const lean = placementBias(ship);
  const side = lean > 0 ? -1 : 1;
  let target: Cell;
  if (col !== undefined) target = { col, row: row ?? 0 };
  else if (Math.abs(lean) > 4) target = { col: 2 * side, row: 0 };
  else if (
    overhead.includes(kind) &&
    ship.some((p) => p.row === -1 && p.col === 0)
  )
    target = { col: side, row: -1 };
  else if (overhead.includes(kind)) target = { col: 0, row: -1 };
  else if ([Booster, Fin, Wing, Sweep, Solar].includes(kind))
    target = { col: lean === 0 ? -1 : side, row: 0 };
  else if (underneath.includes(kind)) target = { col: 0, row: 1 };
  else target = { col: kind === Tail ? -1 : side, row: 0 };
  const score = (c: Cell) =>
    (col === undefined && underneath.includes(kind) && c.row < 0 ? 48 : 0) +
    distance(target, c) * 10 +
    (col === undefined ? Math.abs(lean + c.col) * 1.3 : 0) +
    distance(origin, c);
  return sockets(ship).sort((a, b) => score(a) - score(b))[0];
}
export function add(ship: Piece[], kind: Part, col?: number, row?: number) {
  if (ship.length >= 20) return;
  const cell = snap(ship, kind, col, row);
  if (!cell) return;
  // Slide a tapped balloon up to make room for the first burner.
  const lift = ship.find(
    (p) => [Blimp, Envelope].includes(p.kind) && p.row === -1 && p.col === 0,
  );
  if (
    kind === Heat &&
    col === undefined &&
    lift &&
    !ship.some((p) => p.row === -2 && p.col === 0)
  ) {
    lift.row = -2;
    ship.push({ kind, row: -1, col: 0 });
  } else ship.push({ kind, ...cell });
}
export function remove(ship: Piece[], piece: Piece) {
  const i = ship.indexOf(piece);
  if (i >= 0) ship.splice(i, 1);
}
export function tripStats(ship: Piece[], level: number) {
  const mission = trips[level],
    missing = mission?.bring.slice() ?? [];
  const count = (k: Part) => ship.filter((p) => p.kind === k).length;
  let lift = 0,
    weight = 0;
  for (const { kind } of ship) {
    const p = parts[kind]!;
    lift += p.lift;
    weight += p.weight;
    const i = missing.indexOf(kind);
    if (i >= 0) missing.splice(i, 1);
  }
  const gas = count(Envelope) + count(Blimp);
  const burners = count(Heat);
  const fuel = count(Fuel);
  const motors = count(Engine) + count(Booster) + count(Jet);
  const cold = gas > 0 && burners < Math.ceil((gas * 2 + weight) / 3);
  const dry = motors > 0 && fuel < Math.ceil((motors + weight / 3) / 3);
  if (!gas) lift -= burners * 2;
  if (motors) lift += fuel * 4;
  const power = Math.max(0, lift - weight);
  const target = mission?.target ?? 20;
  const motion = simulate(
    ship.map(({ col, row, kind }) => {
      const p = parts[kind]!;
      const directed = [
        Engine,
        Booster,
        Jet,
        Crystal,
        Rotor,
        Prop,
        Fan,
        Turbine,
        Ring,
      ].includes(kind);
      const buoyant = [Balloon, Envelope, Blimp].includes(kind);
      const motor = [Engine, Booster, Jet].includes(kind);
      return {
        col,
        row,
        directed,
        mass: (buoyant ? 0.1 : 0.34) + p.weight * 0.42,
        lift:
          kind === Heat
            ? 0
            : p.lift +
              (motor ? (fuel * 4) / motors : 0) +
              ([Envelope, Blimp].includes(kind) ? (burners * 2) / gas : 0),
      };
    }),
  );
  const lean = -motion.peak;
  const crooked = Math.abs(lean) > 1.09;
  const grounded = motion.last.y >= 0;
  const prop = count(Prop) + count(Turbine);
  // Only passengers and deliveries use a packing list. Propulsion is interchangeable.
  function next() {
    if (cold) return Heat;
    if (dry) return Fuel;
    if (!mission) return undefined;
    switch (level) {
      case 0:
        if (power < target) return Balloon;
        break;
      case 1:
        if (!gas) return Envelope;
        break;
      case 2:
        if (!count(Rotor)) return Rotor;
        break;
      case 3:
      case 4:
        if (!prop) return Prop;
        if (!count(Wing)) return Wing;
        break;
      case 5:
        if (!gas) return Blimp;
        if (!count(Fan)) return Fan;
        break;
      case 6:
        if (!motors) return Jet;
        if (!count(Sweep)) return Sweep;
        break;
      case 7:
      case 9:
      case 10:
        if (!motors) return Engine;
        break;
      case 8:
        if (!count(Ring)) return Ring;
        if (!count(Cell)) return Cell;
        break;
      case 11:
        if (!count(Crystal)) return Crystal;
        break;
    }
    if (missing.length) return missing[0];
    if (grounded || power < target) {
      if (level === 7) return count(Booster) < 2 ? Booster : Fuel;
      if (level === 10) return count(Solar) < 2 ? Solar : Engine;
      if (level === 1 || level === 5) return Heat;
      return mission.tray[0];
    }
  }
  const hint = next();
  const mishap = cold
    ? "cold"
    : dry
      ? "dry"
      : crooked
        ? "spin"
        : !power
          ? "spring"
          : hint !== undefined && power >= target
            ? "loop"
            : grounded || (power < target && mission)
              ? "heavy"
              : undefined;
  return {
    power,
    weight,
    target,
    missing,
    motion,
    lean,
    mishap,
    arrived: !!mission && !mishap,
    hint: mishap === "spin" ? undefined : hint,
  };
}
