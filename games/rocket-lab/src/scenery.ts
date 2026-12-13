const c = document.querySelector('canvas')!.getContext('2d')!;
type Paint = string | CanvasGradient;

export function gradient(y: number, h: number, ...colors: string[]) {
  const g = c.createLinearGradient(0, y, 0, y + h);
  colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
  return g;
}
export function oval(x: number, y: number, w: number, h: number, fill: Paint) {
  c.beginPath();
  c.ellipse(x, y, w, h, 0, 0, 2 * Math.PI);
  c.fillStyle = fill;
  c.fill();
}
export function shape(d: string, fill: Paint, stroke = '', width = 2) {
  const path = new Path2D(d);
  c.fillStyle = fill;
  c.fill(path);
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = width;
    c.stroke(path);
  }
}
function rect(x: number, y: number, w: number, h: number, fill: Paint) {
  c.fillStyle = fill;
  c.fillRect(x, y, w, h);
}
export function star(x: number, y: number, r: number, color = '#fff6cb') {
  c.save();
  c.translate(x, y);
  c.scale(r, r);
  shape('M0 -1 Q.1 -.1 .8 0 Q.1 .1 0 1 Q-.1 .1 -.8 0 Q-.1 -.1 0 -1', color);
  c.restore();
}
const noise = (i: number) => Math.abs(Math.sin(i * 83.731) * 723.83) % 1;
export function sky(dark: number) {
  c.save();
  rect(-1000, -1000, 3200, 3000, gradient(-80, 690, '#144285', '#288aca', '#69d9eb', '#ffecb6', '#ff9576'));
  if (dark) {
    c.globalAlpha *= dark;
    rect(-1000, -1000, 3200, 3000, gradient(-100, 970, '#080e30', '#192058', '#433074', '#196bbc'));
  }
  for (let i = 0; i < 480; i++) {
    const x = noise(i) * 2600 - 700,
      y = noise(i + 710) * 1800 - 600;
    c.globalAlpha = Math.max(dark, Math.max(0, 0.85 - y / 350)) * (0.35 + noise(i + 2) * 0.65);
    if (i % 9 === 0) star(x, y, 4 + noise(i + 11) * 8);
    else oval(x, y, 1.5, 1.5, 'white');
  }
  c.restore();
}
export function cloud(x: number, y: number, s: number) {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  shape(
    'M-150 0 Q-145 -12 -109 -13 Q-100 -42 -67 -34 C-55 -96 25 -90 36 -39 Q77 -54 88 -18 Q121 -21 127 -6 L171 0Z',
    gradient(-70, 70, '#fffde4', '#fff4d9', '#ffc2a4'),
  );
  shape('M-119 0 Q-110 -11 -76 -9 Q-62 -40 -33 -30 Q-2 -67 34 -21 Q51 -26 64 -9 L102 0Z', '#f3949c55');
  rect(-68, 7, 143, 4, '#ffe8cd');
  c.restore();
}
function ridge(y: number, height: number, fill: Paint) {
  c.beginPath();
  c.moveTo(-1000, y + 1300);
  for (let i = -25; i <= 55; i++)
    c.lineTo(i * 40, y - height * (noise(i + y) * 0.45 + 0.55 * Math.abs(Math.sin(i * 0.27 + 1))));
  c.lineTo(2200, y + 1300);
  c.fillStyle = fill;
  c.fill();
}
export function spaceport(x: number, y: number) {
  c.save();
  c.translate(x, y);
  const sun = c.createRadialGradient(184, -283, 58, 184, -283, 220);
  sun.addColorStop(0, '#fff4ae99');
  sun.addColorStop(1, '#ffb25b00');
  oval(184, -283, 220, 220, sun);
  oval(184, -283, 69, 69, '#fffbd9');
  for (const side of [-1, 1]) {
    cloud(side * 535, -305, 2.4);
    cloud(side * 295, -222, 1.55);
    cloud(side * 85, -183, 0.67);
  }
  ridge(-140, 85, '#b185a4');
  ridge(-126, 61, '#676ba0');
  rect(-1000, -136, 3200, 160, gradient(-136, 126, '#ffcb94', '#5cc6cf', '#186b99'));
  for (let i = 0; i < 130; i++)
    rect(noise(i) * 1800 - 850, -134 + noise(i + 50) * 83, 10 + noise(i + 4) * 60, 2, '#fff4cd77');
  ridge(-51, 50, '#285883');
  // Distant tracking dishes.
  for (const dx of [202, 269, -368]) {
    c.save();
    c.translate(dx, -72);
    if (dx === 269) c.scale(0.65, 0.65);
    shape('M-17 0 L-4 -46 H4 L17 0Z', '#193c62');
    c.translate(0, -50);
    c.rotate(0.52);
    shape('M-34 -12 Q0 37 34 -12Z', '#315076');
    shape('M-34 -12 H34 L25 -5 H-26Z', '#ffd8b1');
    shape('M-20 -9 L0 -35 L20 -9 L0 -29Z', '#28456c');
    oval(0, -34, 4, 4, '#ff715a');
    c.restore();
  }
  ridge(-24, 44, '#16365b');
  rect(-1000, -22, 3200, 1300, gradient(-22, 120, '#305279', '#101d3c'));
  // Cross-braced gantry, service decks and beacon.
  c.translate(-233, 0);
  const steel = '#21385b';
  rect(-6, -455, 12, 442, steel);
  rect(-2, -515, 4, 70, steel);
  oval(0, -517, 12, 12, '#ff856455');
  oval(0, -517, 5, 5, '#ff5036');
  oval(0, -518, 3, 3, '#fff9b7');
  for (let i = 1; i <= 7; i++) {
    c.save();
    c.translate(0, -i * 63);
    shape('M-32 0 H-23 L32 60 H23 Z M32 0 H23 L-32 60 H-23Z', '#395478');
    rect(-32, 0, 64, 7, steel);
    for (const j of [-32, 23]) {
      rect(j, 0, 9, 64, steel);
      rect(j + 6, 0, 3, 64, '#da7f67');
    }
    if (i % 2) {
      rect(-44, -11, 110, 15, steel);
      rect(-44, -11, 110, 4, '#ff986e');
      for (let j = -38; j <= 64; j += 17) rect(j, -27, 2, 16, steel);
      rect(-38, -27, 104, 2, steel);
      rect(49, -6, 12, 4, '#ffed97');
    }
    c.restore();
  }
  c.translate(233, 0);
  shape('M-186 0 H186 L231 70 H-231Z', gradient(0, 70, '#101d37', '#28436c'));
  rect(-190, 0, 380, 22, '#47668b');
  rect(-190, 0, 380, 6, '#a2d4eb');
  rect(-190, 18, 380, 9, '#122341');
  for (let i = -165; i <= 165; i += 15) {
    if (Math.abs(i) > 110) rect(i - 4, 9, 9, 5, '#86ffff');
    else {
      c.save();
      c.translate(i, 0);
      shape('M-7 18 L0 6 H8 L1 18Z', '#ffba4d');
      c.restore();
    }
  }
  c.restore();
}
export function planet(kind: 'earth' | 'moon' | 'mars', x: number, y: number, r: number) {
  c.save();
  c.translate(x, y);
  c.scale(r / 100, r / 100);
  const earth = kind === 'earth',
    moon = kind === 'moon';
  oval(0, 0, 103, 103, earth ? '#91faff' : moon ? '#fff6dc' : '#ffb473');
  oval(0, 0, 100, 100, earth ? '#1f95eb' : moon ? '#c4cce1' : '#ed6342');
  c.clip();
  if (earth) {
    shape(
      'M-100 -82 H-12 L-5 -54 L-39 -42 L-34 -24 L-60 -12 L-38 17 L-76 -1 L-100 -37 Z M-41 8 L-4 12 L20 34 L-28 91 L-29 54 L-49 36Z M20 -98 L44 -60 L10 -38 L23 -25 L6 -6 L17 18 L40 19 L52 59 L74 38 L82 9 L103 -3 V-100Z',
      '#6ada93',
    );
    shape(
      'M-99 -55 Q-30 -77 28 -52 Q-40 -58 -99 -38Z M-92 35 Q-47 20 24 48 Q-42 34 -86 49Z M10 -15 Q38 -30 100 -24 V-8Z',
      '#fffce4cb',
    );
  } else {
    if (!moon)
      shape('M-105 -100 H100 L85 -68 Q15 -90 -98 -50Z M-98 12 Q-42 -12 107 4 L100 24 Q36 1 -100 44Z', '#ffb566');
    for (let i = 1; i <= 15; i++) {
      const dx = noise(i) * 174 - 87,
        dy = noise(i + 1) * 170 - 85,
        a = 6 + noise(i + 23) * 17;
      oval(dx, dy + 3, a, a * 0.82, '#fff5b866');
      oval(dx, dy, a, a * 0.82, moon ? '#8993b5' : '#ba4235');
    }
  }
  const g = c.createRadialGradient(-40, -45, 10, -32, -39, 140);
  g.addColorStop(0, '#fffad944');
  g.addColorStop(0.55, '#25245100');
  g.addColorStop(1, '#120e4abf');
  oval(0, 0, 102, 102, g);
  c.restore();
}
export function surface(kind: 'moon' | 'mars', y: number) {
  const moon = kind === 'moon';
  if (moon) planet('earth', 228, 199, 67);
  else oval(236, 215, 68, 68, '#ffe3ab');
  ridge(y, 165, moon ? '#595885' : '#c36a59');
  ridge(y + 10, 96, moon ? '#837da6' : '#9d4342');
  rect(
    -1000,
    y,
    3200,
    1400,
    gradient(y, 235, ...(moon ? ['#ded4e1', '#8985ad', '#46436f'] : ['#ffa370', '#cf5940', '#722942'])),
  );
  for (let i = 0; i < 36; i++) {
    const x = noise(i) * 1650 - 220,
      dy = y + 30 + noise(i + 12) * 220,
      w = 8 + noise(i + 1) * 57;
    oval(x, dy + 4, w, w * 0.21, '#fff2cb66');
    oval(x, dy, w, w * 0.21, moon ? '#514c77' : '#a13e37');
  }
  oval(600, y + 15, 96, 12, '#20173f66');
}
