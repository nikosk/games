import { cabin, home, lakeDistance, lakePath, shorePoint, world } from './lake';

type Brush = string | CanvasGradient;
const tau = Math.PI * 2;

function oval(ctx: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, color: Brush, angle = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, angle, 0, tau);
  ctx.fillStyle = color;
  ctx.fill();
}

function box(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, radius: number, color: Brush) {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
  ctx.fillStyle = color;
  ctx.fill();
}

function shape(ctx: CanvasRenderingContext2D, color: Brush, points: number[]) {
  ctx.beginPath();
  for (let i = 0; i < points.length; i += 2) {
    if (i === 0) ctx.moveTo(points[i]!, points[i + 1]!);
    else ctx.lineTo(points[i]!, points[i + 1]!);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function line(ctx: CanvasRenderingContext2D, color: string, width: number, points: number[]) {
  ctx.beginPath();
  for (let i = 0; i < points.length; i += 2) {
    if (i === 0) ctx.moveTo(points[i]!, points[i + 1]!);
    else ctx.lineTo(points[i]!, points[i + 1]!);
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
}

function glint(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string) {
  shape(ctx, color, [x, y - size, x + size * .27, y - size * .23, x + size * .72, y,
    x + size * .27, y + size * .23, x, y + size, x - size * .27, y + size * .23,
    x - size * .72, y, x - size * .27, y - size * .23]);
}

function tree(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, tone: number) {
  const colors = ['#417e60', '#538e62', '#357965', '#608e5d'];
  const tops = ['#72aa70', '#8db477', '#65a784', '#a8bb76'];
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size);
  oval(ctx, 10, 6, 32, 13, '#234a3944', -.17);
  box(ctx, -5, -33, 10, 40, 4, '#685743');
  oval(ctx, 0, -42, 30, 30, '#315a47');
  oval(ctx, -18, -57, 19, 22, colors[tone]!);
  oval(ctx, 16, -56, 20, 23, colors[tone]!);
  oval(ctx, -2, -69, 25, 30, colors[tone]!);
  oval(ctx, -7, -78, 20, 18, tops[tone]!, -.25);
  oval(ctx, -20, -59, 11, 12, tops[tone]!);
  line(ctx, '#ced49673', 2, [-17, -83, -13, -88, -7, -90]);
  ctx.restore();
}

function reeds(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size);
  oval(ctx, 0, 1, 21, 5, '#305d4b52');
  line(ctx, '#536d47', 2.4, [-5, 0, -10, -24, -14, -31]);
  line(ctx, '#667849', 2.2, [4, 1, 8, -27, 11, -34]);
  line(ctx, '#688a55', 2.5, [0, 2, -1, -22]);
  box(ctx, -17, -39, 5, 13, 2, '#8e6046');
  box(ctx, 9, -42, 5, 12, 2, '#a47652');
  shape(ctx, '#7da561', [0, 2, -20, -18, -14, -6, -6, 1]);
  shape(ctx, '#a2b774', [1, 1, 21, -19, 13, -3, 5, 2]);
  ctx.restore();
}

function lily(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, angle: number, flower: boolean) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(size, size);
  oval(ctx, 1, 3, 24, 16, '#175c6590');
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.ellipse(0, 0, 23, 16, 0, .35, tau - .4);
  ctx.closePath();
  ctx.fillStyle = '#6ab993';
  ctx.fill();
  ctx.strokeStyle = '#488e7c';
  ctx.lineWidth = 2;
  ctx.stroke();
  line(ctx, '#a0d4a9', 1.4, [1, 0, -6, 1, -15, 6]);
  if (flower) {
    for (let i = 0; i < 6; i++) {
      const turn = i * tau / 6;
      oval(ctx, -3 + Math.cos(turn) * 5, -3 + Math.sin(turn) * 5, 7, 3.8, i % 2 ? '#f5b0b7' : '#ffe3ce', turn);
    }
    oval(ctx, -3, -3, 3.5, 3, '#fac46d');
  }
  ctx.restore();
}

