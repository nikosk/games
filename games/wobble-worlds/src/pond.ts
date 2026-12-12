export type Point = { x: number; y: number };
export type Frog = Point & { vx: number; vy: number; n: number };
type Layout = {
  flicks: number;
  frogs: [number, number, number][];
  rocks: [number, number][];
};
export const ponds: Layout[] = [
  {
    flicks: 2,
    frogs: [
      [300, 380, 4],
      [620, 380, 6],
      [805, 380, 3],
      [1030, 380, 7],
    ],
    rocks: [],
  },
  {
    flicks: 2,
    frogs: [
      [230, 430, 2],
      [520, 365, 3],
      [855, 290, 5],
    ],
    rocks: [
      [775, 535],
      [370, 205],
    ],
  },
  {
    flicks: 2,
    frogs: [
      [220, 385, 3],
      [585, 385, 7],
      [750, 300, 4],
      [985, 180, 6],
      [750, 470, 2],
      [985, 590, 8],
    ],
    rocks: [
      [440, 210],
      [440, 555],
    ],
  },
  {
    flicks: 3,
    frogs: [
      [185, 230, 8],
      [680, 230, 2],
      [280, 560, 5],
      [650, 560, 1],
      [965, 560, 4],
    ],
    rocks: [
      [425, 300],
      [790, 360],
    ],
  },
  {
    flicks: 3,
    frogs: [
      [200, 360, 2],
      [420, 360, 3],
      [615, 360, 5],
      [775, 270, 6],
      [960, 166, 4],
      [780, 460, 3],
      [985, 585, 7],
      [230, 590, 9],
      [470, 590, 1],
    ],
    rocks: [
      [482, 177],
      [940, 371],
    ],
  },
];
export const dt = 1 / 120;
export const radius = (n: number) => 39 + n * 2.35;
export const speed = (f: Frog) => Math.hypot(f.vx, f.vy);
export const distance = (a: Point, b: Point) =>
  Math.hypot(a.x - b.x, a.y - b.y);
export function launch(f: Frog, pull: Point) {
  const power =
    Math.min(9, 1480 / Math.max(1, Math.hypot(pull.x, pull.y))) /
    (1 + 0.04 * f.n);
  f.vx = pull.x * power;
  f.vy = pull.y * power;
}
export type Splash = Point & { a: number; b: number; age: number };
export function pond(level: number) {
  const layout = ponds[level]!;
  const frogs = layout.frogs.map(([x, y, n]) => ({ x, y, n, vx: 0, vy: 0 }));
  const rocks = layout.rocks.map(([x, y]) => ({ x, y }));
  const events: Splash[] = [];
  const waves: (Point & { r: number; hit: Set<Frog> })[] = [];
  let sunk = false;
  function move(f: Frog) {
    const r = radius(f.n);
    f.x += f.vx * dt;
    f.y += f.vy * dt;
    const slow = Math.max(0, 1 - (750 * dt) / Math.max(1, speed(f)));
    f.vx *= slow;
    f.vy *= slow;
    let bounce = false;
    for (const axis of ["x", "y"] as const) {
      const v = axis === "x" ? "vx" : "vy";
      const lo = (axis === "x" ? 50 : 104) + r,
        hi = (axis === "x" ? 1150 : 670) - r;
      if (f[axis] < lo || f[axis] > hi) {
        f[axis] = Math.min(hi, Math.max(lo, f[axis]));
        f[v] *= -0.85;
        bounce = true;
      }
    }
    for (const rock of rocks) {
      const d = distance(f, rock);
      if (d >= r + 53) continue;
      const nx = (f.x - rock.x) / d,
        ny = (f.y - rock.y) / d;
      f.x = rock.x + nx * (r + 53);
      f.y = rock.y + ny * (r + 53);
      const dot = f.vx * nx + f.vy * ny;
      if (dot < 0) {
        f.vx -= 1.85 * dot * nx;
        f.vy -= 1.85 * dot * ny;
        bounce = true;
      }
    }
    return bounce;
  }
  // Trace with the same friction and rebounds used by the actual flick.
  function trace(f: Frog, pull: Point) {
    const copy = { ...f },
      dots: Point[] = [];
    launch(copy, pull);
    for (let i = 0; i < 240 && speed(copy); i++) {
      move(copy);
      const target = frogs.find(
        (o) => o !== f && distance(o, copy) <= radius(o.n) + radius(f.n),
      );
      if (target) return { dots, target };
      if (distance(copy, dots.at(-1) ?? f) > 26) dots.push({ ...copy });
    }
    return { dots, target: undefined };
  }
  function step() {
    for (const wave of waves) {
      wave.r += 620 * dt;
      for (const f of frogs) {
        const d = distance(f, wave);
        if (d > wave.r || wave.hit.has(f) || !d) continue;
        wave.hit.add(f);
        const push = (1160 - 2.25 * d) / (1 + 0.045 * f.n);
        f.vx += (push * (f.x - wave.x)) / d;
        f.vy += (push * (f.y - wave.y)) / d;
      }
    }
    while (waves.length && waves[0]!.r >= 300) waves.shift();
    let bounce = false;
    for (const f of frogs) if (speed(f) && move(f)) bounce = true;
    for (const a of frogs) {
      for (const b of frogs) {
        if (a === b || distance(a, b) > radius(a.n) + radius(b.n)) continue;
        const [fast, slow] = speed(a) > speed(b) ? [a, b] : [b, a];
        const total = fast.n + slow.n;
        const { x, y } = slow;
        events.push({ x, y, a: fast.n, b: slow.n, age: 0 });
        frogs.splice(frogs.indexOf(fast), 1);
        if (total < 10) {
          slow.n = total;
          slow.vx = (fast.vx + slow.vx) * 0.79;
          slow.vy = (fast.vy + slow.vy) * 0.79;
          move(slow);
        } else {
          frogs.splice(frogs.indexOf(slow), 1);
          if (total === 10) waves.push({ x, y, r: 0, hit: new Set() });
          else sunk = true;
        }
        return bounce;
      }
    }
    return bounce;
  }
  return {
    frogs,
    rocks,
    events,
    waves,
    step,
    trace,
    get sunk() {
      return sunk;
    },
    get moving() {
      return waves.length > 0 || frogs.some((f) => speed(f) > 0);
    },
  };
}
// Any future ten must be made from whole frogs. Detect stranded groups early.
export function canClear(values: number[]): boolean {
  if (!values.length) return true;
  const [first, ...rest] = values;
  return rest.some((n, i) => {
    const sum = first! + n;
    if (sum > 10) return false;
    const next = rest.filter((_, j) => i !== j);
    if (sum < 10) next.unshift(sum);
    return canClear(next);
  });
}
