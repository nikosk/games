import Matter from 'matter-js';
import { drawLoot, loot, type Loot } from './loot';
import './style.css';

const { Bodies, Body, Composite, Engine, Events, Vector } = Matter;
const engine = Engine.create({ enableSleeping: true, positionIterations: 10, velocityIterations: 8 });
const crateWidth = 154;
const aimLimit = 174;
const goal = 3;
const colors = ['#ffc96a', '#9de3d5', '#f4a8d1', '#bbbdff'];
const step = 1000 / 120;
const crate = Bodies.rectangle(0, 9, crateWidth, 18, { isStatic: true, friction: .83 });
Composite.add(engine.world, crate);

function element<T extends HTMLElement = HTMLElement>(id: string): T {
  return document.getElementById(id) as T;
}

const canvas = element<HTMLCanvasElement>('roof');
const ctx = canvas.getContext('2d')!;
const controls = element('controls');
const scoreboard = element('scoreboard');
const turnLabel = element('turn-label');
const itemLabel = element('item');
const hint = element('hint');
const dropButton = element<HTMLButtonElement>('drop');
const rotateButton = element<HTMLButtonElement>('rotate');
const soundButton = element<HTMLButtonElement>('sound');
const intro = element('intro');
const result = element('result');
const continueButton = element<HTMLButtonElement>('continue');
const help = element<HTMLDialogElement>('instructions');
const startButton = element<HTMLButtonElement>('start');
document.querySelector<HTMLElement>('.shelf')!.hidden = window.top !== window;

type Phase = 'intro' | 'aim' | 'drop' | 'tumble' | 'result';
type Stacked = { piece: Loot; body: Matter.Body };
type Spark = { x: number; y: number; vx: number; vy: number; life: number; color: string };
const stack: Stacked[] = [];
const sparks: Spark[] = [];
const view = { width: 0, height: 0, pixels: 1, high: 0, base: 0, scale: 1 };
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let phase: Phase = 'intro';
let scores = [0, 0];
let turn = 0;
let round = 0;
let winners: number[] = [];
let bag: Loot[] = [];
let current = loot[0]!;
const aim = { x: 0, y: -76, bottom: -30, angle: 0 };
let settleTime = 0;
let quietTime = 0;
let impactCooldown = 0;
let shake = 0;
let pointer: number | null = null;
let audio: AudioContext | undefined;
let sound = true;
try { sound = localStorage.getItem('rooftop-raccoons-sound') !== 'off'; } catch { /* Optional preference. */ }
soundButton.setAttribute('aria-pressed', String(sound));

const name = (player: number) => `Player ${player + 1}`;
const clamp = (x: number, min: number, max: number) => Math.min(max, Math.max(min, x));

function tone(frequency: number, end: number, length: number, volume: number, delay = 0): void {
  if (!sound || !audio || audio.state !== 'running') return;
  const at = audio.currentTime + delay;
  const note = audio.createOscillator();
  const envelope = audio.createGain();
  note.type = 'triangle';
  note.frequency.setValueAtTime(frequency, at);
  note.frequency.exponentialRampToValueAtTime(end, at + length);
  envelope.gain.setValueAtTime(volume, at);
  envelope.gain.exponentialRampToValueAtTime(.001, at + length);
  note.connect(envelope).connect(audio.destination);
  note.start(at);
  note.stop(at + length);
}

function unlockSound(): void {
  if (!sound) return;
  audio ??= new AudioContext();
  if (audio.state === 'suspended') void audio.resume().catch(() => undefined);
}

function updateInterface(): void {
  const aiming = phase === 'aim';
  canvas.classList.toggle('aiming', aiming);
  scoreboard.hidden = phase === 'intro';
  controls.hidden = phase === 'intro' || phase === 'result';
  intro.hidden = phase !== 'intro';
  result.hidden = phase !== 'result';
  dropButton.disabled = rotateButton.disabled = !aiming;
  if (phase === 'intro') {
    measure();
    return;
  }

  element('round').textContent = `Round ${round}`;
  element('scores').replaceChildren(...scores.map((score, player) => {
    const entry = document.createElement('li');
    const label = document.createElement('span');
    const pips = document.createElement('span');
    label.textContent = name(player);
    pips.className = 'pips';
    pips.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < goal; i++) {
      const pip = document.createElement('span');
      pip.className = i < score ? 'pip filled' : 'pip';
      pips.append(pip);
    }
    entry.style.setProperty('--player', colors[player]!);
    entry.setAttribute('aria-label', `${name(player)}, ${score} of ${goal} points`);
    if (player === turn && phase !== 'result') entry.setAttribute('aria-current', 'true');
    entry.append(label, pips);
    return entry;
  }));

  controls.style.setProperty('--player', colors[turn]!);
  turnLabel.textContent = `${name(turn)}’s turn`;
  itemLabel.textContent = current.name;
  hint.textContent = aiming ? 'Slide to aim, then drop.' : phase === 'drop' ? 'Watch the stack…' : 'There it goes!';
  measure();
}