export function paintLake(ctx: CanvasRenderingContext2D) {
  let seed = 6205;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  const land = ctx.createLinearGradient(0, 0, world.width, world.height);
  land.addColorStop(0, '#557e59');
  land.addColorStop(.5, '#799858');
  land.addColorStop(1, '#4d785b');
  ctx.fillStyle = land;
  ctx.fillRect(0, 0, world.width, world.height);
  for (const [offset, color] of [[43, '#a3a96a'], [19, '#dfc784'], [0, '#7cc5ac']] as const) {
    lakePath(ctx, offset);
    ctx.fillStyle = color;
    ctx.fill();
  }

  const lake = ctx.createLinearGradient(306, 340, 3020, 2240);
  lake.addColorStop(0, '#78c6ad');
  lake.addColorStop(.31, '#48a7a5');
  lake.addColorStop(.66, '#318798');
  lake.addColorStop(1, '#57aaa2');
  lakePath(ctx, -11);
  ctx.fillStyle = lake;
  ctx.fill();

  ctx.save();
  lakePath(ctx, -13);
  ctx.clip();
  const deep = ctx.createRadialGradient(1990, 1230, 100, 1990, 1230, 1510);
  deep.addColorStop(0, '#226f985f');
  deep.addColorStop(1, '#25798d00');
  ctx.fillStyle = deep;
  ctx.fillRect(0, 0, world.width, world.height);
  for (const [offset, color, width] of [[-21, '#ddf7bf8a', 3], [-48, '#d3f6c549', 5],
    [-87, '#c5f1ce3b', 8], [-135, '#b8f1d72f', 3], [-200, '#9de5d625', 4]] as const) {
    lakePath(ctx, offset);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }
  for (let i = 0; i < 3200; i++) {
    const x = random() * world.width;
    const y = random() * world.height;
    const r = random();
    oval(ctx, x, y, 2 + r * r * 25, 1 + r * 1.7, r > .72 ? '#bcebd62b' : '#225f8032', -.05);
    if (i % 7 === 0) oval(ctx, x + 12, y + 7, 8, 1.5, '#d7efd435');
  }

  for (let i = 0; i < 64; i++) {
    const angle = random() * tau;
    const spot = shorePoint(angle, -26 - random() * 100);
    if (Math.hypot(spot.x - home.x, spot.y - home.y) < 225) continue;
    const count = 2 + Math.floor(random() * 5);
    for (let j = 0; j < count; j++) {
      lily(ctx, spot.x + (random() - .5) * 110, spot.y + (random() - .5) * 65,
        .4 + random() * .54, random() * tau, random() < .24);
    }
  }
  ctx.restore();

  for (let i = 0; i < 3300; i++) {
    const x = random() * world.width;
    const y = random() * world.height;
    const distance = lakeDistance(x, y);
    if (distance < 1) continue;
    const r = random();
    oval(ctx, x, y, 1.5 + r * 6, 1 + r * 2, distance < 19 ? '#9a955155' : '#c8cf794d', -.28);
    if (distance > 35 && i % 6 === 0) line(ctx, '#3a765775', 2, [x - 3, y, x - 5, y - 5, x - 2, y - 3, x, y, x + 3, y - 6]);
  }

  const plants = [];
  for (let i = 0; i < 220; i++) {
    const angle = random() * tau;
    const isTree = i % 3 !== 0;
    const spot = shorePoint(angle, isTree ? 67 + random() * 310 : -10 + random() * 35);
    if (Math.hypot(spot.x - cabin.x, spot.y - cabin.y) < 130) continue;
    plants.push({ ...spot, size: isTree ? .48 + random() * 1.1 : .45 + random() * .62, isTree, tone: i % 4 });
  }
  plants.sort((a, b) => a.y - b.y);
  for (const plant of plants) {
    if (plant.isTree) tree(ctx, plant.x, plant.y, plant.size, plant.tone);
    else reeds(ctx, plant.x, plant.y, plant.size);
  }

  for (let i = 0; i < 37; i++) {
    const spot = shorePoint(random() * tau, 5 + random() * 20);
    const size = 5 + random() * 11;
    oval(ctx, spot.x + 2, spot.y + 3, size, size * .55, '#60674d67');
    oval(ctx, spot.x, spot.y, size, size * .58, '#acb293', -.2);
    oval(ctx, spot.x - 3, spot.y - 2, size * .56, size * .28, '#d6d4ad', -.2);
  }
  drawHome(ctx);
}

