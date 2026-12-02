import Matter from 'matter-js';

export const width = 1000;
export const height = 590;
export const water = 522;
const spacing = 10;
const bottom = 590;

export const ponds = [
  {
    name: 'Bramble Bank',
    sky: ['#9bd8cb', '#fff1be'], hills: ['#b2cfa0', '#7dac91'], soil: ['#bc8d66', '#8d6058'],
    profile: [[0, 488], [74, 433], [188, 405], [285, 434], [375, 420], [476, 350], [535, 340],
      [625, 375], [711, 425], [816, 396], [910, 432], [1000, 488]],
    starts: [130, 275, 726, 864],
  },
  {
    name: 'Twin Islands',
    sky: ['#8ccee1', '#e4f6c0'], hills: ['#aad3ab', '#6fa8a7'], soil: ['#ca9968', '#9c6458'],
    profile: [[0, 565], [71, 469], [144, 411], [265, 374], [350, 412], [430, 555],
      [548, 565], [620, 468], [688, 408], [817, 371], [927, 432], [1000, 565]],
    starts: [128, 274, 684, 850],
  },
  {
    name: 'Sunset Hollow',
    sky: ['#baafdb', '#ffd6aa'], hills: ['#c5a6b0', '#a88ea0'], soil: ['#cc9470', '#936467'],
    profile: [[0, 558], [68, 471], [159, 417], [279, 402], [364, 467], [426, 420],
      [506, 281], [568, 280], [642, 377], [714, 437], [819, 424], [906, 395], [1000, 484]],
    starts: [137, 290, 713, 860],
  },
] as const;

export type Pond = typeof ponds[number];
export const mudMask = 1;
export const critterMask = 2;
export const seedMask = 4;
const { Bodies, Composite, Vertices } = Matter;

export class Terrain {
  readonly body = Composite.create({ label: 'mud' });
  readonly heights: number[];

  constructor(pond: Pond) {
    this.heights = Array.from({ length: width / spacing + 1 }, (_, index) => {
      const x = index * spacing;
      const end = pond.profile.findIndex(([edge]) => edge >= x);
      const left = pond.profile[Math.max(0, end - 1)]!;
      const right = pond.profile[end]!;
      if (left === right) return left[1];
      const position = (x - left[0]) / (right[0] - left[0]);
      const ease = (1 - Math.cos(position * Math.PI)) / 2;
      return left[1] + (right[1] - left[1]) * ease;
    });
    for (const x of pond.starts) {
      const center = Math.round(x / spacing);
      const level = this.heights[center]!;
      for (let i = center - 2; i <= center + 2; i++) this.heights[i] = level;
    }
    this.rebuild();
  }

  surface(x: number): number {
    if (x < 0 || x >= width) return bottom;
    const i = Math.floor(x / spacing);
    const first = this.heights[i]!;
    return first + (this.heights[i + 1]! - first) * (x / spacing - i);
  }

  crater(x: number, y: number, radius: number): void {
    let changed = false;
    this.heights.forEach((current, i) => {
      const dx = i * spacing - x;
      if (Math.abs(dx) >= radius) return;
      const depth = Math.sqrt(radius * radius - dx * dx);
      if (Math.abs(current - y) >= depth) return;
      this.heights[i] = Math.min(bottom, y + depth);
      changed = true;
    });
    if (changed) this.rebuild();
  }

  covers(start: Matter.Vector, end: Matter.Vector): boolean {
    const samples = Math.ceil(Math.hypot(end.x - start.x, end.y - start.y) / spacing);
    for (let i = 1; i < samples; i++) {
      const x = start.x + (end.x - start.x) * i / samples;
      const y = start.y + (end.y - start.y) * i / samples;
      if (this.surface(x) + 10 < y) return true;
    }
    return false;
  }

  private rebuild(): void {
    Composite.clear(this.body, false);
    for (let i = 0; i < this.heights.length - 1; i++) {
      const x = i * spacing;
      const y = this.heights[i]!;
      const next = this.heights[i + 1]!;
      if (Math.min(y, next) >= water + 20) continue;
      const polygon = [{ x, y }, { x: x + spacing, y: next }, { x: x + spacing, y: bottom }, { x, y: bottom }];
      const center = Vertices.centre(polygon as Matter.Vertex[]);
      const column = Bodies.fromVertices(center.x, center.y, [polygon], {
        label: 'mud', isStatic: true, friction: .43,
        collisionFilter: { category: mudMask, mask: critterMask | seedMask },
      });
      Composite.add(this.body, column);
    }
  }
}
