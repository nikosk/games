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
  ctx.lineWidth = size * 0.22;
  ctx.strokeStyle = '#26203f';
  ctx.strokeText(s, x, y);
  ctx.fillStyle = color;
  ctx.fillText(s, x, y);
}
function shade(color: string, amount: number) {
  const n = parseInt(color.slice(1), 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(amount < 0 ? v * (1 + amount) : v + (255 - v) * amount)));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}
function cylinder(x: number, y: number, w: number, h: number, color: string) {
  const g = ctx.createLinearGradient(x, 0, x + w, 0);
  g.addColorStop(0, shade(color, -0.25));
  g.addColorStop(0.35, shade(color, 0.35));
  g.addColorStop(1, shade(color, -0.35));
  rr(x, y, w, h, 8, g);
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
      rr(x, y + 4, w, 5, 2, '#ffffff55');
      rr(x, y + h - 9, w, 5, 2, '#00000022');
      if (b.kind === 'bigTank') { circle(x + w / 2, y + h / 2, 9, '#ffffffaa'); text('⚡', x + w / 2, y + h / 2 + 1, 12, '#f8c84a'); }
      break;
    case 'smallEngine':
    case 'bigEngine': {
      const top = w * 0.42;
      rr(x + w / 2 - top / 2, y, top, h * 0.32, 3, '#6e7280');
      ctx.beginPath();
      ctx.moveTo(x + w / 2 - top / 2, y + h * 0.3);
      ctx.lineTo(x + w / 2 + top / 2, y + h * 0.3);
      ctx.lineTo(x + w, y + h);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      const g = ctx.createLinearGradient(x, 0, x + w, 0);
      g.addColorStop(0, '#4b4f5c'); g.addColorStop(0.4, '#b9bdc8'); g.addColorStop(1, '#3d404b');
      ctx.fillStyle = g;
      ctx.fill();
      if (look.flame) flame(x + w / 2, y + h, w * 0.8, look.flame * (b.kind === 'bigEngine' ? 1.6 : 1));
      break;
    }
    case 'boosters':
      cylinder(x, y, w, h, '#f2ede2');
      ctx.beginPath();
      ctx.moveTo(x, y + 14); ctx.quadraticCurveTo(x + w / 2, y - 14, x + w, y + 14);
      ctx.fillStyle = '#e0534a'; ctx.fill();
      rr(x, y + h - 22, w, 8, 2, color);
      rr(x + 3, y + h - 4, w - 6, 8, 2, '#4b4f5c');
      if (look.flame) flame(x + w / 2, y + h + 4, w, look.flame * 1.2);
      break;
    case 'frame':
      if (b.h === 10) {
        rr(x, y, w, h, 3, '#2d2b3a');
        ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 3); ctx.clip();
        for (let i = -2; i < 10; i++) { ctx.beginPath(); ctx.moveTo(x + i * 10, y + h); ctx.lineTo(x + i * 10 + 10, y); ctx.lineTo(x + i * 10 + 15, y); ctx.lineTo(x + i * 10 + 5, y + h); ctx.fillStyle = '#f4c542'; ctx.fill(); }
        ctx.restore();
      } else {
        ctx.setLineDash([6, 5]); ctx.lineWidth = 3; ctx.strokeStyle = shade(color, 0.3);
        ctx.strokeRect(x + 2, y + 2, w - 4, h - 4); ctx.setLineDash([]);
      }
      break;
    case 'shield': {
      ctx.beginPath(); ctx.ellipse(x + w / 2, y + 2, w / 2, h, 0, 0, Math.PI); ctx.fillStyle = look.glow ? `rgb(${120 + 135 * look.glow},${60 + 60 * look.glow},40)` : '#6b4a3a'; ctx.fill();
      break;
    }
    case 'capsule': {
      ctx.beginPath();
      ctx.moveTo(x, y + h); ctx.lineTo(x + 10, y + 22); ctx.quadraticCurveTo(x + w / 2, y - 12, x + w - 10, y + 22); ctx.lineTo(x + w, y + h); ctx.closePath();
      const g = ctx.createLinearGradient(x, 0, x + w, 0);
      const base = look.burnt ? '#55463f' : '#f4f1ea';
      g.addColorStop(0, shade(base, -0.2)); g.addColorStop(0.4, base); g.addColorStop(1, shade(base, -0.3));
      ctx.fillStyle = g; ctx.fill();
      rr(x + 4, y + h - 10, w - 8, 6, 3, '#e0534a');
      circle(x + w / 2, y + 36, 14, '#2f4f7a');
      // Bunny astronaut in the window.
      ctx.save(); ctx.beginPath(); ctx.arc(x + w / 2, y + 36, 12, 0, Math.PI * 2); ctx.clip();
      rr(x + w / 2 - 6, y + 18, 4, 12, 2, '#f7e9dc'); rr(x + w / 2 + 2, y + 18, 4, 12, 2, '#f7e9dc');
      circle(x + w / 2, y + 40, 9, '#f7e9dc');
      circle(x + w / 2 - 3, y + 39, 1.4, '#26203f'); circle(x + w / 2 + 3, y + 39, 1.4, '#26203f');
      circle(x + w / 2, y + 42, 1.3, '#e8796f');
      ctx.restore();
      ctx.lineWidth = 3; ctx.strokeStyle = '#c7ccd6'; ctx.beginPath(); ctx.arc(x + w / 2, y + 36, 14, 0, Math.PI * 2); ctx.stroke();
      if (look.glow) { ctx.globalAlpha = look.glow * 0.6; circle(x + w / 2, y + h, 46, '#ff6a2a'); ctx.globalAlpha = 1; }
      break;
    }
    case 'chute':
      rr(x, y, w, h, 7, '#e0534a'); rr(x + 4, y + 3, w - 8, 4, 2, '#ffffff77');
      break;
    case 'legs': {
      const out = look.legsOut ?? 1, side = x < 0 ? -1 : 1, top = { x: side < 0 ? x + w : x, y };
      const foot = { x: top.x + side * (6 + 16 * out), y: y + h - 4 + 10 * out };
      ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.strokeStyle = '#7a7f8c';
      ctx.beginPath(); ctx.moveTo(top.x, top.y + 4); ctx.lineTo(foot.x, foot.y); ctx.stroke();
      rr(foot.x - 9, foot.y - 2, 18, 6, 3, '#4b4f5c');
      break;
    }
  }
  if (count > 1) text('×' + count, x + w, y + h, 15);
}
function flame(x: number, y: number, w: number, power: number) {
  const len = (26 + Math.sin(clock * 40) * 5) * power;
  const g = ctx.createLinearGradient(0, y, 0, y + len);
  g.addColorStop(0, '#fff6c4'); g.addColorStop(0.3, '#ffc23a'); g.addColorStop(1, '#ff5a2a00');
  ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y + len * 1.4, x + w / 2, y); ctx.fillStyle = g; ctx.fill();
}
function drawRocket(r: Rocket, x: number, y: number, s: number, look: Look = {}, from = r.stages.length - 1, active = from) {
  const boxes = layout(r, from);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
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
    rr(-14, -38, 28, 24, 6, '#c9ccd4');
  } else if (t === 'chute') {
    ctx.beginPath(); ctx.arc(0, -8, 34, Math.PI, 0); ctx.fillStyle = '#e0534a'; ctx.fill();
    ctx.beginPath(); ctx.arc(0, -8, 34, Math.PI, Math.PI * 1.33); ctx.lineTo(0, -8); ctx.fillStyle = '#f4f1ea'; ctx.fill();
    ctx.beginPath(); ctx.arc(0, -8, 34, Math.PI * 1.66, 0); ctx.lineTo(0, -8); ctx.fillStyle = '#f4f1ea'; ctx.fill();
    ctx.strokeStyle = '#6b4a3a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-34, -8); ctx.lineTo(0, 30); ctx.lineTo(34, -8); ctx.stroke();
    rr(-9, 26, 18, 12, 4, '#c9ccd4');
  } else if (t === 'shield') {
    drawPart({ x: -32, y: -42, w: 64, h: 64, stage: 0, kind: 'capsule' }, c, { glow: 0.7 });
    drawPart({ x: -38, y: 22, w: 76, h: 14, stage: 0, kind: 'shield' }, c, { glow: 0.8 });
  } else {
    const [w, h] = size[t];
    const k = t === 'smallEngine' || t === 'bigEngine' ? 1.5 : 1;
    ctx.scale(k, k);
    drawPart({ x: -w / 2, y: -h / 2, w, h, stage: 0, kind: t }, c);
  }
  ctx.restore();
}

