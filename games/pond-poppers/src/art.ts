import { height, type Pond, type Terrain, water, width } from './terrain';
import type { Ammo } from './ammo';

export type Team = 0 | 1;
export const teamNames = ['Frogs', 'Beetles'] as const;
const palettes = [
  { fill: '#9dc961', light: '#dce88e', dark: '#4d794b', band: '#ea973f' },
  { fill: '#b88ac9', light: '#e5b7df', dark: '#6f567f', band: '#76cfc4' },
] as const;

export function ellipse(ctx: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, color: string): void {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

function shape(ctx: CanvasRenderingContext2D, cast: string, color: string): void {
  ctx.fillStyle = color;
  ctx.fill(new Path2D(cast));
}

function gradient(ctx: CanvasRenderingContext2D, y: number, end: number, a: string, b: string): CanvasGradient {
  const fill = ctx.createLinearGradient(0, y, 0, end);
  fill.addColorStop(0, a);
  fill.addColorStop(1, b);
  return fill;
}

export function drawSky(ctx: CanvasRenderingContext2D, pond: Pond, time: number, left: number, top: number, right: number, bottom: number): void {
  ctx.fillStyle = gradient(ctx, top, 347, pond.sky[0], pond.sky[1]);
  ctx.fillRect(left, top, right - left, bottom - top);
  const sunY = 152 + top * .37;
  ellipse(ctx, 788, sunY, 62, 62, '#fff1bc55');
  ellipse(ctx, 788, sunY, 48, 48, '#fff1bc');
  for (const [x, y, size] of [[152, 165, .94], [464, 91, .59], [921, 225, .53]] as const) {
    ctx.save();
    ctx.translate(x + Math.sin(time * .18 + x) * 13, y + top * .28);
    ctx.scale(size, size);
    shape(ctx, 'M-76 6Q-93-11-55-14Q-50-46-12-36Q16-63 39-30Q62-34 70-12Q99-8 83 11Q46 25-64 19Z', '#fff5d5');
    ctx.restore();
  }

  shape(ctx, 'M-300 357Q-44 285 112 273Q223 248 311 311Q416 254 501 282Q660 239 800 295Q914 265 1170 309L1430 435H-300Z', pond.hills[0]);
  shape(ctx, 'M-300 397Q-64 336 71 327Q168 304 272 344Q399 302 537 354Q643 324 741 343Q842 301 1005 329Q1152 322 1430 398L1430 508H-300Z', pond.hills[1]);
  ctx.save();
  ctx.globalAlpha = .45;
  for (let i = 0; i < 38; i++) {
    const x = (i * 43 % 1040) - 20;
    const y = 357 + (i * 7 % 33);
    ellipse(ctx, x, y, 10 + i % 11, 13 + i % 15, '#709b85');
  }
  ctx.restore();
}

export function drawLand(ctx: CanvasRenderingContext2D, pond: Pond, terrain: Terrain): void {
  ctx.beginPath();
  terrain.heights.forEach((y, i) => ctx.lineTo(i * width / (terrain.heights.length - 1), y));
  ctx.lineTo(width, height + 5);
  ctx.lineTo(0, height + 5);
  ctx.closePath();
  ctx.fillStyle = gradient(ctx, 290, height, pond.soil[0], pond.soil[1]);
  ctx.fill();
  ctx.save();
  ctx.clip();
  for (let i = 0; i < 230; i++) {
    const x = i * 139 % width;
    const y = 287 + (i * 79 % 299);
    ellipse(ctx, x, y, 2.2 + i % 4, .9 + i % 2, i % 2 ? '#f5bc9255' : '#70504443');
  }
  for (const [x, y] of [[-60, 422], [212, 461], [489, 399], [706, 505]] as const) {
    shape(ctx, `M${x} ${y}q115-31 215 5l13 8q-109-28-228 4Z`, '#f5bc9237');
  }
  ctx.restore();

  ctx.beginPath();
  terrain.heights.forEach((y, i) => ctx.lineTo(i * width / (terrain.heights.length - 1), y));
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#52745b';
  ctx.lineWidth = 9;
  ctx.stroke();
  ctx.strokeStyle = '#b0c881';
  ctx.lineWidth = 4;
  ctx.stroke();
  for (let x = 35; x < width; x += 26) {
    const y = terrain.surface(x);
    if (y > water - 17 || Math.abs(terrain.surface(x + 5) - terrain.surface(x - 5)) > 8) continue;
    shape(ctx, `M${x - 6} ${y}q-5-7-2-12q4 2 6 8q3-10 8-11q-1 7-5 15Z`, x % 3 ? '#8aaa65' : '#769859');
    if (x % 5 === 0) ellipse(ctx, x + 7, y - 10, 4, 3.2, '#fff2a8');
  }
  if (pond.safeBanks) {
    for (const x of [2, width - 2]) {
      const y = terrain.surface(x);
      ctx.save();
      ctx.translate(x, y);
      if (x > width / 2) ctx.scale(-1, 1);
      shape(ctx, 'M-6 7V-52Q3-61 13-52V9Z', '#7b6251');
      shape(ctx, 'M-3 3V-51Q3-56 10-51V3Z', '#c0946c');
      shape(ctx, 'M10-44L30-16V-6L10-29Z', '#8d6d54');
      shape(ctx, 'M-6-38h19v9H-6Z', '#ecd8aa');
      ctx.restore();
    }
  }
}

export function drawWater(ctx: CanvasRenderingContext2D, time: number, left: number, right: number, bottom: number): void {
  ctx.fillStyle = gradient(ctx, water, Math.max(height, bottom), '#5fbabd', '#348c9d');
  ctx.fillRect(left, water, right - left, Math.max(height + 1, bottom + 1) - water);
  ctx.strokeStyle = '#b9f1d4';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let x = left; x <= right + 12; x += 12) ctx.lineTo(x, water + Math.sin(x / 31 + time * 2.1) * 2.5);
  ctx.stroke();
  for (let i = 0; i < 25; i++) {
    const x = (i * 107 % 1080) - 42 + Math.sin(time + i) * 11;
    const y = 532 + (i * 13 % 65);
    ellipse(ctx, x, y, 7 + i % 16, 1.3, '#d3f7de69');
  }
  for (const [x, y, size] of [[69, 549, 1], [457, 557, .8], [947, 561, 1.1]] as const) {
    ctx.save();
    ctx.translate(x, y + Math.sin(time * 2 + x) * 1.5);
    ctx.scale(size, size);
    shape(ctx, 'M5-5C4-14-17-13-24-2C-28 7-12 13 7 11Q31 7 24-5L8 1Z', '#397f71');
    shape(ctx, 'M3-6C1-13-15-12-22-3C-26 5-11 11 7 9Q29 5 23-6L7 0Z', '#7ab86f');
    ellipse(ctx, -8, -8, 5, 6, '#f4bbce');
    ellipse(ctx, -8, -7, 3, 2.5, '#fff0bd');
    ctx.restore();
  }
}

