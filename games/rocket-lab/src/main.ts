import { sky, planet, surface, spaceport, cloud, star, shape, oval, gradient } from './scenery';
import { fly, missions, type Extra, type Fail, type Kind, type Result, type Rocket } from './rocket';
import * as sfx from './sound';

const W = 1200, H = 750;
const canvas = document.querySelector<HTMLCanvasElement>('#game')!;
const ctx = canvas.getContext('2d')!;
let scale = 1, ox = 0, oy = 0;

// ---------- saved state ----------
const saveKey = 'rocket-lab';
interface Save { mission: number; rockets: Record<string, Rocket>; done: string[] }
const starter = (): Rocket => ({ stages: [{ parts: ['smallEngine'] }], extras: [] });
let save: Save = { mission: 0, rockets: {}, done: [] };
try { save = { ...save, ...JSON.parse(localStorage.getItem(saveKey) ?? '{}') }; } catch { /* fresh start */ }
const store = () => { try { localStorage.setItem(saveKey, JSON.stringify(save)); } catch { /* private mode */ } };

let missionIndex = Math.min(save.mission, missions.length - 1);
const mission = () => missions[missionIndex]!;
let rocket: Rocket = structuredClone(save.rockets[mission().id] ?? starter());
let selected = rocket.stages.length - 1;
let result: Result = fly(rocket, mission());
let bump = 0; // build-screen wobble after a change
let clock = 0;

function changed() {
  result = fly(rocket, mission());
  save.rockets[mission().id] = rocket;
  save.mission = missionIndex;
  store();
  bump = clock;
}
function pickMission(i: number) {
  missionIndex = i;
  rocket = structuredClone(save.rockets[mission().id] ?? save.rockets[missions[i - 1]?.id ?? ''] ?? starter());
  selected = rocket.stages.length - 1;
  changed();
}

