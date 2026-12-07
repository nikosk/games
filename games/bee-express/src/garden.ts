type Paint = CanvasRenderingContext2D;

function oval(c: Paint, x: number, y: number, rx: number, ry: number, color: string, angle = 0) {
  c.fillStyle = color;
  c.beginPath();
  c.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
  c.fill();
}

function flowerSprite(gold: boolean) {
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 432;
  const c = sprite.getContext('2d')!;
  c.scale(3,3);
  const x = 72, y = 72, r = 60;
  const count = gold ? 12 : 5;
  for (let i = 0; i < count; i++) {
    const a = i * Math.PI * 2 / count;
    oval(c, x + Math.cos(a) * r * .6, y + Math.sin(a) * r * .6,
      r * .54, r * (gold ? .2 : .43), gold ? '#ffca42' : '#f096b7', a);
  }
  for (let i = 0; i < count; i++) {
    const a = i * Math.PI * 2 / count;
    oval(c,x+Math.cos(a)*r*.69,y+Math.sin(a)*r*.69,r*.29,r*.045,
      gold ? '#ffe78c' : '#ffc7d4', a);
  }
  oval(c, x, y, r * .38, r * .38, gold ? '#86512b' : '#ffeb9a');
  return sprite;
}

const pinkFlower = flowerSprite(false);
const yellowFlower = flowerSprite(true);

export function blossom(c: Paint, x: number, y: number, r: number, gold: boolean) {
  const size = r * 2.4;
  c.drawImage(gold ? yellowFlower : pinkFlower, x - size/2, y - size/2, size, size);
}

export function garden(c: Paint, w: number, h: number, t: number, x: number, gold: boolean, home: number) {
  const horizon = h * .53;
  oval(c, w * .78, h * .2, h * .066, h * .066, '#fff3bb');
  for (let i = 0; i < 6; i++) {
    const cx = ((i * .23 + .08 + t * .0007) % 1.2 - .1) * w;
    const cy = h * (.12 + (i % 3) * .075);
    for (let j = -1; j <= 1; j++) oval(c, cx + j * h * .038, cy + Math.abs(j) * h * .012, h * .056, h * .023, '#fff8df');
  }
  for (let layer = 0; layer < 3; layer++) {
    c.fillStyle = ['#9ec6a5', '#74ab86', gold ? '#a7bc67' : '#9fc581'][layer]!;
    c.beginPath();
    for (let i = 0; i <= 80; i++) {
      const px = i / 80;
      const py = horizon + h * (layer * .048 + .043 * Math.sin(px * 8 + layer * 3 + t * .008 - x * .06));
      if (i === 0) c.moveTo(0, py); else c.lineTo(px * w, py);
    }
    c.lineTo(w,h); c.lineTo(0,h); c.fill();
  }
  // Each flower bed wraps at the horizon, then grows as it passes the bee.
  for (let i = 0; i < 14; i++) {
    const depth = (i + (t * 1.3) % 1) / 14;
    const bed = i - Math.floor(t * 1.3);
    const scale = .06 + depth ** 2 * 1.55;
    for (const side of [-1, 1]) {
      const fx = w * (.5 + side * (.09 + (.37 + .15 * Math.sin(bed * 7 + side)) * scale) - x * .015 * scale);
      const fy = h * (.61 + scale * .36);
      const size = h * .055 * scale;
      c.strokeStyle = '#54845c'; c.lineWidth = Math.max(1, size * .14);
      c.beginPath(); c.moveTo(fx,fy); c.quadraticCurveTo(fx-size*.22,fy-size,fx,fy-size*2); c.stroke();
      oval(c, fx+size*.22, fy-size*.82, size*.54,size*.18,'#5e9764',-.6);
      blossom(c, fx, fy-size*2, size, gold || bed % 4 === 0);
    }
  }
  if (home > 0) {
    const r = h * (.02 + .13 * home);
    const hx = w * .50, hy = h * .48;
    for (let i = 0; i < 5; i++) oval(c,hx,hy+(i-2)*r*.31,r*(.66+.36*Math.sin(i*Math.PI/4)),r*.38,i%2 ? '#df983b' : '#efaf49');
    oval(c,hx,hy+r*.25,r*.27,r*.33,'#67462b');
  }
}