// ---------- backgrounds ----------
const stars = Array.from({ length: 140 }, (_, i) => ({ x: (Math.sin(i * 91.7) * 0.5 + 0.5) * 2600 - 700, y: (Math.sin(i * 47.3 + 1) * 0.5 + 0.5) * 1500 - 400, r: 1 + ((i * 7) % 3) }));
function sky(dark: number) {
  const g = ctx.createLinearGradient(0, -400, 0, H + 400);
  const mix = (a: number[], b: number[]) => `rgb(${a.map((v, i) => Math.round(v + (b[i]! - v) * dark)).join(',')})`;
  g.addColorStop(0, mix([92, 168, 236], [10, 14, 40]));
  g.addColorStop(1, mix([196, 232, 250], [27, 31, 72]));
  ctx.fillStyle = g;
  ctx.fillRect(-1000, -600, 3200, 2000);
  if (dark > 0.3) {
    ctx.globalAlpha = Math.min(1, (dark - 0.3) * 1.6);
    for (const s of stars) circle(s.x, s.y, s.r, '#fff8dc');
    ctx.globalAlpha = 1;
  }
}
function hills(groundY: number) {
  ctx.fillStyle = '#7fc78a';
  ctx.beginPath(); ctx.moveTo(-1000, groundY - 30);
  for (let x = -1000; x <= 2200; x += 100) ctx.quadraticCurveTo(x + 50, groundY - 80 - 30 * Math.sin(x * 0.01), x + 100, groundY - 30);
  ctx.lineTo(2200, groundY + 1500); ctx.lineTo(-1000, groundY + 1500); ctx.fill();
  rr(-1000, groundY, 3200, 1500, 0, '#5fae6c');
}
function cloud(x: number, y: number, s: number) {
  ctx.globalAlpha = 0.9;
  for (const [dx, dy, r] of [[-40, 6, 28], [0, -8, 38], [42, 4, 30], [0, 14, 30]] as const) circle(x + dx * s, y + dy * s, r * s, '#ffffff');
  ctx.globalAlpha = 1;
}
function planet(kind: 'earth' | 'moon' | 'mars', x: number, y: number, r: number) {
  const base = { earth: '#3d8fd6', moon: '#bfc3cc', mars: '#d4643b' }[kind];
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r);
  g.addColorStop(0, shade(base, 0.35)); g.addColorStop(1, shade(base, -0.3));
  circle(x, y, r, g);
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.clip();
  if (kind === 'earth') for (const [dx, dy, rr2] of [[-0.3, -0.2, 0.35], [0.35, 0.25, 0.3], [0.1, -0.55, 0.2]] as const) circle(x + dx * r, y + dy * r, rr2 * r, '#5fae6c');
  if (kind === 'moon') for (const [dx, dy, rr2] of [[-0.3, -0.2, 0.18], [0.35, 0.25, 0.14], [0.1, -0.5, 0.1], [-0.1, 0.45, 0.12]] as const) circle(x + dx * r, y + dy * r, rr2 * r, '#9da2ad');
  if (kind === 'mars') { for (const [dx, dy, rr2] of [[-0.3, 0.1, 0.22], [0.3, -0.3, 0.16]] as const) circle(x + dx * r, y + dy * r, rr2 * r, '#b24f2e'); rr(x - r, y - r, 2 * r, r * 0.22, 0, '#f6efe6aa'); }
  ctx.restore();
}
function surface(kind: 'moon' | 'mars', y: number) {
  const base = kind === 'moon' ? '#b9bdc6' : '#cf6a3e';
  ctx.fillStyle = base;
  ctx.beginPath(); ctx.moveTo(-1000, y + 40);
  for (let x = -1000; x <= 2200; x += 160) ctx.quadraticCurveTo(x + 80, y + 10 + 30 * Math.sin(x), x + 160, y + 30 + 10 * Math.cos(x));
  ctx.lineTo(2200, y + 1600); ctx.lineTo(-1000, y + 1600); ctx.fill();
  rr(-1000, y + 20, 3200, 1600, 0, base);
  for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(-200 + i * 190, y + 70 + (i % 3) * 40, 50 - (i % 3) * 10, 12, 0, 0, Math.PI * 2); ctx.fillStyle = shade(base, -0.15); ctx.fill(); }
}

