import Matter from 'matter-js';

export const width = 1000;
export const height = 590;
export const water = 522;
const spacing = 10;
const bottom = 590;

export interface Pond {
  name: string;
  safeBanks: boolean;
  shove: number;
  sky: readonly [string, string];
  hills: readonly [string, string];
  soil: readonly [string, string];
  profile: readonly (readonly [number, number])[];
  starts: readonly [number, number, number, number];
}

export const ponds: readonly Pond[] = [
  {
    name: 'Bramble Bank', safeBanks: true, shove: .43,
    sky: ['#9bd8cb', '#fff1be'], hills: ['#b2cfa0', '#7dac91'], soil: ['#bc8d66', '#8d6058'],
    profile: [[0, 435], [100, 434], [180, 408], [300, 424], [417, 403], [506, 380],
      [610, 412], [701, 420], [812, 401], [918, 434], [1000, 435]],
    starts: [171, 309, 693, 832],
  },
  {
    name: 'Reed Bend', safeBanks: true, shove: .62,
    sky: ['#a0d4da', '#f3edc5'], hills: ['#a9c5a1', '#6a9c88'], soil: ['#c19a70', '#9b6f57'],
    profile: [[0, 454], [86, 433], [201, 398], [318, 427], [382, 446], [454, 351],
      [504, 326], [551, 342], [628, 427], [712, 442], [825, 391], [924, 435], [1000, 454]],
    starts: [150, 282, 711, 836],
  },
  {
    name: 'Sunset Hollow', safeBanks: false, shove: .74,
    sky: ['#baafdb', '#ffd6aa'], hills: ['#c5a6b0', '#a88ea0'], soil: ['#cc9470', '#936467'],
    profile: [[0, 566], [87, 484], [179, 411], [280, 399], [363, 463], [428, 405],
      [504, 295], [561, 292], [643, 367], [717, 445], [829, 403], [915, 467], [1000, 566]],
    starts: [162, 293, 712, 854],
  },
  {
    name: 'Twin Islands', safeBanks: false, shove: .87,
    sky: ['#8ccee1', '#e4f6c0'], hills: ['#aad3ab', '#6fa8a7'], soil: ['#ca9968', '#9c6458'],
    profile: [[0, 574], [71, 483], [150, 408], [259, 285], [342, 397], [415, 552],
      [561, 558], [627, 453], [721, 386], [802, 282], [921, 426], [1000, 572]],
    starts: [144, 276, 699, 844],
  },
  {
    name: 'Mossy Steps', safeBanks: false, shove: 1,
    sky: ['#a7cdd7', '#f4e3a8'], hills: ['#9fbd9f', '#699489'], soil: ['#ac8c64', '#785656'],
    profile: [[0, 574], [71, 513], [118, 419], [203, 404], [289, 449], [350, 555], [424, 553],
      [469, 378], [507, 261], [560, 274], [618, 553], [688, 549], [732, 400],
      [792, 358], [873, 403], [932, 440], [1000, 575]],
    starts: [144, 276, 748, 900],
  },
  {
    name: 'Moonpool Ridge', safeBanks: false, shove: 1.13,
    sky: ['#626f9f', '#c4b8cc'], hills: ['#9093a9', '#637f91'], soil: ['#b59794', '#755b6c'],
    profile: [[0, 582], [83, 570], [141, 412], [190, 325], [240, 324], [309, 416], [360, 568],
      [438, 567], [488, 234], [532, 243], [590, 567], [650, 571], [703, 402],
      [757, 319], [813, 330], [880, 419], [942, 573], [1000, 583]],
    starts: [172, 279, 734, 849],
  },
];

export const mudMask = 1;
export const critterMask = 2;
export const seedMask = 4;
const { Bodies, Composite, Vertices } = Matter;

export class Terrain {
  readonly body = Composite.create({ label: 'mud' });
  readonly heights: number[];

  constructor(readonly pond: Pond) {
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

  craterProfile(x: number, y: number, radius: number): number[] {
    const deepest = this.pond.safeBanks ? water - 48 : bottom;
    return this.heights.map((current, i) => {
      const dx = i * spacing - x;
      if (Math.abs(dx) >= radius) return current;
      const depth = Math.sqrt(radius * radius - dx * dx);
      if (Math.abs(current - y) >= depth) return current;
      return Math.max(current, Math.min(deepest, y + depth));
    });
  }

  crater(x: number, y: number, radius: number): void {
    const profile = this.craterProfile(x, y, radius);
    if (profile.every((value, i) => value === this.heights[i])) return;
    this.heights.splice(0, this.heights.length, ...profile);
    this.rebuild();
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
    if (this.pond.safeBanks) {
      for (const x of [-16, width + 16]) Composite.add(this.body, Bodies.rectangle(x, height / 2, 36, height * 3, {
        label: 'bank bumper', isStatic: true, restitution: .10,
        collisionFilter: { category: mudMask, mask: critterMask },
      }));
    }
  }
}