function drawFromBag(): Loot {
  if (bag.length === 0) {
    bag = [...loot];
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [bag[i], bag[j]] = [bag[j]!, bag[i]!];
    }
  }
  return bag.pop()!;
}

function readyTurn(): void {
  phase = 'aim';
  current = drawFromBag();
  const highest = stack.reduce<Stacked | undefined>((top, piece) =>
    !top || piece.body.bounds.min.y < top.body.bounds.min.y ? piece : top, undefined);
  aim.x = clamp(highest?.body.position.x ?? 0, -aimLimit, aimLimit);
  aim.angle = 0;
  positionLoot();
  updateInterface();
}

function newRound(): void {
  Composite.clear(engine.world, true);
  Engine.clear(engine);
  stack.length = 0;
  sparks.length = 0;
  pointer = null;
  turn = round % scores.length;
  round++;
  readyTurn();
}

function newMatch(): void {
  const players = document.querySelector<HTMLInputElement>('input[name="players"]:checked')!;
  scores = Array<number>(Number(players.value)).fill(0);
  round = 0;
  winners = [];
  bag = [];
  unlockSound();
  tone(392, 523, .16, .08);
  newRound();
  dropButton.focus({ preventScroll: true });
}

function positionLoot(): void {
  const bottom = Math.max(...current.vertices.map(({ x, y }) =>
    (x - current.center.x) * Math.sin(aim.angle) + (y - current.center.y) * Math.cos(aim.angle)));
  aim.bottom = stack.reduce((highest, { body }) => Math.min(highest, body.bounds.min.y), 0) - 30;
  aim.y = aim.bottom - bottom;
}

function rotate(): void {
  if (phase !== 'aim' || help.open) return;
  unlockSound();
  aim.angle = (aim.angle + Math.PI / 6) % (2 * Math.PI);
  positionLoot();
  tone(480, 390, .065, .04);
}

function release(): void {
  if (phase !== 'aim' || help.open) return;
  unlockSound();
  tone(402, 179, .18, .07);
  const body = Bodies.fromVertices(aim.x, aim.y, [current.vertices], {
    friction: .67, frictionStatic: .88, restitution: .055, frictionAir: .008,
  });
  Body.setAngle(body, aim.angle);
  Composite.add(engine.world, body);
  stack.push({ body, piece: current });
  quietTime = settleTime = impactCooldown = 0;
  phase = 'drop';
  updateInterface();
}

function finishRound(): void {
  scores = scores.map((score, player) => player === turn ? score : score + 1);
  winners = scores.flatMap((score, player) => score >= goal ? [player] : []);
  const winnerNames = new Intl.ListFormat('en').format(winners.map(name));
  element('result-label').textContent = winners.length ? 'Match complete' : `Round ${round} complete`;
  element('result-title').textContent = winners.length
    ? `${winnerNames} ${winners.length === 1 ? 'wins' : 'win'}!` : 'Down it goes!';
  element('result-detail').textContent = winners.length
    ? (winners.length === 1 ? `First to ${goal} points!` : `Tied at ${goal} points.`)
    : `${name(turn)} toppled the pile. Everyone else gets a point.`;
  continueButton.textContent = winners.length ? 'Play again' : 'Next round';
  if (winners.length) {
    tone(392, 392, .16, .07);
    tone(494, 494, .17, .08, .12);
    tone(587, 587, .24, .08, .24);
  }
  phase = 'result';
  updateInterface();
  continueButton.focus({ preventScroll: true });
}

function scatter(x: number, y: number, color: string, count: number): void {
  if (motion.matches) return;
  for (let i = 0; i < count; i++) {
    sparks.push({ x, y, vx: (Math.random() - .5) * 195, vy: -25 - Math.random() * 110, life: .45, color });
  }
}