// ---------- route strip ----------
const strip = { x0: 470, x1: 1150, y: 62 };
function legX(d: number) { return strip.x0 + ((strip.x1 - strip.x0) * d) / mission().legs.length; }
function nodeIcon(i: number, x: number, y: number) {
  const m = mission();
  if (i === 0) { planet('earth', x, y, 19); return; }
  const leg = m.legs[i - 1]!;
  if (leg.landing) { ctx.fillStyle = '#4b4f5c'; ctx.fillRect(x - 2, y - 20, 4, 36); ctx.beginPath(); ctx.moveTo(x + 2, y - 20); ctx.lineTo(x + 24, y - 12); ctx.lineTo(x + 2, y - 4); ctx.fillStyle = '#e0534a'; ctx.fill(); rr(x - 14, y + 14, 28, 6, 3, leg.place === 'mars' ? '#cf6a3e' : '#b9bdc6'); }
  else if (leg.place === 'space') planet(m.id === 'mars' ? 'mars' : 'moon', x, y, 17);
  else if (leg.name === 'Space') { circle(x, y, 19, '#1b1f48'); for (let k = 0; k < 5; k++) circle(x + Math.cos(k * 1.3) * 10, y + Math.sin(k * 2.1) * 9, 2, '#fff8dc'); }
  else { planet('earth', x, y, 14); ctx.strokeStyle = '#fff3a8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, y, 25, 8, -0.3, 0, Math.PI * 2); ctx.stroke(); }
}
function drawStrip(res: Result) {
  const m = mission(), n = m.legs.length;
  rr(strip.x0 - 40, strip.y - 42, strip.x1 - strip.x0 + 80, 96, 40, '#1d2a4dcc');
  ctx.lineWidth = 6; ctx.setLineDash([2, 12]); ctx.lineCap = 'round'; ctx.strokeStyle = '#ffffff66';
  ctx.beginPath(); ctx.moveTo(legX(0), strip.y); ctx.lineTo(legX(n), strip.y); ctx.stroke(); ctx.setLineDash([]);
  for (const s of res.segments) {
    if (s.to <= s.from) continue;
    ctx.lineWidth = 14; ctx.strokeStyle = stageColor(s.stage, rocket.stages.length);
    ctx.beginPath(); ctx.moveTo(legX(s.from), strip.y); ctx.lineTo(legX(s.to), strip.y); ctx.stroke();
  }
  for (let i = 0; i <= n; i++) nodeIcon(i, legX(i), strip.y);
  const x = legX(Math.min(n, res.reach));
  if (res.fail) {
    circle(x, strip.y + 30, 15, '#e0534a');
    text('!', x, strip.y + 30, 20);
  } else {
    const pulse = 1 + Math.sin(clock * 6) * 0.08;
    ctx.save(); ctx.translate(legX(n), strip.y); ctx.scale(pulse, pulse); text('★', 0, -28, 34, '#ffd84a'); ctx.restore();
  }
}

// ---------- build screen ----------
const pad = { x: 330, y: 690 };
let rocketBoxes: Box[] = [];
let rocketScale = 1;
const tile = (i: number) => ({ x: 770 + (i % 3) * 150, y: 225 + Math.floor(i / 3) * 140 });
const missionButton = (i: number) => ({ x: 140 + i * 78, y: 58 });
const launchButton = { x: 920, y: 668, w: 300, h: 86 };

function drawBuild() {
  sky(0);
  cloud(140, 240, 1); cloud(560, 170, 0.8); cloud(1090, 140, 0.7);
  hills(pad.y);
  // Launch tower.
  ctx.fillStyle = '#9aa1ad';
  for (let i = 0; i < 9; i++) { ctx.fillRect(pad.x - 150, pad.y - 40 - i * 52, 12, 46); }
  ctx.fillRect(pad.x - 160, pad.y - 496, 32, 14);
  rr(pad.x - 150, pad.y - 8, 300, 26, 8, '#6e7280');
  rr(pad.x - 150, pad.y - 8, 300, 8, 4, '#9aa1ad');

  const height = rocketHeight(rocket);
  rocketScale = Math.min(1.25, 560 / height);
  const wob = Math.max(0, 1 - (clock - bump) * 5);
  const s = rocketScale * (1 + wob * 0.04);
  rocketBoxes = drawRocket(rocket, pad.x, pad.y - 8, s, { legsOut: 1 });
  // Selected stage: a soft glow and the burn-order bubbles.
  for (let i = 0; i < rocket.stages.length; i++) {
    const bs = rocketBoxes.filter((b) => b.stage === i && b.kind !== 'boosters' && b.kind !== 'legs' && b.kind !== 'chute');
    if (!bs.length) continue;
    const top = Math.min(...bs.map((b) => b.y)), bottom = Math.max(...bs.map((b) => b.y + b.h));
    const y = pad.y - 8 + ((top + bottom) / 2) * s;
    const x = pad.x - 112;
    if (i === selected && rocket.stages.length > 1) {
      ctx.strokeStyle = '#fff3a8'; ctx.lineWidth = 4; ctx.setLineDash([10, 8]);
      ctx.strokeRect(pad.x - 90, pad.y - 8 + top * s - 6, 180, (bottom - top) * s + 12); ctx.setLineDash([]);
    }
    if (rocket.stages.length > 1) {
      circle(x, y, 24, stageColor(i, rocket.stages.length));
      text(String(rocket.stages.length - i), x, y + 1, 24);
    }
  }
  drawStrip(result);
  missions.forEach((m, i) => {
    const { x, y } = missionButton(i);
    circle(x, y, 33, i === missionIndex ? '#ffd84a' : '#1d2a4dcc');
    if (m.id === 'space') { circle(x, y, 22, '#1b1f48'); for (let k = 0; k < 5; k++) circle(x + Math.cos(k * 1.3) * 12, y + Math.sin(k * 2.1) * 11, 2.2, '#fff8dc'); }
    else if (m.id === 'orbit') { planet('earth', x, y, 15); ctx.strokeStyle = '#fff3a8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, y, 25, 8, -0.3, 0, Math.PI * 2); ctx.stroke(); }
    else planet(m.id as 'moon' | 'mars', x, y, 22);
    if (save.done.includes(m.id)) text('★', x + 24, y + 22, 22, '#ffd84a');
  });
  text(mission().name, 280, 120, 30, '#fff8dc');
  tools.forEach((t, i) => {
    const { x, y } = tile(i);
    const active = t === 'legs' || t === 'chute' || t === 'shield' ? rocket.extras.includes(t) : false;
    rr(x - 66, y - 56 + 7, 132, 118, 22, '#00000033');
    rr(x - 66, y - 56, 132, 118, 22, active ? '#fff1a8' : '#fffaf0');
    icon(t, x, y - 8, 0.95);
    ctx.font = '800 15px ui-rounded, system-ui, sans-serif'; ctx.fillStyle = '#4a3f5c'; ctx.textAlign = 'center'; ctx.fillText(toolNames[t], x, y + 46);
    if (active) text('✓', x + 48, y - 38, 24, '#6fd16f');
  });
  const ready = !result.fail;
  const { x, y, w, h } = launchButton;
  if (ready) { ctx.globalAlpha = 0.35 + 0.25 * Math.sin(clock * 5); rr(x - w / 2 - 12, y - h / 2 - 12, w + 24, h + 24, 60, '#fff6a0'); ctx.globalAlpha = 1; }
  rr(x - w / 2, y - h / 2 + 8, w, h, 45, '#93243c');
  rr(x - w / 2, y - h / 2, w, h, 45, '#ff4f4f');
  rr(x - w / 2 + 30, y - h / 2 + 8, w - 60, 8, 4, '#ffffff66');
  text('Launch!', x, y + 2, 40);
  rr(pad.x + 175, pad.y - 70, 110, 46, 23, '#1d2a4dcc');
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
    if (near(pad.x - 112, mid, 32, 32)) { selected = i; sfx.tap(); bump = clock; return; }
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
  const s = Math.min(1, 380 / rocketHeight(rocket));

  if (res.fail === 'heavy') {
    // Engines strain, the rocket squats and sags, then gives up with a fart.
    sky(0); hills(pad.y + 30);
    const shake = f.t < 1.4 ? Math.sin(f.t * 70) * 4 : 0;
    const squash = f.t < 1.4 ? 1 : Math.max(0.88, 1 - (f.t - 1.4) * 0.3);
    rr(600 - 150, pad.y + 22, 300, 26, 8, '#6e7280');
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
    ctx.save(); ctx.translate(0, rise); hills(pad.y + 30); rr(600 - 150, pad.y + 22, 300, 26, 8, '#6e7280'); ctx.restore();
    const fall = res.fail === 'fuel' && since > 0 ? Math.min(1, since / 2.4) : 0;
    const y = pad.y + 22 - Math.min(1, f.d * 3) * 300 + fall * fall * 900;
    if (fall && since > 1.2) {
      // The capsule always floats home under a parachute.
      const cy = 260 + (since - 1.2) * 60;
      ctx.strokeStyle = '#6b4a3a'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(560, cy - 90); ctx.lineTo(600, cy - 30); ctx.lineTo(640, cy - 90); ctx.stroke();
      ctx.beginPath(); ctx.arc(600, cy - 90, 52, Math.PI, 0); ctx.fillStyle = '#e0534a'; ctx.fill();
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
      g.addColorStop(0, '#b4785a'); g.addColorStop(1, '#f2c79a');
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
      ctx.beginPath(); ctx.moveTo(-50, top - 120); ctx.lineTo(0, top); ctx.lineTo(50, top - 120); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, top - 120, 70, Math.PI, 0); ctx.fillStyle = '#e0534a'; ctx.fill();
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
  drawStrip({ ...res, reach: Math.min(f.d, res.reach), segments: res.segments.map((sg) => ({ ...sg, to: Math.min(sg.to, f.d) })), fail: undefined });
  if (f.end !== undefined && f.t - f.end > 0.9) drawOutcome(f);
}

const againButton = { x: 830, y: 680 }, nextButton = { x: 1060, y: 680 }, panelX = 930;
function drawOutcome(f: Flight) {
  const win = !f.res.fail;
  text(f.outcome ?? '', panelX, 250, (f.outcome?.length ?? 0) > 12 ? 48 : 58, win ? '#ffd84a' : '#fff8dc');
  if (f.hint) {
    rr(panelX - 110, 310, 220, 130, 30, '#1d2a4dcc');
    text('+', panelX - 70, 375, 52, '#ffd84a');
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
