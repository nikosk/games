export type Point = { x: number; y: number };
type Yard = {
  size: number;
  player: [number, number, number];
  rivals: [number, number, number][];
  rocks: [number, number, number][];
};
export const yards: Yard[] = [
  {
    size: 1,
    player: [230, 410, 3],
    rivals: [
      [535, 275, 1],
      [875, 500, 2],
    ],
    rocks: [],
  },
  {
    size: 1,
    player: [260, 390, 3],
    rivals: [
      [485, 255, 2],
      [780, 550, 4],
      [945, 260, 7],
    ],
    rocks: [[650, 390, 68]],
  },
  {
    size: 1,
    player: [550, 390, 2],
    rivals: [
      [220, 210, 1],
      [250, 565, 2],
      [910, 225, 4],
      [935, 565, 7],
    ],
    rocks: [
      [415, 384, 68],
      [747, 380, 72],
    ],
  },
  {
    size: 1.04,
    player: [185, 385, 3],
    rivals: [
      [315, 180, 2],
      [710, 390, 4],
      [565, 570, 1],
      [900, 225, 6],
      [1020, 490, 9],
    ],
    rocks: [
      [470, 270, 63],
      [470, 490, 63],
      [825, 485, 65],
    ],
  },
  {
    size: 1.08,
    player: [600, 390, 3],
    rivals: [
      [180, 270, 8],
      [420, 195, 2],
      [950, 185, 5],
      [1010, 560, 10],
      [415, 585, 3],
      [740, 600, 1],
    ],
    rocks: [
      [350, 390, 85],
      [840, 390, 70],
      [605, 210, 60],
    ],
  },
  {
    size: 1.12,
    player: [225, 570, 2],
    rivals: [
      [160, 205, 5],
      [405, 300, 1],
      [580, 555, 2],
      [730, 195, 4],
      [850, 565, 7],
      [1050, 275, 12],
    ],
    rocks: [
      [265, 400, 72],
      [555, 225, 65],
      [555, 435, 67],
      [900, 385, 80],
    ],
  },
  {
    size: 1.16,
    player: [590, 215, 3],
    rivals: [
      [195, 205, 2],
      [190, 540, 6],
      [455, 590, 4],
      [605, 435, 9],
      [785, 555, 1],
      [990, 510, 13],
      [1010, 170, 7],
    ],
    rocks: [
      [357, 300, 68],
      [390, 462, 64],
      [825, 282, 70],
      [833, 437, 60],
      [605, 568, 57],
    ],
  },
  {
    size: 1.22,
    player: [590, 405, 3],
    rivals: [
      [160, 205, 7],
      [385, 205, 2],
      [755, 175, 9],
      [1010, 235, 5],
      [170, 545, 12],
      [465, 575, 1],
      [755, 600, 4],
      [1050, 525, 15],
    ],
    rocks: [
      [317, 362, 76],
      [545, 226, 64],
      [810, 328, 65],
      [820, 475, 65],
      [310, 525, 50],
    ],
  },
];
export type Monster = Point & {
  n: number;
  id: number;
  pose: number;
  chew: number;
  pace: number;
  stun: number;
};
export const distance = (a: Point, b: Point) =>
  Math.hypot(a.x - b.x, a.y - b.y);