function drawHome(ctx: CanvasRenderingContext2D) {
  ctx.save();
  ctx.translate(home.x, home.y);
  ctx.rotate(Math.atan2(cabin.y - home.y, cabin.x - home.x));
  box(ctx, -21, -29, 158, 66, 11, '#1f626b83');
  box(ctx, -24, -30, 158, 60, 9, '#704f40');
  box(ctx, -22, -31, 153, 55, 8, '#b97e55');
  for (let i = -14; i < 126; i += 14) {
    line(ctx, '#865a45', 2, [i, -29, i, 22]);
    line(ctx, '#d9a87a', 1.5, [i + 3, -26, i + 3, 20]);
  }
  for (const x of [-18, 30, 86, 125]) {
    for (const y of [-27, 23]) {
      oval(ctx, x, y + 3, 6, 6, '#694637');
      oval(ctx, x, y, 5, 5, '#e8b47d');
    }
  }
  ctx.restore();

  ctx.save();
  ctx.translate(cabin.x, cabin.y);
  oval(ctx, 0, 26, 94, 29, '#3b543d55');
  box(ctx, -61, -33, 122, 67, 9, '#806846');
  box(ctx, -57, -35, 112, 64, 8, '#f3d09a');
  for (let y = -18; y < 28; y += 12) line(ctx, '#c49367', 1.5, [-55, y, 53, y]);
  box(ctx, -22, -20, 41, 57, 8, '#754c43');
  box(ctx, -17, -17, 31, 50, 6, '#b76950');
  oval(ctx, 6, 10, 3, 3, '#ffe18c');
  box(ctx, -25, 34, 45, 7, 2, '#865f4a');
  for (const x of [-46, 31]) {
    box(ctx, x, -17, 18, 22, 4, '#805d46');
    box(ctx, x + 3, -14, 12, 16, 3, '#ffdc85');
    line(ctx, '#b6815c', 1.7, [x + 9, -14, x + 9, 2]);
  }
  box(ctx, 31, -95, 17, 29, 3, '#84564c');
  box(ctx, 28, -96, 23, 6, 3, '#ad7966');
  shape(ctx, '#783f3a', [-79, -33, -10, -102, 3, -104, 78, -32, 72, -24, -75, -24]);
  shape(ctx, '#c66a52', [-74, -36, -7, -100, 4, -101, 72, -36, 67, -29, -70, -29]);
  for (let y = -80; y <= -37; y += 11) {
    const width = 17 + (y + 80) * 1.01;
    line(ctx, '#994c46', 2, [-width, y, width, y]);
  }
  oval(ctx, 0, -57, 14, 14, '#7b4841');
  oval(ctx, 0, -57, 10, 10, '#ffe1a3');
  oval(ctx, 3, -60, 8, 8, '#c66a52');
  for (const x of [-49, 49]) {
    const glow = ctx.createRadialGradient(x, -6, 2, x, -6, 21);
    glow.addColorStop(0, '#fff1aa99');
    glow.addColorStop(1, '#ffd77500');
    oval(ctx, x, -6, 21, 21, glow);
  }
  reeds(ctx, 70, 27, .7);
  reeds(ctx, -70, 32, .8);
  ctx.restore();
}

const palettes = [
  ['#f2ab48', '#aa5239', '#ffe1a2'], ['#ef8e9a', '#a7486f', '#ffd4cc'],
  ['#a492dc', '#654b9a', '#e9d4fd'], ['#85cdb8', '#37688b', '#e1f4c9'],
  ['#ef875d', '#a73f54', '#ffe1a4'], ['#8bbceb', '#475183', '#d2f3fc'],
] as const;

