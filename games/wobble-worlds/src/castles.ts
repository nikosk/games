import Matter, { type Body } from "matter-js";
const { Bodies, Composite, Engine } = Matter;

export const floor = 580;
export const forts: { ammo: number[]; towers: [number, number[][]][] }[] = [
  { ammo: [2, 1, 1], towers: [[900, [[2, 3]]]] },
  {
    ammo: [1, 2, 2],
    towers: [
      [
        962,
        [
          [3, 4],
          [4, 3],
        ],
      ],
    ],
  },
  {
    ammo: [2, 3, 1],
    towers: [
      [725, [[2, 3]]],
      [
        1010,
        [
          [4, 4],
          [3, 5],
        ],
      ],
    ],
  },
  {
    ammo: [3, 2, 2, 1],
    towers: [
      [
        704,
        [
          [5, 4],
          [3, 4],
        ],
      ],
      [
        1060,
        [
          [6, 5],
          [4, 5],
        ],
      ],
    ],
  },
  {
    ammo: [2, 3, 1, 3, 2],
    towers: [
      [688, [[4, 5]]],
      [
        1010,
        [
          [6, 5],
          [5, 4],
          [6, 5],
        ],
      ],
    ],
  },
];
export type Block = {
  body: Body;
  hp: number;
  roof: boolean;
  start: number;
  fallen: boolean;
};
export function buildFort(level: number) {
  const engine = Engine.create({
    positionIterations: 10,
    velocityIterations: 8,
  });
  const blocks: Block[] = [];
  Composite.add(
    engine.world,
    Bodies.rectangle(600, floor + 50, 2400, 100, { isStatic: true }),
  );
  function add(
    x: number,
    y: number,
    w: number,
    h: number,
    hp: number,
    roof = false,
  ) {
    const body = Bodies.rectangle(x, y, w, h, {
      friction: 0.65,
      frictionAir: 0.012,
    });
    Composite.add(engine.world, body);
    blocks.push({ body, hp, roof, start: y, fallen: false });
  }
  for (const [x, rows] of forts[level]!.towers) {
    let bottom = floor;
    rows.forEach((row, i) => {
      row.forEach((hp, j) => add(x + (j - 0.5) * 140, bottom - 35, 70, 70, hp));
      add(x, bottom - 98, 224, 56, 0, i === rows.length - 1);
      bottom -= 126;
    });
  }
  return { engine, blocks };
}
export function toppled({ body, start }: Block) {
  return body.position.y > start + 32 || Math.abs(body.angle) > 0.3;
}