Events.on(engine, 'collisionStart', ({ pairs }) => {
  if (impactCooldown > 0) return;
  for (const { bodyA, bodyB, collision } of pairs) {
    const speed = Vector.magnitude(Vector.sub(bodyA.velocity, bodyB.velocity));
    if (speed < 2) continue;
    const point = collision.supports[0];
    if (point) scatter(point.x, point.y, '#ffe0a6', Math.min(7, Math.ceil(speed)));
    shake = Math.min(3.2, speed * .23);
    tone(165 + Math.min(speed, 12) * 7, 75, .12, Math.min(.13, speed * .014));
    impactCooldown = 95;
    break;
  }
});

function tick(): void {
  if (phase !== 'drop' && phase !== 'tumble') return;
  impactCooldown -= step;
  Engine.update(engine, step);
  settleTime += step;
  if (phase === 'tumble') {
    if (settleTime >= 650) finishRound();
    return;
  }
  const fallen = stack.find(({ body }) => body.bounds.min.y > 28);
  if (fallen) {
    phase = 'tumble';
    settleTime = 0;
    shake = 6;
    scatter(fallen.body.position.x, 33, fallen.piece.color, 15);
    tone(220, 48, .33, .16);
    tone(150, 40, .25, .1, .14);
    updateInterface();
    return;
  }
  const still = stack.every(({ body }) => body.isSleeping || (body.speed < .16 && body.angularSpeed < .013));
  quietTime = still ? quietTime + step : 0;
  if (quietTime >= 390 || (settleTime >= 4800 && still)) {
    turn = (turn + 1) % scores.length;
    tone(515, 585, .1, .05);
    readyTurn();
  }
}

function measure(): void {
  view.width = canvas.clientWidth;
  view.height = canvas.clientHeight;
  view.pixels = Math.min(devicePixelRatio || 1, 2);
  const width = Math.round(view.width * view.pixels);
  const height = Math.round(view.height * view.pixels);
  if (width !== canvas.width || height !== canvas.height) {
    canvas.width = width;
    canvas.height = height;
  }
  if (!scoreboard.hidden) view.high = scoreboard.getBoundingClientRect().bottom + 10;
  if (!controls.hidden) {
    const gap = Math.min(77, view.height * .11);
    view.base = controls.getBoundingClientRect().top - gap;
  } else if (phase === 'intro') {
    view.high = 104;
    view.base = view.height * .84;
  } else {
    view.base = view.height - Math.min(164, view.height * .26);
  }
}