export function drawHat(ctx: CanvasRenderingContext2D, kind: number, color: number) {
  const [main, shade, light] = palettes[color]!;
  if (kind === 0) {
    oval(ctx, 0, 10, 30, 9, shade);
    oval(ctx, 0, 7, 30, 8, main);
    box(ctx, -15, -16, 30, 25, 8, main);
    box(ctx, -16, 0, 32, 6, 2, shade);
    line(ctx, light, 2.5, [-10, -10, -6, -13, 3, -13]);
    oval(ctx, 24, 6, 4.5, 2.5, light);
  } else if (kind === 1) {
    box(ctx, -20, -17, 38, 29, 14, main);
    box(ctx, -22, 4, 42, 11, 4, shade);
    for (let x = -15; x <= 14; x += 7) line(ctx, light, 1.7, [x, 7, x, 12]);
    oval(ctx, -1, -18, 8, 7, light);
  } else if (kind === 2) {
    oval(ctx, 1, 13, 28, 8, shade);
    shape(ctx, shade, [-18, 11, -7, -26, 3, -30, 20, 10]);
    shape(ctx, main, [-18, 8, -5, -25, 3, -27, 19, 8]);
    glint(ctx, 0, -3, 8, light);
    oval(ctx, 0, -28, 5, 5, light);
  } else if (kind === 3) {
    box(ctx, -20, -14, 39, 28, 12, shade);
    box(ctx, -19, -17, 38, 26, 12, main);
    oval(ctx, 13, 10, 23, 6, shade, .11);
    oval(ctx, 14, 7, 23, 5, main, .11);
    oval(ctx, -1, -17, 4, 3, light);
    line(ctx, light, 2, [-10, -10, -6, -13, 1, -13]);
  } else if (kind === 4) {
    oval(ctx, 0, 12, 29, 8, shade);
    oval(ctx, 0, 9, 29, 7, main);
    box(ctx, -16, -22, 32, 34, 4, shade);
    box(ctx, -17, 0, 34, 9, 2, main);
    line(ctx, light, 2, [-10, -18, -6, -19, 5, -19]);
  } else if (kind === 5) {
    shape(ctx, shade, [-23, -11, -11, -4, 0, -18, 11, -4, 23, -11, 17, 14, -17, 14]);
    shape(ctx, main, [-22, -15, -11, -6, 0, -22, 11, -6, 22, -15, 17, 10, -17, 10]);
    for (const x of [-20, 0, 20]) oval(ctx, x, x === 0 ? -21 : -14, 4, 4, light);
    glint(ctx, 0, 2, 6, light);
  } else if (kind === 6) {
    box(ctx, -24, -13, 48, 25, 11, shade);
    box(ctx, -23, -16, 46, 25, 11, light);
    box(ctx, -22, 1, 44, 8, 4, main);
    line(ctx, shade, 2, [0, -11, 0, -2]);
    line(ctx, shade, 2, [-5, -5, -3, -2, 3, -2, 5, -5]);
  } else {
    oval(ctx, -15, 10, 15, 7, shade, .25);
    oval(ctx, 18, 7, 16, 8, shade, -.35);
    box(ctx, -17, -14, 33, 25, 7, main);
    box(ctx, -18, 2, 35, 8, 3, shade);
    line(ctx, light, 2.5, [-9, -9, -5, -11, 4, -11]);
  }
}