export function drawCritter(ctx: CanvasRenderingContext2D, x: number, y: number, team: Team, facing: number, hp: number, active: boolean, time: number): void {
  const p = palettes[team];
  ctx.save();
  ctx.translate(x, y);
  ellipse(ctx, 1, 15, 20, 4, '#58484155');
  ctx.save();
  ctx.scale(facing, 1);
  ellipse(ctx, -10, 12, 8, 4.5, p.dark);
  ellipse(ctx, 11, 12, 8, 4.5, p.dark);
  ellipse(ctx, 0, 1, 18, 15, p.dark);
  ellipse(ctx, 0, 0, 16.5, 13.5, p.fill);
  ellipse(ctx, 4, 6, 11, 7, p.light);
  if (team === 0) {
    ellipse(ctx, -9, -10, 6, 7, p.fill);
    ellipse(ctx, 8, -11, 7, 7, p.fill);
  } else {
    ctx.strokeStyle = p.dark;
    ctx.lineWidth = 2.4;
    ctx.stroke(new Path2D('M-7-10q-8-12-12-9m22 8q4-13 9-12'));
    ellipse(ctx, -19, -19, 3.3, 3.3, p.band);
    ellipse(ctx, 12, -23, 3.3, 3.3, p.band);
  }
  const blink = Math.sin(time * 1.9 + x) > .994;
  for (const eye of [-6, 8]) {
    ellipse(ctx, eye, -7, 4.7, blink ? 1.5 : 6, '#fff9e2');
    if (!blink) ellipse(ctx, eye + 1.3, -6.7, 2.4, 3.4, '#304047');
  }
  ctx.strokeStyle = p.dark;
  ctx.lineWidth = 1.8;
  ctx.stroke(new Path2D('M2 3q4 5 9 0'));
  ellipse(ctx, 10, 9, 8, 3, p.band);
  ctx.restore();

  for (let i = 0; i < 3; i++) {
    ellipse(ctx, i * 9 - 9, -29, 3.9, 3.9, '#f9f1ce');
    ellipse(ctx, i * 9 - 9, -29, 2.7, 2.7, i < hp ? (team === 0 ? '#4e873e' : '#915a9b') : '#9d8d85');
  }
  if (active) {
    ctx.translate(0, -42 + Math.sin(time * 6) * 2.5);
    shape(ctx, 'M-8-4Q0-8 8-4L0 6Z', '#fff4bd');
    shape(ctx, 'M-5-3Q0-5 5-3L0 3Z', '#df7c45');
  }
  ctx.restore();
}

