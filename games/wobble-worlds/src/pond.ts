export type Point = { x: number; y: number };
export type Frog = Point & { vx: number; vy: number; n: number };
type Layout = {
  frogs: [number, number, number][];
  rocks: [number, number][];
};
export const ponds: Layout[] = [
  {
    frogs: [
      [300, 380, 4],
      [620, 380, 6],
      [805, 380, 3],
      [1030, 380, 7],
    ],
    rocks: [],
  },
  {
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
  // Three lanes, then cross the pond to find partners.
  {
    frogs: [
      [205, 200, 2],
      [500, 200, 2],
      [925, 200, 6],
      [270, 390, 3],
      [660, 390, 4],
      [1000, 390, 3],
      [185, 580, 1],
      [545, 580, 4],
      [870, 580, 5],
    ],
    rocks: [
      [384, 300],
      [790, 485],
    ],
  },
  {
    frogs: [
      [185, 190, 9],
      [455, 200, 7],
      [755, 190, 6],
      [1020, 220, 8],
      [300, 390, 5],
      [920, 390, 5],
      [175, 575, 4],
      [465, 570, 2],
      [765, 580, 1],
      [1020, 560, 3],
    ],
    rocks: [[600, 380]],
  },
  {
    frogs: [
      [150, 345, 1],
      [330, 225, 2],
      [530, 170, 7],
      [720, 190, 4],
      [1010, 235, 2],
      [970, 430, 4],
      [815, 590, 5],
      [615, 510, 3],
      [420, 580, 2],
      [190, 560, 6],
      [435, 380, 4],
    ],
    rocks: [
      [680, 350],
      [285, 450],
    ],
  },
  {
    frogs: [
      [160, 205, 2],
      [355, 210, 4],
      [635, 195, 3],
      [990, 210, 4],
      [210, 380, 5],
      [450, 380, 2],
      [790, 370, 3],
      [1030, 390, 1],
      [160, 565, 4],
      [400, 570, 3],
      [630, 590, 5],
      [920, 575, 4],
    ],
    rocks: [
      [535, 265],
      [570, 480],
      [840, 185],
    ],
  },
  {
    frogs: [
      [175, 205, 8],
      [440, 175, 3],
      [740, 175, 2],
      [1025, 205, 5],
      [355, 385, 6],
      [595, 380, 1],
      [835, 385, 9],
      [170, 565, 4],
      [440, 585, 5],
      [735, 580, 2],
      [1025, 565, 3],
      [600, 185, 2],
    ],
    rocks: [
      [185, 380],
      [1010, 385],
      [600, 570],
    ],
  },
  // Tighter gaps and more groups that need several merges.
  {
    frogs: [
      [165, 180, 4],
      [420, 175, 2],
      [670, 190, 6],
      [880, 175, 3],
      [1040, 295, 4],
      [840, 385, 1],
      [595, 365, 8],
      [325, 385, 3],
      [160, 485, 5],
      [335, 590, 5],
      [560, 575, 2],
      [805, 575, 4],
      [1030, 535, 3],
    ],
    rocks: [
      [210, 310],
      [485, 290],
      [720, 490],
      [930, 470],
    ],
  },
  {
    frogs: [
      [185, 210, 3],
      [380, 190, 2],
      [580, 180, 4],
      [835, 195, 1],
      [1020, 180, 6],
      [280, 385, 7],
      [510, 385, 5],
      [710, 390, 2],
      [940, 385, 1],
      [165, 570, 5],
      [355, 590, 3],
      [620, 575, 4],
      [825, 570, 3],
      [1025, 585, 4],
    ],
    rocks: [
      [155, 385],
      [445, 270],
      [770, 290],
      [465, 510],
      [920, 495],
    ],
  },
  {
    frogs: [
      [160, 200, 2],
      [345, 180, 4],
      [550, 200, 1],
      [765, 175, 3],
      [1025, 210, 4],
      [150, 390, 3],
      [400, 355, 5],
      [615, 395, 4],
      [825, 360, 3],
      [1040, 390, 2],
      [170, 580, 3],
      [385, 585, 1],
      [570, 565, 6],
      [800, 570, 5],
      [1010, 570, 4],
    ],
    rocks: [
      [260, 290],
      [925, 280],
      [700, 500],
    ],
  },
  {
    frogs: [
      [160, 175, 5],
      [330, 180, 5],
      [530, 190, 2],
      [720, 175, 4],
      [900, 190, 3],
      [1050, 275, 8],
      [200, 380, 3],
      [430, 385, 6],
      [610, 365, 9],
      [820, 385, 1],
      [1035, 490, 2],
      [870, 590, 1],
      [660, 565, 3],
      [475, 590, 2],
      [275, 565, 4],
      [145, 560, 2],
    ],
    rocks: [
      [340, 300],
      [760, 285],
      [750, 475],
    ],
  },
  {
    frogs: [
      [150, 175, 4],
      [340, 180, 3],
      [520, 175, 5],
      [700, 180, 2],
      [880, 175, 1],
      [1050, 185, 5],
      [155, 380, 2],
      [345, 390, 6],
      [510, 380, 3],
      [700, 390, 4],
      [875, 380, 2],
      [1050, 390, 3],
      [155, 590, 1],
      [335, 575, 3],
      [515, 580, 2],
      [700, 580, 4],
      [875, 580, 6],
      [1050, 580, 4],
    ],
    rocks: [
      [245, 280],
      [965, 280],
      [425, 485],
      [790, 485],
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
  // Keep the remaining frogs partitionable into tens after every merge.
  function matches(a: Frog, b: Frog) {
    const sum = a.n + b.n;
    if (sum >= 10) return sum === 10;
    return canClear([
      sum,
      ...frogs.filter((f) => f !== a && f !== b).map((f) => f.n),
    ]);
  }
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
    for (let i = 0; i < frogs.length; i++) {
      const a = frogs[i]!;
      for (let j = i + 1; j < frogs.length; j++) {
        const b = frogs[j]!;
        const d = distance(a, b);
        if (d > radius(a.n) + radius(b.n)) continue;
        if (!matches(a, b)) {
          // Deflect the incoming frog and give its neighbour a little nudge.
          const nx = (b.x - a.x) / d,
            ny = (b.y - a.y) / d;
          const incoming = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
          if (incoming > 0) {
            const impulse = incoming * 0.8;
            a.vx -= impulse * nx;
            a.vy -= impulse * ny;
            b.vx += impulse * nx;
            b.vy += impulse * ny;
            bounce = true;
          }
          const overlap = (radius(a.n) + radius(b.n) - d) / 2;
          a.x -= overlap * nx;
          a.y -= overlap * ny;
          b.x += overlap * nx;
          b.y += overlap * ny;
          continue;
        }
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
          waves.push({ x, y, r: 0, hit: new Set() });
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
    matches,
    get moving() {
      return waves.length > 0 || frogs.some((f) => speed(f) > 0);
    },
  };
}
// Start with the largest frog and skip duplicate partners.
export function canClear(values: number[]): boolean {
  if (!values.length) return true;
  const [first, ...rest] = [...values].sort((a, b) => b - a);
  return rest.some((n, i) => {
    const sum = first! + n;
    if (sum > 10 || n === rest[i - 1]) return false;
    const next = rest.filter((_, j) => i !== j);
    if (sum < 10) next.push(sum);
    return canClear(next);
  });
}