export function drawCroc(ctx: CanvasRenderingContext2D, time: number, moving: number, sleeping = false) {
  const tail = Math.sin(time * 9) * (4 + 8 * moving);
  ctx.beginPath();
  ctx.moveTo(-16, -11);
  ctx.bezierCurveTo(-40, -8, -55, tail - 6, -68, tail);
  ctx.bezierCurveTo(-73, tail + 6, -40, tail + 16, -16, 12);
  ctx.fillStyle = '#408d5e';
  ctx.fill();
  oval(ctx, -12, 4, 33, 20, '#165a5299');
  for (const side of [-1, 1]) {
    const kick = Math.sin(time * 10 + side) * 7 * moving;
    oval(ctx, -21 + kick, side * 16, 12, 5.5, '#58a769', side * -.32);
    oval(ctx, 7 - kick, side * 17, 12, 6, '#58a769', side * .32);
  }
  oval(ctx, -11, 0, 34, 18, '#276d51');
  oval(ctx, -11, -2, 31, 16, '#73be70');
  oval(ctx, -17, -5, 22, 10, '#89cb78');
  for (let i = 0; i < 5; i++) {
    box(ctx, -48 + i * 10, -3, 6, 6, 2, '#448b5e');
  }
  oval(ctx, 26, 1, 30, 16, '#326e51');
  oval(ctx, 27, -2, 29, 14, '#a6d677');
  oval(ctx, 14, 0, 17, 20, '#7dc473');
  for (const side of [-1, 1]) {
    const y = side * 14;
    oval(ctx, 15, y, 9.5, 8, '#8bca76');
    if (sleeping) {
      line(ctx, '#284937', 2.5, [11, y + 1, 14, y + 3, 18, y + 3, 21, y + 1]);
    } else {
      oval(ctx, 17, y, 6.7, 5.8, '#fff9cb');
      oval(ctx, 19, y, 3.4, 4.1, '#253b36');
      oval(ctx, 20, y - 1.5, 1.2, 1.2, '#fffbe9');
    }
  }
  for (const y of [-5, 5]) oval(ctx, 45, y - 1, 2.7, 2, '#548552');
  line(ctx, '#4c8052', 1.7, [34, 9, 39, 11, 47, 10, 50, 8]);
  shape(ctx, '#fff4cc', [40, 10, 44, 10, 42, 14]);
}

export function paintBed(ctx: CanvasRenderingContext2D, time: number) {
  const room = ctx.createLinearGradient(0, 0, 360, 195);
  room.addColorStop(0, '#1a3c4c');
  room.addColorStop(1, '#4c6761');
  ctx.fillStyle = room;
  ctx.fillRect(0, 0, 360, 195);
  for (let y = 31; y < 175; y += 30) line(ctx, '#142f3e5e', 2, [0, y, 360, y]);
  box(ctx, 244, 18, 78, 80, 14, '#c58e61');
  box(ctx, 250, 24, 66, 67, 9, '#213958');
  oval(ctx, 285, 55, 17, 17, '#ffdc91');
  oval(ctx, 291, 49, 15, 15, '#213958');
  glint(ctx, 262, 40, 4, '#f6e1ab');
  glint(ctx, 303, 65, 5, '#f6e1ab');
  line(ctx, '#b98161', 3, [249, 73, 316, 73]);
  box(ctx, 24, 68, 96, 7, 3, '#aa795f');
  for (const [x, kind] of [[43, 0], [70, 2], [103, 5]] as const) {
    ctx.save();
    ctx.translate(x, 61);
    ctx.scale(.46, .46);
    drawHat(ctx, kind, kind % 6);
    ctx.restore();
  }
  oval(ctx, 172, 181, 139, 12, '#162f3d6e');
  box(ctx, 44, 102, 250, 76, 19, '#926148');
  box(ctx, 54, 100, 231, 66, 13, '#f7d8ac');
  box(ctx, 219, 104, 59, 56, 15, '#fff2d6');
  ctx.save();
  ctx.translate(214, 131 + Math.sin(time * 2) * 1.3);
  ctx.scale(.79, .79);
  drawCroc(ctx, time / 2, 0, true);
  ctx.restore();
  box(ctx, 50, 101, 159, 71, 13, '#ad586e');
  box(ctx, 50, 104, 155, 61, 13, '#d78386');
  box(ctx, 189, 102, 19, 67, 7, '#e9aa9f');
  for (let x = 68; x < 187; x += 27) {
    line(ctx, '#b86579', 1, [x, 107, x, 162]);
    for (let y = 118; y <= 153; y += 16) glint(ctx, x + 10, y, 5, '#ffc7ad');
  }
  for (let i = 0; i < 3; i++) {
    const phase = ((time * .46 + i / 3) % 1);
    ctx.globalAlpha = Math.sin(phase * Math.PI) * .9;
    ctx.fillStyle = '#fff0bd';
    ctx.font = 'bold ' + (11 + phase * 12) + 'px Georgia';
    ctx.fillText('z', 265 + phase * 35, 118 - phase * 35);
  }
  ctx.globalAlpha = 1;
}