export function drawProjectile(ctx: CanvasRenderingContext2D, ammo: Ammo, x: number, y: number, angle: number, lit = false): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  if (ammo === 'balloon') {
    ellipse(ctx, 0, 0, 12, 12, '#2b7299');
    ellipse(ctx, 0, -1, 10.4, 10.4, '#56c1ee');
    ellipse(ctx, -4, -5, 3.8, 2.8, '#d7faff');
    shape(ctx, 'M-3 10L0 14L3 10L4 15H-4Z', '#2981b4');
  } else if (ammo === 'firework') {
    if (lit) {
      shape(ctx, 'M-7-3Q-15-6-25 0Q-17 5-7 3Z', '#ffb856');
      shape(ctx, 'M-8-2L-19 0L-8 2Z', '#fff2ab');
    }
    shape(ctx, 'M-9-4Q1-7 13 0Q1 7-9 4Z', '#91475a');
    shape(ctx, 'M-7-3Q1-5 10 0Q1 5-7 3Z', '#fb8d79');
    shape(ctx, 'M-5-4L-1-5L2 4L-1 5Z', '#fff3b9');
  } else if (ammo === 'melon') {
    ellipse(ctx, 0, 0, 15, 15, '#356a52');
    ellipse(ctx, -1, -1, 13, 13, '#97c665');
    shape(ctx, 'M-10-10Q-9 5-3 13Q-5 1-3-13ZM4-12Q2-2 4 12Q9 6 8-9Z', '#568e59');
    shape(ctx, 'M-2-12Q-1-20 8-17Q5-12-2-12Z', '#427654');
    ellipse(ctx, -8, -6, 2.7, 3.2, '#d6e8a5');
  } else {
    shape(ctx, 'M-11 1Q-9-9 5-9Q13-6 10 5Q3 13-9 7Z', '#975838');
    shape(ctx, 'M-9 0Q-7-7 5-8Q11-4 8 4Q1 10-7 6Z', '#efab54');
    shape(ctx, 'M2-6Q4-15 13-13Q12-7 2-6Z', '#819b53');
    ellipse(ctx, -4, -2, 2.9, 2.1, '#ffe49a');
  }
  ctx.restore();
}