export const radius = (n: number) => 22 + Math.sqrt(Math.min(36, n)) * 8;
type Effect = Point & {
  kind: "eat" | "catch" | "spit" | "fruit" | "win";
  sum: string;
};
export function chase(level: number, effect: (e: Effect) => void = () => {}) {
  const yard = yards[level]!,
    s = yard.size,
    width = 1200 * s,
    height = 750 * s;
  const monsters = [yard.player, ...yard.rivals].map(
    ([x, y, n], id): Monster => ({
      x: x * s,
      y: y * s,
      n,
      id,
      pose: 0,
      chew: 0,
      pace: 0,
      stun: 0,
    }),
  );
  const hero = monsters[0]!;
  const rocks = yard.rocks.map(([x, y, r]) => ({ x: x * s, y: y * s, r }));
  const berries: Point[] = [];
  let time = 0,
    safe = 0,
    flight = 0,
    chewer: Monster | undefined,
    chewing = 0;
  let direction = { x: 0, y: 0 };
  function constrain(m: Monster) {
    const r = radius(m.n);
    m.x = Math.max(50 + r, Math.min(width - 50 - r, m.x));
    m.y = Math.max(106 + r, Math.min(height - 60 - r, m.y));
    for (const rock of rocks) {
      const d = distance(m, rock);
      if (d < rock.r + r) {
        const angle = Math.atan2(m.y - rock.y, m.x - rock.x);
        m.x = rock.x + Math.cos(angle) * (rock.r + r);
        m.y = rock.y + Math.sin(angle) * (rock.r + r);
      }
    }
  }
  function clearLine(a: Point, b: Point) {
    const dx = b.x - a.x,
      dy = b.y - a.y;
    return rocks.every((r) => {
      const t = Math.max(
        0,
        Math.min(
          1,
          ((r.x - a.x) * dx + (r.y - a.y) * dy) / (dx * dx + dy * dy || 1),
        ),
      );
      return Math.hypot(a.x + t * dx - r.x, a.y + t * dy - r.y) > r.r;
    });
  }
  function walk(m: Monster, angle: number, amount: number) {
    const x = m.x,
      y = m.y;
    m.x += Math.cos(angle) * amount;
    m.y += Math.sin(angle) * amount;
    constrain(m);
    m.pace += distance({ x, y }, m) / 16;
  }
  function announce(m: Monster, kind: Effect["kind"], sum = "") {
    effect({ x: m.x, y: m.y, kind, sum });
  }
  function eat(m: Monster, other: Monster) {
    const a = m.n;
    m.n += other.n;
    m.chew = 0.38;
    monsters.splice(monsters.indexOf(other), 1);
    constrain(m);
    announce(m, "eat", a + " + " + other.n + " = " + m.n);
    if (monsters.length === 1) {
      hero.pose = 0;
      hero.chew = 0;
      berries.length = 0;
      announce(hero, "win");
    }
  }
  // Keep a meal within reach even if another monster got to the little ones first.
  function snacks() {
    if (monsters.length === 1 || monsters.some((m) => m.n < hero.n)) return;
    for (let i = 0; i < 24 && berries.length < 3; i++) {
      const p = {
        x: (140 + ((i * 397) % 930)) * s,
        y: (190 + ((i * 163) % 420)) * s,
      };
      if (
        rocks.every((r) => distance(p, r) > r.r + 68) &&
        monsters.every((m) => distance(p, m) > radius(m.n) + 50) &&
        berries.every((b) => distance(b, p) > 120)
      )
        berries.push(p);
    }
  }
  function step(dt: number, goal?: Point) {
    if (monsters.length === 1) return;
    time += dt;
    safe -= dt;
    for (const m of monsters) {
      m.chew -= dt;
      m.stun -= dt;
      m.pose = m.chew > 0 ? 2 : 0;
    }
    if (chewer) {
      chewing -= dt;
      chewer.pose = chewing > 0.2 ? 2 : 3;
      if (chewing <= 0) {
        chewer.stun = 1.6;
        hero.x = chewer.x;
        hero.y = chewer.y;
        flight = 0.48;
        safe = 2.6;
        announce(hero, "spit");
        chewer = undefined;
      }
      return;
    }
    if (flight > 0) {
      flight = Math.max(0, flight - dt);
      hero.pose = 1;
      hero.x += direction.x * dt * 660;
      hero.y += direction.y * dt * 660;
      constrain(hero);
    } else if (goal) {
      walk(
        hero,
        Math.atan2(goal.y - hero.y, goal.x - hero.x),
        Math.min(340 * dt, distance(hero, goal)),
      );
    }
    for (const m of monsters) {
      if (m === hero) continue;
      if (m.stun > 0) {
        m.pose = 3;
        continue;
      }
      const d = distance(hero, m),
        a = Math.atan2(hero.y - m.y, hero.x - m.x);
      const sees = d < 390 + level * 21 && clearLine(m, hero);
      const scared = m.n < hero.n && sees && d < 270;
      const hunting = m.n > hero.n && sees && safe <= 0;
      let angle = m.id * 2.7 + time * (0.8 + 0.12 * m.id);
      let speed = 35 + level * 3;
      // When the hero is out of sight, rivals can poach nearby snacks.
      const prey =
        level >= 2 &&
        time > 2 &&
        monsters.find(
          (o) =>
            o !== hero &&
            o.n < m.n &&
            o.n + m.n <= hero.n + 4 &&
            distance(m, o) < 240 &&
            clearLine(m, o),
        );
      if (scared) {
        m.pose = 1;
        angle = a + Math.PI + Math.sin(time * 5 + m.id) * 0.44;
        speed = 72 + level * 12;
      } else if (hunting) {
        angle = a;
        speed = 87 + level * 13;
        if (d < radius(m.n) + radius(hero.n) + 50) m.pose = 2;
      } else if (prey) {
        angle = Math.atan2(prey.y - m.y, prey.x - m.x);
        speed = 78;
      }
      walk(m, angle, speed * dt);
    }
    if (flight > 0) return;
    for (const b of berries) {
      if (distance(hero, b) > radius(hero.n) + 23) continue;
      berries.splice(berries.indexOf(b), 1);
      hero.n++;
      hero.chew = 0.32;
      announce(hero, "fruit", hero.n - 1 + " + 1 = " + hero.n);
      break;
    }
    for (let i = 0; i < monsters.length; i++) {
      const a = monsters[i]!;
      for (let j = i + 1; j < monsters.length; j++) {
        const b = monsters[j]!,
          d = distance(a, b),
          contact = radius(a.n) + radius(b.n);
        if (d > contact || !clearLine(a, b)) continue;
        const [big, small] = a.n > b.n ? [a, b] : [b, a];
        if (a.n !== b.n && small === hero && safe <= 0 && big.stun <= 0) {
          chewer = big;
          chewing = 0.68;
          const angle = Math.atan2(hero.y - big.y, hero.x - big.x);
          direction = { x: Math.cos(angle), y: Math.sin(angle) };
          if (
            big.x + direction.x * 305 < 90 ||
            big.x + direction.x * 305 > width - 90
          )
            direction.x *= -1;
          if (
            big.y + direction.y * 305 < 155 ||
            big.y + direction.y * 305 > height - 95
          )
            direction.y *= -1;
          announce(big, "catch");
          return;
        }
        if (
          a.n !== b.n &&
          (big === hero ||
            (small !== hero &&
              level >= 2 &&
              time > 2 &&
              big.chew <= 0 &&
              big.n + small.n <= hero.n + 4))
        ) {
          eat(big, small);
          snacks();
          return;
        }
        const angle = Math.atan2(b.y - a.y, b.x - a.x);
        const gap = (contact - d) * 0.5;
        a.x -= Math.cos(angle) * gap;
        a.y -= Math.sin(angle) * gap;
        b.x += Math.cos(angle) * gap;
        b.y += Math.sin(angle) * gap;
        constrain(a);
        constrain(b);
      }
    }
    snacks();
  }
  return {
    hero,
    monsters,
    rocks,
    berries,
    width,
    height,
    step,
    get safe() {
      return safe > 0;
    },
    get chewing() {
      return chewer;
    },
    get flight() {
      return flight;
    },
  };
}