// ---------- drawing helpers ----------
function rr(x: number, y: number, w: number, h: number, r: number, fill: string | CanvasGradient) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2));
  ctx.fillStyle = fill;
  ctx.fill();
}
function circle(x: number, y: number, r: number, fill: string | CanvasGradient) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}
function text(s: string, x: number, y: number, size: number, color = '#fff', align: CanvasTextAlign = 'center') {
  ctx.font = `900 ${size}px ui-rounded, "Nunito", system-ui, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.shadowColor = '#101a3c66'; ctx.shadowOffsetY = 2;
  ctx.fillStyle = color;
  ctx.fillText(s, x, y); ctx.shadowOffsetY = 0;
}
function shade(color: string, amount: number) {
  const n = parseInt(color.slice(1), 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(amount < 0 ? v * (1 + amount) : v + (255 - v) * amount)));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}
function cylinder(x: number, y: number, w: number, h: number, color: string) {
  const g = ctx.createLinearGradient(x, 0, x + w, 0);
  g.addColorStop(0, shade(color, -0.14));
  g.addColorStop(.12, shade(color,.22));
  g.addColorStop(0.35, shade(color, 0.35));
  g.addColorStop(.72, color);
  g.addColorStop(.94, shade(color,-.23));
  g.addColorStop(1, shade(color,-.08));
  rr(x, y, w, h, 4, g);
  ctx.strokeStyle='#203354'; ctx.lineWidth=1.6; ctx.stroke();
  rr(x+w*.14,y+2,w*.08,h-4,2,'#ffffff55');
}
// Stage colours follow burn order: the bottom stage (first to light) is orange.
const stageColors = ['#f08a3c', '#35b3a8', '#8b6fd6', '#e86f9a'];
const stageColor = (i: number, count: number) => stageColors[(count - 1 - i) % stageColors.length]!;

// ---------- rocket layout ----------
interface Box { x: number; y: number; w: number; h: number; stage: number; kind?: Kind | Extra | 'capsule' | 'frame'; index?: number }
const size: Record<Kind, [number, number]> = { smallTank: [64, 34], bigTank: [64, 82], smallEngine: [30, 30], bigEngine: [48, 46], boosters: [22, 96] };

/** Lays the rocket out upwards from 0,0 (the bottom middle). Stages listed below `from` are gone. */
function layout(r: Rocket, from = r.stages.length - 1) {
  const boxes: Box[] = [];
  let y = 0;
  for (let i = from; i >= 0; i--) {
    const s = r.stages[i]!;
    const engines = s.parts.map((k, index) => ({ k, index })).filter((p) => p.k === 'smallEngine' || p.k === 'bigEngine');
    const tanks = s.parts.map((k, index) => ({ k, index })).filter((p) => p.k === 'smallTank' || p.k === 'bigTank');
    const boosters = s.parts.map((k, index) => ({ k, index })).filter((p) => p.k === 'boosters');
    const rowH = engines.length ? Math.max(...engines.map((e) => size[e.k][1])) : 0;
    const rowW = engines.reduce((w, e) => w + size[e.k][0] + 4, -4);
    let ex = -rowW / 2;
    for (const e of engines) {
      const [w, h] = size[e.k];
      boxes.push({ x: ex, y: y - h, w, h, stage: i, kind: e.k, index: e.index });
      ex += w + 4;
    }
    y -= rowH;
    const bottom = y;
    if (!tanks.length) {
      boxes.push({ x: -32, y: y - 26, w: 64, h: 26, stage: i, kind: 'frame' });
      y -= 26;
    }
    for (const t of tanks) {
      const [w, h] = size[t.k];
      boxes.push({ x: -w / 2, y: y - h, w, h, stage: i, kind: t.k, index: t.index });
      y -= h;
    }
    boosters.forEach((b, n) => {
      const h = Math.max(70, Math.min(110, bottom - y + 10));
      for (const side of [-1, 1]) boxes.push({ x: side * (32 + 3 + n * 25) + (side < 0 ? -22 : 0), y: bottom - h + 6, w: 22, h, stage: i, kind: 'boosters', index: b.index });
    });
    if (i > 0) {
      boxes.push({ x: -34, y: y - 10, w: 68, h: 10, stage: i, kind: 'frame' });
      y -= 10;
    }
  }
  if (r.extras.includes('shield')) { boxes.push({ x: -38, y: y - 12, w: 76, h: 12, stage: 0, kind: 'shield' }); y -= 12; }
  boxes.push({ x: -32, y: y - 64, w: 64, h: 64, stage: 0, kind: 'capsule' });
  y -= 64;
  if (r.extras.includes('chute')) boxes.push({ x: -13, y: y - 16, w: 26, h: 16, stage: 0, kind: 'chute' });
  if (r.extras.includes('legs')) {
    const low = boxes.filter((b) => b.stage === 0 && b.kind !== 'boosters').reduce((m, b) => Math.max(m, b.y + b.h), -Infinity);
    for (const side of [-1, 1]) boxes.push({ x: side < 0 ? -58 : 34, y: low - 40, w: 24, h: 44, stage: 0, kind: 'legs' });
  }
  return boxes;
}

interface Look { flame?: number | undefined; legsOut?: number; glow?: number; burnt?: boolean }
function drawPart(b: Box, color: string, look: Look = {}, count = 1) {
  const { x, y, w, h } = b;
  switch (b.kind) {
    case 'smallTank':
    case 'bigTank':
      cylinder(x, y, w, h, color);
      for (const dy of [y, y + h - 5]) cylinder(x - 1, dy, w + 2, 5, '#dae9fa');
      if (h > 30) {
        circle(x + w / 2, y + h / 2, 10, '#243557');
        ctx.save();
        ctx.translate(x + w / 2, y + h / 2);
        shape('M2 -8 L-6 1 H-1 L-3 8 L6 -2 H1Z', '#ffde64');
        ctx.restore();
      }
      break;
    case 'smallEngine':
    case 'bigEngine': {
      const top = w * 0.42;
      cylinder(x + w * 0.24, y, w * 0.52, h * 0.4, '#405577');
      cylinder(x + w * 0.13, y, w * 0.74, h * 0.16, '#a8c5da');
      rr(x + w * 0.28, y + h * 0.19, w * 0.44, h * 0.12, 1, '#43e3fc');
      ctx.beginPath();
      ctx.moveTo(x + w / 2 - top / 2, y + h * 0.3);
      ctx.lineTo(x + w / 2 + top / 2, y + h * 0.3);
      ctx.lineTo(x + w, y + h);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      const g = ctx.createLinearGradient(x, 0, x + w, 0);
      g.addColorStop(0, '#223656');
      g.addColorStop(0.3, '#7899bd');
      g.addColorStop(0.7, '#384767');
      g.addColorStop(1, '#192a48');
      ctx.fillStyle = g;
      ctx.fill();
      ctx.strokeStyle = '#1d304c';
      ctx.lineWidth = 2;
      ctx.stroke();
      cylinder(x, y + h - 6, w, 6, '#7591af');
      cylinder(x + w * 0.19, y + h * 0.36, w * 0.62, h * 0.15, '#ff9342');
      if (look.flame) flame(x + w / 2, y + h, w * 0.8, look.flame * (b.kind === 'bigEngine' ? 1.6 : 1));
      break;
    }
    case 'boosters':
      cylinder(x, y + 14, w, h - 14, '#f7f4e9');
      ctx.save();
      ctx.translate(x, y);
      shape('M0 17 Q1 7 11 0 Q21 7 22 17Z', '#ff5142', '#203354');
      shape('M3 14 L9 6 L7 14Z', '#ffbe82');
      ctx.restore();
      cylinder(x, y + h - 22, w, 8, color);
      cylinder(x + 3, y + h - 4, w - 6, 8, '#465375');
      if (look.flame) flame(x + w / 2, y + h + 4, w, look.flame * 1.2);
      break;
    case 'frame':
      if (b.h === 10) {
        rr(x, y, w, h, 3, '#2d2b3a');
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, 3);
        ctx.clip();
        for (let i = -2; i < 10; i++) {
          ctx.beginPath();
          ctx.moveTo(x + i * 10, y + h);
          ctx.lineTo(x + i * 10 + 10, y);
          ctx.lineTo(x + i * 10 + 15, y);
          ctx.lineTo(x + i * 10 + 5, y + h);
          ctx.fillStyle = '#f4c542';
          ctx.fill();
        }
        ctx.restore();
      } else {
        cylinder(x + 3, y, w - 6, h, '#547295');
        for (const dx of [x + 8, x + w - 14]) cylinder(dx, y, 6, h, '#c4deee');
        rr(x + 18, y + 3, w - 36, h - 6, 5, '#192c4a');
        rr(x + 25, y + 11, 14, 4, 2, '#80eaff');
        rr(x + 30, y + 6, 4, 14, 2, '#80eaff');
      }
      break;
    case 'shield': {
      ctx.beginPath();
      ctx.ellipse(x + w / 2, y + 2, w / 2, h, 0, 0, Math.PI);
      ctx.fillStyle = look.glow ? `rgb(${120 + 135 * look.glow},${60 + 60 * look.glow},40)` : '#6b4a3a';
      ctx.fill();
      break;
    }
    case 'capsule': {
      ctx.save();
      ctx.translate(x, y);
      const ink = '#192e50';
      const shell = new Path2D('M0 61 Q1 32 17 10 Q32 -10 47 10 Q63 32 64 61Z');
      ctx.fillStyle = look.burnt ? '#917062' : '#fff9e7';
      ctx.fill(shell);
      ctx.save();
      ctx.clip(shell);
      shape('M39 0 Q55 33 46 62 H68 V0Z', '#bdd4e5');
      shape('M47 0 Q61 38 55 65 H68 V0Z', '#7699bc');
      shape('M0 18 Q32 8 64 18 V-3 H0Z', '#ff503f');
      shape('M18 11 Q24 1 32 3 L28 8Z', '#ffb676');
      ctx.restore();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2;
      ctx.stroke(shell);
      cylinder(-1, 56, 66, 8, '#fa4934');
      for (const dx of [6, 12, 52, 58]) circle(dx, 60, 1, '#ffcf76');
      circle(32, 36, 20, ink);
      circle(32, 36, 18, gradient(18, 36, '#efffff', '#7795b9'));
      circle(32, 36, 15.8, ink);
      circle(32, 36, 14.4, gradient(22, 28, '#114a86', '#49dcf6'));
      ctx.clip();
      for (const dx of [26, 34]) {
        rr(dx, 23, 5, 14, 3, '#fff6ea');
        rr(dx + 1.4, 25, 2.2, 9, 1, '#ff9b96');
      }
      oval(32, 42, 11.8, 10.5, '#fff6ea');
      for (const dx of [27.5, 36.5]) {
        oval(dx, 40, 1.55, clock % 4 < 0.13 ? 0.3 : 2, ink);
        circle(dx - 0.4, 39.4, 0.45, 'white');
        oval(32 + (dx - 32) * 1.75, 43, 2, 1.25, '#ffa8a1');
      }
      shape('M30 42 Q32 41 34 42 L32 44Z', '#be5460');
      shape('M18 34 L32 20 H26 L16 29Z M41 46 L49 38 V48Z', '#ffffff59');
      ctx.restore();
      if (look.glow) {
        ctx.globalAlpha = look.glow * 0.6;
        circle(x + w / 2, y + h, 46, '#ff6a2a');
        ctx.globalAlpha = 1;
      }
      break;
    }
    case 'chute':
      rr(x, y, w, h, 7, '#e0534a');
      rr(x + 4, y + 3, w - 8, 4, 2, '#ffffff77');
      break;
    case 'legs': {
      const out = look.legsOut ?? 1,
        side = x < 0 ? -1 : 1,
        top = { x: side < 0 ? x + w : x, y };
      const foot = { x: top.x + side * (6 + 16 * out), y: y + h - 4 + 10 * out };
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#7a7f8c';
      ctx.beginPath();
      ctx.moveTo(top.x, top.y + 4);
      ctx.lineTo(foot.x, foot.y);
      ctx.stroke();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#e2f5fc';
      ctx.stroke();
      circle(top.x, top.y + 4, 6, '#253858');
      circle(top.x, top.y + 4, 3, '#ffb247');
      cylinder(foot.x - 9, foot.y - 3, 18, 6, '#526686');
      break;
    }
  }
  if (count > 1) text('×' + count, x + w, y + h, 15);
}
function canopy(x: number, y: number, r: number, h: number) {
  ctx.save();
  ctx.translate(x, y);
  for (const dx of [-1, -0.38, 0.38, 1]) {
    ctx.strokeStyle = '#263453';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(dx * r, -h);
    ctx.stroke();
  }
  ctx.translate(0, -h);
  ctx.scale(r / 36, r / 36);
  shape(
    'M-36 2 A36 36 0 0 1 36 2 Q24 -6 13 2 Q0 -6 -13 2 Q-24 -6 -36 2Z',
    gradient(-34, 36, '#ff9455', '#e33144'),
    '#253453',
  );
  shape('M-31 -2 Q-26 -24 -7 -32 Q-20 -20 -20 -2Z M31 -2 Q26 -24 7 -32 Q20 -20 20 -2Z', '#fff2da');
  ctx.restore();
}
function flame(x: number, y: number, w: number, power: number) {
  const len = (76 + Math.sin(clock * 40) * 9) * power;
  const g = ctx.createLinearGradient(0, 0, 0, 1);
  g.addColorStop(0, '#fffcb3');
  g.addColorStop(0.32, '#ffb934');
  g.addColorStop(1, '#ff432000');
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(w, len);
  shape('M-.5 0 Q-.64 .35 0 1 Q.64 .35 .5 0Z', g);
  shape('M-.32 0 Q-.32 .24 0 .58 Q.32 .24 .32 0Z', '#ffffcf');
  ctx.restore();
}
function drawRocket(
  r: Rocket,
  x: number,
  y: number,
  s: number,
  look: Look = {},
  from = r.stages.length - 1,
  active = from,
) {
  const boxes = layout(r, from);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  // Bridge engines of different heights and support wide clusters.
  for (let stage = 0; stage <= from; stage++) {
    const engines = boxes.filter((b) => b.stage === stage && b.kind?.endsWith('Engine'));
    if (engines.length < 2) continue;
    const top = Math.min(...engines.map((b) => b.y));
    const span = engines.reduce((sum, b) => sum + b.w + 4, -4);
    cylinder(-span / 2 + 4, top - 3, span - 8, 6, '#526686');
    for (const b of engines) if (b.y > top) cylinder(b.x + b.w * 0.24, top, b.w * 0.52, b.y - top, '#819cbb');
  }
  const order = (b: Box) => (b.kind === 'boosters' ? 0 : b.kind === 'legs' ? 1 : 2);
  for (const b of boxes.slice().sort((a, c) => order(a) - order(c))) {
    const burning = b.stage === active && (b.kind === 'smallEngine' || b.kind === 'bigEngine' || b.kind === 'boosters');
    drawPart(b, stageColor(b.stage, r.stages.length), { ...look, flame: burning ? look.flame : 0 });
  }
  ctx.restore();
  return boxes;
}

function rocketHeight(r: Rocket) { return -Math.min(...layout(r).map((b) => b.y)); }

// ---------- part icons for the tray and hints ----------
type Tool = Kind | Extra | 'stage';
const tools: Tool[] = ['smallTank', 'bigTank', 'smallEngine', 'bigEngine', 'boosters', 'stage', 'legs', 'chute', 'shield'];
const toolNames: Record<Tool, string> = { smallTank: 'Small tank', bigTank: 'Big tank', smallEngine: 'Small engine', bigEngine: 'Big engine', boosters: 'Boosters', stage: 'New stage', legs: 'Legs', chute: 'Parachute', shield: 'Heat shield' };
function icon(t: Tool, x: number, y: number, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const c = '#f08a3c';
  if (t === 'stage') {
    drawPart({ x: -32, y: -30, w: 64, h: 22, stage: 0, kind: 'smallTank' }, '#35b3a8');
    drawPart({ x: -34, y: -5, w: 68, h: 10, stage: 0, kind: 'frame' }, c);
    drawPart({ x: -32, y: 8, w: 64, h: 22, stage: 0, kind: 'smallTank' }, c);
  } else if (t === 'boosters') {
    cylinder(-11, -38, 22, 50, '#d9d4c8');
    for (const side of [-1, 1]) drawPart({ x: side * 25 - 11, y: -40, w: 22, h: 78, stage: 0, kind: 'boosters' }, c);
  } else if (t === 'legs') {
    for (const side of [-1, 1]) drawPart({ x: side < 0 ? -36 : 12, y: -30, w: 24, h: 44, stage: 0, kind: 'legs' }, c);
    cylinder(-13,-38,26,24,'#aed2ef');
  } else if (t === 'chute') {
    canopy(0,30,34,38);
    cylinder(-9,26,18,12,'#b3cde5');
  } else if (t === 'shield') {
    drawPart({ x: -32, y: -42, w: 64, h: 64, stage: 0, kind: 'capsule' }, c);
    drawPart({ x: -38, y: 22, w: 76, h: 14, stage: 0, kind: 'shield' }, c, { glow: 0.8 });
  } else {
    const [w, h] = size[t];
    const k = t === 'smallEngine' || t === 'bigEngine' ? 1.5 : 1;
    ctx.scale(k, k);
    drawPart({ x: -w / 2, y: -h / 2, w, h, stage: 0, kind: t }, c);
  }
  ctx.restore();
}

// ---------- route strip ----------
function constellation(x: number, y: number) {
  circle(x, y, 21, '#14204c');
  star(x - 4, y - 2, 14, '#ffe184');
  star(x + 10, y - 9, 6);
  star(x + 7, y + 9, 5);
}
function panel(x: number, y: number, w: number, h: number, r: number) {
  rr(x, y + 5, w, h, r, '#0b1937aa');
  rr(x, y, w, h, r, gradient(y, h, '#80bfde', '#375f88'));
  rr(x + 2, y + 2, w - 4, h - 4, r - 2, gradient(y, h, '#263f68', '#122448'));
}

const strip = { x0: 510, x1: 1110, y: 63 };
function legX(d: number) { return strip.x0 + ((strip.x1 - strip.x0) * d) / mission().legs.length; }
function nodeIcon(i: number, x: number, y: number) {
  const m = mission();
  if (i === 0) { planet('earth', x, y, 19); return; }
  const leg = m.legs[i - 1]!;
  if (leg.landing) { ctx.fillStyle = '#4b4f5c'; ctx.fillRect(x - 2, y - 20, 4, 36); ctx.beginPath(); ctx.moveTo(x + 2, y - 20); ctx.lineTo(x + 24, y - 12); ctx.lineTo(x + 2, y - 4); ctx.fillStyle = '#e0534a'; ctx.fill(); rr(x - 14, y + 14, 28, 6, 3, leg.place === 'mars' ? '#cf6a3e' : '#b9bdc6'); }
  else if (leg.place === 'space') planet(m.id === 'mars' ? 'mars' : 'moon', x, y, 17);
  else if (leg.name === 'Space') constellation(x,y);
  else { planet('earth', x, y, 14); ctx.strokeStyle = '#fff3a8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, y, 25, 8, -0.3, 0, Math.PI * 2); ctx.stroke(); }
}
function drawStrip(res: Result) {
  const m = mission(), n = m.legs.length;
  panel(452,20,718,88,28);
  ctx.lineWidth = 6; ctx.setLineDash([2, 12]); ctx.lineCap = 'round'; ctx.strokeStyle = '#ffffff66';
  ctx.beginPath(); ctx.moveTo(legX(0), strip.y); ctx.lineTo(legX(n), strip.y); ctx.stroke(); ctx.setLineDash([]);
  for (const s of res.segments) {
    if (s.to <= s.from) continue;
    ctx.lineWidth = 14; ctx.strokeStyle = stageColor(s.stage, rocket.stages.length);
    ctx.beginPath(); ctx.moveTo(legX(s.from), strip.y); ctx.lineTo(legX(s.to), strip.y); ctx.stroke();
  }
  for (let i = 0; i <= n; i++) nodeIcon(i, legX(i), strip.y);
  const x = legX(Math.min(n, res.reach));
  if (flight && !flight.end) {
    circle(x,strip.y,6,"white");
  } else if (res.fail) {
    circle(x, strip.y + 23, 15, '#e0534a');
    text('!', x, strip.y + 23, 20);
  } else {
    const pulse = 1 + Math.sin(clock * 6) * 0.08;
    ctx.save(); ctx.translate(legX(n), strip.y); ctx.scale(pulse, pulse); text('★', 25, -19, 26, '#ffd84a'); ctx.restore();
  }
}

// ---------- build screen ----------
const pad = { x: 340, y: 673 };
let rocketBoxes: Box[] = [];
let rocketScale = 1;
const tile = (i: number) => ({ x: 770 + (i % 3) * 150, y: 225 + Math.floor(i / 3) * 140 });
const missionButton = (i: number) => ({ x: 82 + i * 96, y: 64 });
const launchButton = { x: 920, y: 668, w: 300, h: 86 };

function stageButtonX() {
  return pad.x - Math.max(112, 38 + rocketScale * Math.max(...rocketBoxes.map((b) => b.x + b.w)));
}
function drawBuild() {
  sky(0);
  cloud(500 + Math.sin(clock * 0.13) * 30, 250, 0.72);
  cloud(25 + Math.sin(clock * 0.17) * 25, 310, 0.7);
  spaceport(pad.x, pad.y - 8);

  const height = rocketHeight(rocket);
  rocketScale = Math.min(3.2, 473 / height, 195 / Math.max(...layout(rocket).map((b) => Math.abs(b.x + b.w))));
  const wob = Math.max(0, 1 - (clock - bump) * 5);
  const s = rocketScale * (1 + wob * 0.04);
  rocketBoxes = drawRocket(rocket, pad.x, pad.y - 8, s, { legsOut: 1 });
  // Selected stage: a soft glow and the burn-order bubbles.
  for (let i = 0; i < rocket.stages.length; i++) {
    const bs = rocketBoxes.filter(
      (b) => b.stage === i && b.kind !== 'boosters' && b.kind !== 'legs' && b.kind !== 'chute',
    );
    if (!bs.length) continue;
    const top = Math.min(...bs.map((b) => b.y)),
      bottom = Math.max(...bs.map((b) => b.y + b.h));
    const y = pad.y - 8 + ((top + bottom) / 2) * s;
    const x = stageButtonX();
    if (i === selected && rocket.stages.length > 1) {
      ctx.strokeStyle = '#fff3a8';
      ctx.lineWidth = 4;
      ctx.setLineDash([10, 8]);
      const half = pad.x - x - 27;
      ctx.strokeRect(pad.x - half, pad.y - 8 + top * s - 6, half * 2, (bottom - top) * s + 12);
      ctx.setLineDash([]);
    }
    if (rocket.stages.length > 1) {
      circle(x, y, 24, stageColor(i, rocket.stages.length));
      text(String(rocket.stages.length - i), x, y + 1, 24);
    }
  }
  drawStrip(result);
  panel(30, 20, 396, 88, 28);
  missions.forEach((m, i) => {
    const { x, y } = missionButton(i);
    circle(x, y, 34, i === missionIndex ? '#ffcd52' : '#15274b');
    circle(x, y, 29, '#14204c');
    if (m.id === 'space') constellation(x, y);
    else if (m.id === 'orbit') {
      planet('earth', x, y, 15);
      ctx.strokeStyle = '#fff3a8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(x, y, 25, 8, -0.3, 0, Math.PI * 2);
      ctx.stroke();
    } else planet(m.id as 'moon' | 'mars', x, y, 22);
    if (save.done.includes(m.id)) text('★', x + 24, y + 22, 22, '#ffd84a');
  });
  text(mission().name, 340, 144, 30, '#fff8dc');
  panel(678, 139, 484, 457, 34);
  tools.forEach((t, i) => {
    const { x, y } = tile(i);
    const active = t === 'legs' || t === 'chute' || t === 'shield' ? rocket.extras.includes(t) : false;
    rr(x - 67, y - 59, 134, 126, 20, '#081736');
    rr(x - 67, y - 59, 134, 122, 20, active ? '#e79231' : '#94b7d0');
    rr(x - 67, y - 59, 134, 116, 20, active ? '#ffda63' : gradient(y - 59, 116, '#ffffff', '#d5edfa'));
    oval(x, y + 23, 31, 5, '#5279ab33');
    icon(t, x, y - 15, 0.87);
    ctx.font = '800 16px ui-rounded, system-ui, sans-serif';
    ctx.fillStyle = '#1d3454';
    ctx.textAlign = 'center';
    ctx.fillText(toolNames[t], x, y + 39);
    if (active) text('✓', x + 48, y - 38, 24, '#11685d');
  });
  const ready = !result.fail;
  const { x, y, w, h } = launchButton;
  if (ready) {
    ctx.globalAlpha = 0.35 + 0.25 * Math.sin(clock * 5);
    rr(x - w / 2 - 12, y - h / 2 - 12, w + 24, h + 24, 60, '#fff6a0');
    ctx.globalAlpha = 1;
  }
  rr(x - w / 2, y - h / 2 + 8, w, h, 45, '#93243c');
  rr(x - w / 2, y - h / 2, w, h, 45, gradient(y - h / 2, h, '#ffb05b', '#ff563b', '#ed3046'));
  rr(x - w / 2 + 30, y - h / 2 + 8, w - 60, 4, 2, '#ffffff66');
  text('Launch!', x, y + 2, 38);
  panel(pad.x + 175, pad.y - 70, 110, 46, 23);
  text('Clear', pad.x + 230, pad.y - 47, 20);
}

function buildTap(p: { x: number; y: number }) {
  const near = (x: number, y: number, w: number, h: number) => Math.abs(p.x - x) < w && Math.abs(p.y - y) < h;
  for (let i = 0; i < missions.length; i++) {
    const b = missionButton(i);
    if (near(b.x, b.y, 36, 36)) { if (i !== missionIndex) { pickMission(i); sfx.tap(); } return; }
  }
  if (near(launchButton.x, launchButton.y, launchButton.w / 2, launchButton.h / 2)) return launch();
  if (near(pad.x + 230, pad.y - 47, 60, 28)) { rocket = starter(); selected = 0; changed(); sfx.unplop(); return; }
  for (let i = 0; i < tools.length; i++) {
    const t = tile(i);
    if (near(t.x, t.y, 66, 60)) return addTool(tools[i]!);
  }
  // Burn-order bubbles select a stage.
  for (let i = 0; i < rocket.stages.length; i++) {
    const bs = rocketBoxes.filter((b) => b.stage === i && b.kind !== 'boosters' && b.kind !== 'legs' && b.kind !== 'chute');
    if (!bs.length) continue;
    const mid = pad.y - 8 + ((Math.min(...bs.map((b) => b.y)) + Math.max(...bs.map((b) => b.y + b.h))) / 2) * rocketScale;
    if (near(stageButtonX(), mid, 32, 32)) { selected = i; sfx.tap(); bump = clock; return; }
  }
  // Tapping a part takes it off; tapping an empty stage frame removes the stage.
  const local = { x: (p.x - pad.x) / rocketScale, y: (p.y - pad.y + 8) / rocketScale };
  const hit = rocketBoxes.slice().reverse().find((b) => local.x > b.x - 6 && local.x < b.x + b.w + 6 && local.y > b.y - 4 && local.y < b.y + b.h + 4);
  if (!hit) return;
  selected = hit.stage;
  if (hit.kind === 'capsule') { sfx.tap(); bump = clock; return; }
  if (hit.kind === 'legs' || hit.kind === 'chute' || hit.kind === 'shield') rocket.extras = rocket.extras.filter((x) => x !== hit.kind);
  else if (hit.kind === 'frame') {
    if (rocket.stages[hit.stage]!.parts.length || rocket.stages.length === 1) { sfx.tap(); bump = clock; return; }
    rocket.stages.splice(hit.stage, 1);
    selected = Math.min(selected, rocket.stages.length - 1);
  } else if (hit.index !== undefined) rocket.stages[hit.stage]!.parts.splice(hit.index, 1);
  sfx.unplop();
  changed();
}

function addTool(t: Tool) {
  if (t === 'legs' || t === 'chute' || t === 'shield') {
    if (rocket.extras.includes(t)) rocket.extras = rocket.extras.filter((x) => x !== t);
    else rocket.extras.push(t);
    sfx.plop(); changed(); return;
  }
  if (t === 'stage') {
    if (rocket.stages.length >= 4) { sfx.boing(); return; }
    rocket.stages.push({ parts: [] });
    selected = rocket.stages.length - 1;
    sfx.clack(); changed(); return;
  }
  const s = rocket.stages[selected]!;
  const count = (k: Kind[]) => s.parts.filter((x) => k.includes(x)).length;
  const full = t === 'boosters' ? count(['boosters']) >= 2 : t.endsWith('Engine') ? count(['smallEngine', 'bigEngine']) >= 4 : count(['smallTank', 'bigTank']) >= 6;
  if (full) { sfx.boing(); bump = clock; return; }
  s.parts.push(t);
  sfx.plop(s.parts.length);
  changed();
}

// ---------- flight ----------
const legTime = { earth: 3.6, space: 2.8, moon: 3.2, mars: 3.2 } as const;
interface Debris { stage: number; x: number; y: number; vx: number; vy: number; spin: number; angle: number }
interface Flight { res: Result; d: number; t: number; end?: number; debris: Debris[]; gone: number; outcome?: string | undefined; hint?: Tool | undefined; heard: Set<string> }
let flight: Flight | undefined;

function launch() {
  sfx.unlock();
  flight = { res: fly(rocket, mission()), d: 0, t: 0, debris: [], gone: rocket.stages.length, heard: new Set() };
  if (flight.res.fail === 'heavy') { sfx.rumble(1.6); sfx.fart(1.2); }
  else { sfx.rumble(2.2); sfx.whoosh(0.3); }
}

function failHint(res: Result): Tool {
  switch (res.fail) {
    case 'heavy': return rocket.stages.at(-1)!.parts.some((k) => k === 'bigEngine') ? 'boosters' : 'bigEngine';
    case 'burn': return 'shield';
    case 'legs': return 'legs';
    case 'weak': return 'smallEngine';
    default: {
      const tanks = rocket.stages.flatMap((s) => s.parts).filter((k) => k.endsWith('Tank')).length;
      return tanks >= 2 && rocket.stages.length < 3 ? 'stage' : 'bigTank';
    }
  }
}

function activeStage(d: number) {
  const seg = flight!.res.segments.find((s) => d >= s.from && d < s.to) ?? flight!.res.segments.at(-1);
  return seg?.stage ?? rocket.stages.length - 1;
}

function stepFlight(dt: number) {
  const f = flight!;
  f.t += dt;
  const target = f.res.fail === 'heavy' ? 0 : f.res.reach;
  if (f.d < target) {
    const leg = mission().legs[Math.min(Math.floor(f.d), mission().legs.length - 1)]!;
    f.d = Math.min(target, f.d + dt / legTime[leg.place]);
    // Drop spent stages as their segment ends.
    const keep = activeStage(f.d);
    while (f.gone - 1 > keep) {
      f.gone--;
      f.debris.push({ stage: f.gone, x: 0, y: 0, vx: (Math.random() - 0.5) * 80, vy: 60, spin: (Math.random() - 0.5) * 2, angle: 0 });
      sfx.clack(); sfx.pop(0.05);
    }
  } else if (f.end === undefined) {
    f.end = f.t;
    outcomeSounds(f);
  }
  for (const b of f.debris) { b.vy += 300 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.angle += b.spin * dt; }
}

function outcomeSounds(f: Flight) {
  const res = f.res;
  f.hint = res.fail ? failHint(res) : undefined;
  switch (res.fail) {
    case undefined:
      sfx.fanfare(0.2);
      if (!save.done.includes(mission().id)) { save.done.push(mission().id); store(); }
      f.outcome = { space: 'Space!', orbit: 'Around the Earth!', moon: 'On the Moon!', mars: 'On Mars!' }[mission().id];
      break;
    case 'heavy': f.outcome = 'Too heavy!'; break;
    case 'fuel': sfx.sputter(); sfx.slide(0.7); f.outcome = 'Out of fuel!'; break;
    case 'burn': sfx.sizzle(); sfx.pop(1.5); f.outcome = 'Too hot!'; break;
    case 'weak': sfx.clunk(0.8); sfx.fart(1.1); f.outcome = 'Crash!'; break;
    case 'legs': sfx.boing(0.3); sfx.clunk(0.75); f.outcome = 'Tipped over!'; break;
  }
}

function drawFlight() {
  const f = flight!, m = mission(), res = f.res;
  const legs = m.legs, n = legs.length;
  const legIndex = Math.min(Math.floor(f.d), n - 1);
  const leg = legs[legIndex]!;
  const p = Math.min(1, f.d - legIndex);
  const since = f.end === undefined ? 0 : f.t - f.end;
  const active = activeStage(Math.min(f.d, res.reach - 1e-6));
  const burning = f.end === undefined;
  const s = Math.min(1.85, 315 / rocketHeight(rocket));

  if (res.fail === 'heavy') {
    // Engines strain, the rocket squats and sags, then gives up with a fart.
    sky(0); spaceport(600,pad.y+22);
    const shake = f.t < 1.4 ? Math.sin(f.t * 70) * 4 : 0;
    const squash = f.t < 1.4 ? 1 : Math.max(0.88, 1 - (f.t - 1.4) * 0.3);

    for (let i = 0; i < 8; i++) {
      const a = f.t * 2 + i, r = 30 + ((f.t * 60 + i * 20) % 90);
      ctx.globalAlpha = f.t < 2.6 ? 0.5 : Math.max(0, 0.5 - (f.t - 2.6));
      circle(600 + Math.cos(a) * r * 1.6, pad.y + 10 - Math.abs(Math.sin(a)) * 30, 22 + (i % 3) * 8, i % 2 ? '#d8d3c8' : '#efebe4');
    }
    ctx.globalAlpha = 1;
    ctx.save(); ctx.translate(600 + shake, pad.y + 22); ctx.scale(1 / squash ** 0.5, squash);
    drawRocket(rocket, 0, 0, s, { flame: f.t < 1.4 ? 0.5 + Math.random() * 0.3 : 0, legsOut: 1 });
    ctx.restore();
    if (f.t > 1.3 && f.t < 2.6) { ctx.globalAlpha = 1 - (f.t - 1.3) / 1.3; circle(600 - 40 - (f.t - 1.3) * 120, pad.y + 10, 30 + (f.t - 1.3) * 40, '#b8a24a'); ctx.globalAlpha = 1; }
  } else if (leg.place === 'earth') {
    const dark = Math.min(1, f.d * (m.id === 'space' ? 1 : 0.95));
    sky(dark);
    const rise = (legIndex === 0 ? p : 1) ** 1.6 * 2400;
    for (let i = 0; i < 6; i++) cloud(((i * 337) % 1200) + 40, 520 - i * 380 + rise * 0.9, 1);
    if(rise<660) spaceport(600,pad.y+22+rise);
    if(dark>.65) planet('earth',600,1910-(dark-.65)*760,1080);
    const fall = res.fail === 'fuel' && since > 0 ? Math.min(1, since / 2.4) : 0;
    const y = pad.y + 22 - Math.min(1, f.d * 3) * 245 + fall * fall * 900;
    if (fall && since > 1.2) {
      // The capsule always floats home under a parachute.
      const cy = 260 + (since - 1.2) * 60;
      canopy(600,cy-30,52,60);
      drawPart({ x: -32 + 600, y: cy - 34, w: 64, h: 64, stage: 0, kind: 'capsule' }, '#fff');
    } else drawRocket(rocket, 600, y, s, { flame: burning ? 1 : 0, legsOut: 0 }, f.gone - 1, active);
  } else if (leg.place === 'space') {
    sky(1);
    const target = m.id === 'mars' ? 'mars' : 'moon';
    planet('earth', 200 - p * 160, 560 + p * 120, 150 - p * 70);
    planet(target, 1050 + (1 - p) * 120, 170, 40 + p * 120);
    const drift = res.fail === 'fuel' && since > 0 ? Math.min(60, since * 25) : 0;
    ctx.save(); ctx.translate(300 + p * 560 + drift, 430 - p * 170); ctx.rotate(Math.PI / 2 - 0.3);
    drawRocket(rocket, 0, 0, s * 0.8, { flame: burning && p < 0.35 ? 1 : 0, legsOut: 0 }, f.gone - 1, active);
    ctx.restore();
  } else {
    // Landing on the Moon or Mars.
    const kind = leg.place as 'moon' | 'mars';
    if (kind === 'mars') {
      const g = ctx.createLinearGradient(0, -400, 0, H);
      g.addColorStop(0,'#2c214d'); g.addColorStop(.4,'#a64454'); g.addColorStop(.72,'#ffb667');g.addColorStop(1,'#ffdeb4');
      ctx.fillStyle = g; ctx.fillRect(-1000, -600, 3200, 2000);
    } else sky(1);
    const ground = 540;
    surface(kind, ground);
    const crash = res.fail === 'weak' || (res.fail === 'fuel' && f.end !== undefined);
    const descent = f.end === undefined ? p : res.fail === 'burn' ? p : 1;
    let y = 230 + descent * (ground - 230);
    if (res.fail === 'burn') y = 230 + Math.min(1, since / 1.5) * 200;
    const hot = kind === 'mars' ? Math.max(0, 1 - Math.abs(descent - 0.25) * 4) + (res.fail === 'burn' ? Math.min(1, since) : 0) : 0;
    const chuteOpen = kind === 'mars' && rocket.extras.includes('chute') && descent > 0.4 && res.fail !== 'burn';
    let tilt = 0;
    if (res.fail === 'legs' && since > 0.3) tilt = Math.min(Math.PI / 2.2, (since - 0.3) ** 2 * 4);
    if (crash && since > 0) y = ground;
    ctx.save(); ctx.translate(600, y); ctx.rotate(tilt);
    if (chuteOpen && !(crash && since > 0)) {
      ctx.strokeStyle = '#6b4a3a'; ctx.lineWidth = 2;
      const top = -rocketHeight({ ...rocket, stages: rocket.stages.slice(0, f.gone) }) * s;
      canopy(0,top,70,120);
    }
    if (!(res.fail === 'burn' && since > 1.6) && !(crash && since > 0.15))
      drawRocket(rocket, 0, 0, s, { flame: burning && descent > (kind === 'mars' ? 0.75 : 0.2) ? 0.8 : 0, legsOut: Math.max(0, (descent - 0.7) / 0.3), glow: hot, burnt: res.fail === 'burn' && since > 0.6 }, f.gone - 1, active);
    ctx.restore();
    if ((crash && since > 0) || (res.fail === 'burn' && since > 1.5)) {
      const k = Math.min(1, since * 2);
      for (let i = 0; i < 9; i++) { ctx.globalAlpha = 0.8 * (1 - Math.min(1, since / 3)); circle(600 + Math.cos(i * 0.7) * 90 * k, (res.fail === 'burn' ? y : ground) - Math.abs(Math.sin(i * 1.3)) * 70 * k, 30, kind === 'mars' ? '#b9694a' : '#d5d7dd'); }
      ctx.globalAlpha = 1;
    }
    if (!res.fail && since > 0.4) {
      // Plant the flag.
      const h = Math.min(1, (since - 0.4) * 2) * 90;
      ctx.fillStyle = '#4b4f5c'; ctx.fillRect(700, ground + 20 - h, 5, h);
      ctx.beginPath(); ctx.moveTo(705, ground + 20 - h); ctx.lineTo(760, ground + 32 - h); ctx.lineTo(705, ground + 46 - h); ctx.fillStyle = '#ffd84a'; ctx.fill();
    }
  }
  if (res.fail !== 'heavy' && leg.place === 'earth' && !res.fail && f.end !== undefined && m.id === 'orbit') {
    // A lap around the planet.
    ctx.globalAlpha = Math.min(1, since * 2); sky(1); ctx.globalAlpha = 1;
    planet('earth', 450, 420, 140);
    const a = since * 1.6 - Math.PI / 2;
    ctx.strokeStyle = '#fff3a855'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(450, 420, 230, 230, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.save(); ctx.translate(450 + Math.cos(a) * 230, 420 + Math.sin(a) * 230); ctx.rotate(a + Math.PI);
    drawRocket(rocket, 0, 0, s * 0.5, {}, f.gone - 1, -1);
    ctx.restore();
  }
  for (const b of f.debris) {
    ctx.save(); ctx.translate(600 + b.x, 380 + b.y); ctx.rotate(b.angle);
    const only: Rocket = { stages: rocket.stages.map((st, i) => (i === b.stage ? st : { parts: [] })), extras: [] };
    const boxes = layout(only).filter((x) => x.stage === b.stage);
    const top = Math.min(...boxes.map((x) => x.y));
    ctx.translate(0, -top / 2 * s);
    ctx.scale(s, s);
    for (const x of boxes) drawPart({ ...x, y: x.y - (boxes[0]?.y ?? 0) - top / 2 }, stageColor(b.stage, rocket.stages.length));
    ctx.restore();
  }
  // Route progress along the top.
  drawStrip({ ...res, reach: Math.min(f.d, res.reach), segments: res.segments.map((sg) => ({ ...sg, to: Math.min(sg.to, f.d) })) });
  if (f.end !== undefined && f.t - f.end > 0.9) drawOutcome(f);
}

const againButton = { x: 830, y: 680 }, nextButton = { x: 1060, y: 680 }, panelX = 930;
function drawOutcome(f: Flight) {
  const win = !f.res.fail;
  panel(panelX-228,190,456,win?120:280,36);
  text(f.outcome ?? '', panelX, 250, (f.outcome?.length ?? 0) > 12 ? 37 : 48, win ? '#ffd84a' : '#fff8dc');
  if (f.hint) {
    rr(panelX - 110, 310, 220, 130, 30, '#d5edfa');
    text('+', panelX - 70, 375, 52, '#1d3454');
    icon(f.hint, panelX + 25, 370, 0.95);
  }
  const button = (label: string, x: number, y: number, color: string) => {
    rr(x - 110, y - 38 + 7, 220, 76, 38, '#00000044');
    rr(x - 110, y - 38, 220, 76, 38, color);
    text(label, x, y + 2, 30);
  };
  const next = win && missionIndex < missions.length - 1;
  button('↻ Build', next ? againButton.x : panelX, againButton.y, '#f0a63c');
  if (next) button('Next ›', nextButton.x, nextButton.y, '#43b36f');
}
function flightTap(p: { x: number; y: number }) {
  const f = flight!;
  if (f.end === undefined || f.t - f.end < 0.9) return;
  const near = (x: number, y: number) => Math.abs(p.x - x) < 115 && Math.abs(p.y - y) < 44;
  const next = !f.res.fail && missionIndex < missions.length - 1;
  if (near(next ? againButton.x : panelX, againButton.y)) { flight = undefined; sfx.tap(); }
  else if (next && near(nextButton.x, nextButton.y)) { flight = undefined; pickMission(missionIndex + 1); sfx.tap(); }
}

// ---------- loop and input ----------
canvas.addEventListener('pointerdown', (e) => {
  if (!e.isPrimary) return;
  sfx.unlock();
  const p = { x: (e.clientX - ox) / scale, y: (e.clientY - oy) / scale };
  if (flight) flightTap(p);
  else buildTap(p);
});
document.addEventListener('contextmenu', (e) => e.preventDefault());

let last = performance.now();
function frame(now: number) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  clock += dt;
  const dpr = Math.min(2, devicePixelRatio);
  if (canvas.width !== Math.round(innerWidth * dpr) || canvas.height !== Math.round(innerHeight * dpr)) {
    canvas.width = Math.round(innerWidth * dpr);
    canvas.height = Math.round(innerHeight * dpr);
  }
  scale = Math.min(innerWidth / W, innerHeight / H);
  ox = (innerWidth - W * scale) / 2;
  oy = (innerHeight - H * scale) / 2;
  ctx.setTransform(scale * dpr, 0, 0, scale * dpr, ox * dpr, oy * dpr);
  if (flight) { stepFlight(dt); drawFlight(); }
  else drawBuild();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

declare global { interface Window { rocketLab?: unknown } }
// Lets browser checks drive the game without pixel hunting.
window.rocketLab = { get rocket() { return rocket; }, get result() { return result; }, set: (r: Rocket) => { rocket = structuredClone(r); selected = r.stages.length - 1; changed(); }, launch, mission: pickMission, fail: (): Fail | undefined => result.fail };