function drawCrate(): void {
  ctx.fillStyle = '#533447';
  ctx.fillRect(-57, 34, 114, view.height / view.scale);
  ctx.fillStyle = '#78474d';
  for (let y = 44, row = 0; y < (view.height - view.base) / view.scale; y += 14, row++) {
    const seam = row % 2 ? 19 : 0;
    ctx.fillRect(-54, y, 35 + seam, 11);
    ctx.fillRect(-16 + seam, y, 40, 11);
    ctx.fillRect(27 + seam, y, 27 - seam, 11);
  }
  ctx.lineWidth = 2.4;
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#38243a';
  ctx.fillStyle = '#84544c';
  ctx.beginPath();
  ctx.roundRect(-crateWidth / 2 + 5, 6, crateWidth - 10, 37, 4);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#a86d55';
  for (const x of [-59, -28, 4, 36]) ctx.fillRect(x, 15, 23, 24);
  ctx.fillStyle = '#ce9866';
  ctx.beginPath();
  ctx.roundRect(-crateWidth / 2, 0, crateWidth, 12, 3);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#f2bb7d';
  ctx.fillRect(-crateWidth / 2 + 4, 2, crateWidth - 8, 3);
  ctx.fillStyle = '#69443d';
  for (const x of [-65, -44, 44, 65]) {
    ctx.beginPath();
    ctx.arc(x, 31, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawGuide(): void {
  const ground = Math.abs(aim.x) < crateWidth / 2 ? 0 : 40;
  const surface = stack.reduce((top, { body }) => aim.x > body.bounds.min.x && aim.x < body.bounds.max.x
    ? Math.min(top, body.bounds.min.y) : top, ground);
  const marker = surface > 0 ? '#ffb0ac' : '#fff2bd';
  ctx.strokeStyle = marker + 'ba';
  ctx.lineWidth = 1.8;
  ctx.setLineDash([3, 5]);
  ctx.beginPath();
  ctx.moveTo(aim.x, aim.bottom + 7);
  ctx.lineTo(aim.x, surface - 5);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = marker;
  ctx.beginPath();
  ctx.arc(aim.x, surface - 2, 2.4, 0, Math.PI * 2);
  ctx.fill();
  drawLoot(ctx, current, aim.x, aim.y, aim.angle, true);
}

function draw(dt: number): void {
  const highest = stack.reduce((top, { body }) => Math.min(top, body.bounds.min.y), -100);
  const high = phase === 'aim' ? Math.min(highest, aim.y - current.radius) : highest;
  const scale = Math.min(1.85, view.width / 450, Math.max(100, view.base - view.high) / -high);
  view.scale += (scale - view.scale) * Math.min(1, dt * 13);
  const offset = motion.matches ? 0 : shake * Math.sin(performance.now() * .07);
  shake *= Math.max(0, 1 - dt * 13);
  ctx.setTransform(view.pixels, 0, 0, view.pixels, 0, 0);
  ctx.clearRect(0, 0, view.width, view.height);
  ctx.translate(view.width / 2 + offset, view.base);
  ctx.scale(view.scale, view.scale);
  drawCrate();
  for (const { body, piece } of stack) drawLoot(ctx, piece, body.position.x, body.position.y, body.angle);
  if (phase === 'aim') drawGuide();
  for (let i = sparks.length - 1; i >= 0; i--) {
    const spark = sparks[i]!;
    spark.life -= dt;
    if (spark.life <= 0) {
      sparks.splice(i, 1);
      continue;
    }
    spark.x += spark.vx * dt;
    spark.y += spark.vy * dt;
    spark.vy += 220 * dt;
    ctx.globalAlpha = spark.life / .45;
    ctx.fillStyle = spark.color;
    ctx.fillRect(spark.x, spark.y, 3, 3);
  }
  ctx.globalAlpha = 1;
}

function aimAt(event: PointerEvent): void {
  aim.x = clamp((event.clientX - view.width / 2) / view.scale, -aimLimit, aimLimit);
}

canvas.addEventListener('pointerdown', event => {
  if (phase !== 'aim' || pointer !== null || event.button !== 0) return;
  pointer = event.pointerId;
  canvas.setPointerCapture(pointer);
  aimAt(event);
});
canvas.addEventListener('pointermove', event => {
  if (phase === 'aim' && event.pointerId === pointer) aimAt(event);
});
canvas.addEventListener('lostpointercapture', event => {
  if (event.pointerId === pointer) pointer = null;
});

window.addEventListener('keydown', event => {
  if (phase !== 'aim' || help.open || event.altKey || event.ctrlKey || event.metaKey) return;
  const key = event.key.toLowerCase();
  if (key === 'arrowleft' || key === 'arrowright') {
    event.preventDefault();
    aim.x = clamp(aim.x + (key === 'arrowleft' ? -9 : 9), -aimLimit, aimLimit);
  } else if (key === 'r' && !event.repeat) {
    rotate();
  } else if (key === ' ' && !event.repeat && !(event.target instanceof HTMLElement && event.target.closest('button, a'))) {
    event.preventDefault();
    release();
  }
});

startButton.addEventListener('click', newMatch);
dropButton.addEventListener('click', release);
rotateButton.addEventListener('click', rotate);
continueButton.addEventListener('click', () => {
  if (winners.length) {
    phase = 'intro';
    stack.length = 0;
    updateInterface();
    startButton.focus({ preventScroll: true });
  } else {
    newRound();
    dropButton.focus({ preventScroll: true });
  }
});
element('help').addEventListener('click', () => help.showModal());
soundButton.addEventListener('click', () => {
  sound = !sound;
  soundButton.setAttribute('aria-pressed', String(sound));
  try { localStorage.setItem('rooftop-raccoons-sound', sound ? 'on' : 'off'); } catch { /* Optional preference. */ }
  unlockSound();
  tone(480, 580, .13, .07);
});

const resize = new ResizeObserver(measure);
resize.observe(canvas);
resize.observe(controls);
resize.observe(scoreboard);
measure();
let last = performance.now();
let elapsed = 0;
function frame(now: number): void {
  const ms = Math.min(50, Math.max(0, now - last));
  last = now;
  if (!help.open && (phase === 'drop' || phase === 'tumble')) {
    elapsed += ms;
    while (elapsed >= step) {
      tick();
      elapsed -= step;
    }
  } else {
    elapsed = 0;
  }
  draw(ms / 1000);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
