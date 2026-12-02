import Matter from 'matter-js';
import { ammoTypes, craterSize, maxPull, minPull, weapons, type Ammo } from './ammo';
import { drawCritter, drawLand, drawProjectile, drawSky, drawWater, ellipse, teamNames, type Team } from './art';
import { critterMask, height, mudMask, ponds, seedMask, Terrain, water, width } from './terrain';
import './style.css';

const { Engine, Composite, Bodies, Body, Events } = Matter;
const engine = Engine.create({ gravity: { x: 0, y: .98 }, positionIterations: 8 });
const world = engine.world;
const step = 1000 / 120;
const radius = 16;
const stepsPerTurn = 108;
const drag = .0015;

function element<T extends HTMLElement>(id: string): T {
  return document.getElementById(id) as T;
}

const canvas = document.querySelector('canvas')!;
const ctx = canvas.getContext('2d')!;
const pondMenu = element<HTMLSelectElement>('pond');
const ammoMenu = element<HTMLSelectElement>('ammo');
const turnBadge = element('turn');
const hint = element('hint');
const stepsBar = element('steps');
const left = element<HTMLButtonElement>('left');
const right = element<HTMLButtonElement>('right');
const hopButton = element<HTMLButtonElement>('hop');
const soundButton = element<HTMLButtonElement>('sound');
const result = element<HTMLDialogElement>('result');
const winner = element('winner');
const unlocked = element('unlocked');
document.body.classList.toggle('embedded', window.top !== window);

interface Critter { body: Matter.Body; team: Team; hp: number; facing: number }
interface Particle { x: number; y: number; vx: number; vy: number; size: number; life: number; color: string }
type Phase = 'aim' | 'flight' | 'settle' | 'won';
type Direction = -1 | 1;
type Burst = 'mud' | 'water' | 'sparks';

let map = 0;
let terrain: Terrain;
let critters: Critter[] = [];
let lastPlayed: [number, number] = [-1, -1];
let turn = 0;
let phase: Phase = 'aim';
let steps = stepsPerTurn;
let shot: Matter.Body | null = null;
let shotAmmo: Ammo = 'seed';
let shotCrater = 0;
let impact: Matter.Vector | null = null;
let shotAt = 0;
let settleUntil = 0;
let aim: { id: number; x: number; y: number } | null = null;
let pull = { x: 0, y: 0 };
let time = 0;
let shake = 0;
let burstRing: { x: number; y: number; until: number; radius: number; color: string } | null = null;
const particles: Particle[] = [];
const pressed = new Map<number | string, Direction>();
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let view = { scale: 1, x: 0, y: 0, width, height, pixels: 1 };
const progressKey = 'pond-poppers-completed';
const equipped: [Ammo, Ammo] = ['seed', 'seed'];
const completed = loadProgress();

const active = () => critters[turn]!;
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

function loadProgress(): Set<string> {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(progressKey) ?? '[]');
    if (Array.isArray(saved)) return new Set(ponds.filter(pond => saved.includes(pond.name)).map(pond => pond.name));
  } catch { /* The match still works without browser storage. */ }
  return new Set();
}

function refreshAmmo(): void {
  ammoMenu.replaceChildren(...ammoTypes.filter(id => weapons[id].unlock <= completed.size).map(id => {
    const weapon = weapons[id];
    return new Option(weapon.icon + ' ' + weapon.name, id);
  }));
}

function completePond(): void {
  const before = completed.size;
  completed.add(terrain.pond.name);
  if (completed.size !== before) {
    try { localStorage.setItem(progressKey, JSON.stringify([...completed])); } catch { /* Keep this session's unlock. */ }
  }
  const revealed = ammoTypes.find(id => weapons[id].unlock > before && weapons[id].unlock <= completed.size);
  unlocked.hidden = !revealed;
  unlocked.textContent = revealed ? weapons[revealed].icon + ' ' + weapons[revealed].name + ' unlocked!' : '';
  refreshAmmo();
}

function announce(): void {
  const team = active().team;
  turnBadge.dataset.team = String(team);
  turnBadge.textContent = phase === 'aim' ? teamNames[team] + '’ turn' : teamNames[team] + '’ shot';
  hint.textContent = phase === 'aim' ? 'Pull back and let go!' : 'Here it comes!';
  ammoMenu.value = equipped[team];
  ammoMenu.disabled = phase !== 'aim';
  for (const control of [left, right, hopButton]) control.disabled = phase !== 'aim';
}

function startRound(index: number): void {
  cancelAim();
  pressed.clear();
  result.close();
  map = index;
  pondMenu.value = String(index);
  const pond = ponds[index]!;
  Composite.clear(world, false);
  Engine.clear(engine);
  terrain = new Terrain(pond);
  Composite.add(world, terrain.body);
  critters = pond.starts.map((x, i) => {
    const team: Team = i < 2 ? 0 : 1;
    const body = Bodies.circle(x, terrain.surface(x) - radius - 4, radius, {
      label: 'critter',
      density: .0029,
      friction: .46,
      frictionAir: .025,
      restitution: .04,
      collisionFilter: { category: critterMask, mask: mudMask | critterMask | seedMask },
    }, 22);
    Body.setInertia(body, Infinity);
    Composite.add(world, body);
    return { body, team, hp: 3, facing: team === 0 ? 1 : -1 };
  });
  lastPlayed = [0, -1];
  turn = 0;
  phase = 'aim';
  steps = stepsPerTurn;
  shot = impact = null;
  particles.length = 0;
  burstRing = null;
  shake = 0;
  announce();
}

function beginSettle(): void {
  cancelAim();
  pressed.clear();
  phase = 'settle';
  settleUntil = time + 1.05;
  announce();
}

function nextTurn(): void {
  const hasFrogs = critters.some(unit => unit.team === 0 && unit.hp > 0);
  const hasBeetles = critters.some(unit => unit.team === 1 && unit.hp > 0);
  if (!hasFrogs || !hasBeetles) {
    phase = 'won';
    winner.textContent = !hasFrogs && !hasBeetles ? 'It’s a draw!' : hasFrogs ? 'Frogs win!' : 'Beetles win!';
    turnBadge.textContent = winner.textContent;
    completePond();
    result.showModal();
    sound('win');
    return;
  }
  const nextTeam: Team = active().team === 0 ? 1 : 0;
  const first = nextTeam * 2;
  const index = (lastPlayed[nextTeam] + 1) % 2;
  lastPlayed[nextTeam] = critters[first + index]!.hp ? index : 1 - index;
  turn = first + lastPlayed[nextTeam];
  steps = stepsPerTurn;
  phase = 'aim';
  announce();
}

function grounded(unit: Critter): boolean {
  const { x, y } = unit.body.position;
  return Math.min(terrain.surface(x - 6), terrain.surface(x), terrain.surface(x + 6)) - (y + radius) < 5
    && Math.abs(Body.getVelocity(unit.body).y) < 2;
}

function hop(): void {
  if (phase !== 'aim' || steps < 18 || !grounded(active())) return;
  const unit = active();
  const direction = [...pressed.values()].at(-1) ?? unit.facing;
  steps -= 18;
  Body.setVelocity(unit.body, { x: direction * 2.8, y: -7.3 });
  sound('hop');
}

function walk(): void {
  if (phase !== 'aim' || aim || !steps) return;
  const direction = [...pressed.values()].at(-1);
  if (!direction) return;
  const unit = active();
  unit.facing = direction;
  const velocity = Body.getVelocity(unit.body);
  Body.setVelocity(unit.body, { x: direction * 3.15, y: velocity.y });
  steps = Math.max(0, steps - 3.15 * .5);
}

function computeShot(ammo: Ammo) {
  const weapon = weapons[ammo];
  const velocity = { x: -pull.x * weapon.speed, y: -pull.y * weapon.lift - Math.abs(pull.x) * weapon.arc };
  const length = Math.hypot(velocity.x, velocity.y) || 1;
  const origin = active().body.position;
  const muzzle = radius + weapon.radius + 3;
  return {
    velocity,
    position: { x: origin.x + velocity.x / length * muzzle, y: origin.y - 13 + velocity.y / length * muzzle },
  };
}

function fire(): void {
  const stretch = Math.hypot(pull.x, pull.y);
  if (phase !== 'aim' || stretch < minPull) return;
  shotAmmo = equipped[active().team];
  shotCrater = craterSize(shotAmmo, stretch);
  const weapon = weapons[shotAmmo];
  const { velocity, position } = computeShot(shotAmmo);
  if (Math.abs(velocity.x) > .5) active().facing = velocity.x > 0 ? 1 : -1;
  shot = Bodies.circle(position.x, position.y, weapon.radius, {
    label: 'shot', isSensor: true, frictionAir: drag,
    collisionFilter: { category: seedMask, mask: mudMask | critterMask },
  }, 16);
  Composite.add(world, shot);
  Body.setVelocity(shot, velocity);
  Body.setAngularVelocity(shot, velocity.x * .01);
  shotAt = time;
  phase = 'flight';
  pressed.clear();
  announce();
  sound(shotAmmo === 'firework' ? 'fizz' : 'throw');
  if (position.y + weapon.radius > terrain.surface(position.x)) impact = position;
}

Events.on(engine, 'collisionStart', ({ pairs }) => {
  if (!shot || impact) return;
  for (const { bodyA, bodyB } of pairs) {
    if (bodyA !== shot && bodyB !== shot) continue;
    const other = bodyA === shot ? bodyB : bodyA;
    if (other === active().body && time - shotAt < .14) continue;
    impact = { ...shot.position };
    return;
  }
});

function sprinkle(x: number, y: number, effect: Burst, count: number): void {
  const colors = effect === 'water' ? ['#d3faec', '#76cdd6', '#effff3']
    : effect === 'sparks' ? ['#fff0a1', '#ffc252', '#f98461', '#feffa9']
    : ['#f4c078', '#c28559', '#f8db94', '#ffe8b0'];
  const amount = reduceMotion.matches ? Math.ceil(count / 2) : count;
  for (let i = 0; i < amount; i++) {
    particles.push({ x, y, vx: (Math.random() - .5) * 370, vy: -Math.random() * 235,
      color: colors[i % colors.length]!, life: .32 + Math.random() * .65, size: 2 + Math.random() * 5 });
  }
}

function pop(at: Matter.Vector): void {
  if (!shot) return;
  Composite.remove(world, shot);
  shot = null;
  impact = null;
  const weapon = weapons[shotAmmo];
  const { blast } = weapon;
  for (const unit of critters) {
    if (!unit.hp) continue;
    const dx = unit.body.position.x - at.x;
    const dy = unit.body.position.y - at.y;
    const distance = Math.hypot(dx, dy);
    if (distance > blast || terrain.covers(at, unit.body.position)) continue;
    unit.hp = Math.max(0, unit.hp - (distance < 37 ? weapon.direct : 1));
    if (!unit.hp) Composite.remove(world, unit.body);
    else {
      const power = 1 - distance / blast;
      const { shove } = terrain.pond;
      Body.setVelocity(unit.body, {
        x: Math.sign(dx || 1) * (weapon.push + weapon.kick * power) * shove,
        y: (-2.7 - 7 * power) * (0.57 + .43 * shove) * weapon.rise,
      });
    }
  }
  if (shotCrater) terrain.crater(at.x, at.y, shotCrater);
  const effect = shotAmmo === 'balloon' ? 'water' : shotAmmo === 'firework' ? 'sparks' : 'mud';
  sprinkle(at.x, at.y, effect, shotAmmo === 'balloon' ? 66 : Math.round(25 + shotCrater / 2));
  burstRing = { ...at, until: time + .38, radius: Math.max(blast, shotCrater), color: effect === 'water' ? '#b5f8ff' : '#ffdf9a' };
  shake = shotAmmo === 'firework' ? 9 : 5;
  sound(shotAmmo === 'balloon' ? 'splash' : shotAmmo === 'firework' ? 'firework' : 'pop');
  beginSettle();
}

function miss(wet: boolean): void {
  if (!shot) return;
  if (wet) {
    sprinkle(shot.position.x, water, 'water', 28);
    sound('splash');
  }
  Composite.remove(world, shot);
  shot = impact = null;
  beginSettle();
}

function updatePhysics(): void {
  time += step / 1000;
  walk();
  if (shot) {
    const modifier = weapons[shotAmmo].gravity - 1;
    if (modifier) Body.applyForce(shot, shot.position, { x: 0, y: shot.mass * engine.gravity.y * engine.gravity.scale * modifier });
  }
  Engine.update(engine, step);
  if (shot) {
    if (shot.position.y >= water) miss(true);
    else if (impact) pop(impact);
    else if (shot.position.x < -34 || shot.position.x > width + 34 || time - shotAt > 6) miss(false);
  }
  for (const unit of critters) {
    if (!unit.hp) continue;
    const { x, y } = unit.body.position;
    if (y < water + 7 && x > -32 && x < width + 32) continue;
    if (terrain.pond.safeBanks) {
      const dryX = clamp(x, radius + 3, width - radius - 3);
      Body.setPosition(unit.body, { x: dryX, y: terrain.surface(dryX) - radius - 2 });
      Body.setVelocity(unit.body, { x: 0, y: 0 });
      continue;
    }
    sprinkle(clamp(x, 0, width), water, 'water', 23);
    sound('splash');
    unit.hp = 0;
    Composite.remove(world, unit.body);
    if (phase === 'aim' && unit === active()) beginSettle();
  }
  if (phase === 'settle' && time >= settleUntil) {
    const moving = critters.some(unit => unit.hp && Body.getSpeed(unit.body) > 1.8);
    if (!moving || time > settleUntil + 1.2) nextTurn();
  }
}

function resize(): void {
  cancelAim();
  const rect = canvas.getBoundingClientRect();
  const pixels = Math.min(2, window.devicePixelRatio || 1);
  const scale = Math.min(rect.width / width, rect.height / height);
  view = { width: rect.width, height: rect.height, scale, pixels,
    x: (rect.width - width * scale) / 2, y: (rect.height - height * scale) * .55 };
  canvas.width = Math.round(rect.width * pixels);
  canvas.height = Math.round(rect.height * pixels);
}

function cancelAim(): void {
  if (aim && canvas.hasPointerCapture(aim.id)) canvas.releasePointerCapture(aim.id);
  aim = null;
  pull = { x: 0, y: 0 };
}

canvas.addEventListener('pointerdown', event => {
  if (phase !== 'aim' || event.button !== 0 || !event.isPrimary || aim) return;
  unlockSound();
  aim = { id: event.pointerId, x: event.clientX, y: event.clientY };
  canvas.setPointerCapture(event.pointerId);
});

function moveAim(event: PointerEvent): void {
  if (aim?.id !== event.pointerId) return;
  const x = (event.clientX - aim.x) / view.scale;
  const y = (event.clientY - aim.y) / view.scale;
  const scale = Math.min(1, maxPull / (Math.hypot(x, y) || 1));
  pull = { x: x * scale, y: y * scale };
}

canvas.addEventListener('pointermove', moveAim);
canvas.addEventListener('pointerup', event => {
  if (aim?.id !== event.pointerId) return;
  moveAim(event);
  fire();
  cancelAim();
});
canvas.addEventListener('lostpointercapture', event => {
  if (aim?.id === event.pointerId) cancelAim();
});
canvas.addEventListener('pointercancel', cancelAim);

for (const [button, direction] of [[left, -1], [right, 1]] as const) {
  button.addEventListener('pointerdown', event => {
    if (button.disabled || event.button !== 0) return;
    unlockSound();
    button.setPointerCapture(event.pointerId);
    pressed.set(event.pointerId, direction);
  });
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) {
    button.addEventListener(name, event => pressed.delete(event.pointerId));
  }
}
hopButton.addEventListener('click', () => { unlockSound(); hop(); });
window.addEventListener('resize', resize);
window.addEventListener('blur', () => { pressed.clear(); cancelAim(); });
window.addEventListener('keydown', event => {
  if (phase !== 'aim' || event.target instanceof HTMLSelectElement) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    pressed.set(event.key, event.key === 'ArrowLeft' ? -1 : 1);
  } else if (event.key === 'ArrowUp' && !event.repeat) {
    event.preventDefault();
    unlockSound();
    hop();
  }
});
window.addEventListener('keyup', event => pressed.delete(event.key));
for (const [i, pond] of ponds.entries()) pondMenu.add(new Option((i + 1) + ' · ' + pond.name, String(i)));
pondMenu.addEventListener('change', () => startRound(Number(pondMenu.value)));
ammoMenu.addEventListener('change', () => {
  if (phase !== 'aim') return;
  const choice = ammoTypes.find(id => id === ammoMenu.value && weapons[id].unlock <= completed.size);
  if (choice) equipped[active().team] = choice;
});
element('again').addEventListener('click', () => startRound(map));
element('next').addEventListener('click', () => startRound((map + 1) % ponds.length));
result.addEventListener('cancel', event => event.preventDefault());

let audio: AudioContext | undefined;
let muted = false;
function unlockSound(): void {
  if (muted || !window.AudioContext) return;
  audio ??= new AudioContext();
  if (audio.state === 'suspended') void audio.resume().catch(() => {});
}

function note(from: number, to: number, delay: number, duration: number, volume: number, type: OscillatorType): void {
  if (!audio || muted) return;
  const tone = audio.createOscillator();
  const amp = audio.createGain();
  const start = audio.currentTime + delay;
  tone.type = type;
  tone.frequency.setValueAtTime(from, start);
  tone.frequency.exponentialRampToValueAtTime(to, start + duration);
  amp.gain.setValueAtTime(.001, start);
  amp.gain.exponentialRampToValueAtTime(volume, start + .018);
  amp.gain.exponentialRampToValueAtTime(.001, start + duration);
  tone.connect(amp).connect(audio.destination);
  tone.start(start);
  tone.stop(start + duration);
}

function sound(type: 'throw' | 'pop' | 'hop' | 'splash' | 'win' | 'fizz' | 'firework'): void {
  if (type === 'throw') note(250, 725, 0, .20, .09, 'sine');
  if (type === 'hop') note(175, 380, 0, .16, .08, 'triangle');
  if (type === 'pop') {
    note(152, 47, 0, .24, .20, 'triangle');
    note(587, 290, .025, .09, .12, 'square');
  }
  if (type === 'splash') {
    note(590, 191, 0, .22, .09, 'sine');
    note(360, 135, .07, .23, .095, 'sine');
  }
  if (type === 'fizz') note(920, 590, 0, .30, .11, 'triangle');
  if (type === 'firework') {
    note(130, 48, 0, .29, .20, 'triangle');
    note(1450, 330, .016, .13, .11, 'square');
    note(780, 510, .08, .11, .08, 'triangle');
  }
  if (type === 'win') [523, 659, 784, 1047].forEach((frequency, index) => note(frequency, frequency, index * .12, .29, .11, 'triangle'));
}

soundButton.addEventListener('click', () => {
  muted = !muted;
  if (!muted) unlockSound();
  soundButton.textContent = muted ? '🔇' : '🔊';
  soundButton.setAttribute('aria-label', muted ? 'Unmute sounds' : 'Mute sounds');
});

function trajectory(): void {
  const stretch = Math.hypot(pull.x, pull.y);
  if (!aim || stretch < minPull) return;
  const ammo = equipped[active().team];
  const weapon = weapons[ammo];
  const { velocity, position } = computeShot(ammo);
  const muzzle = { ...position };
  const angle = Math.atan2(velocity.y, velocity.x);
  const friction = 1 - drag * .5;
  const top = -view.y / view.scale;
  for (let i = 0; i < 540; i++) {
    const groundHit = position.y + weapon.radius >= terrain.surface(position.x);
    const critterHit = critters.some(unit => unit.hp && unit !== active()
      && Math.hypot(unit.body.position.x - position.x, unit.body.position.y - position.y) < radius + weapon.radius);
    if (position.y >= water || position.x < 0 || position.x > width) break;
    if (groundHit || critterHit) {
      if (weapon.crater) drawCraterPreview(position, craterSize(ammo, stretch));
      ellipse(ctx, position.x, position.y, 7, 7, '#ec985d');
      break;
    }
    if (i && i % 5 === 0 && position.y >= top) {
      const size = Math.max(2.4, 5 - i * .023);
      ellipse(ctx, position.x, position.y, size + 1.4, size + 1.4, '#46605a');
      ellipse(ctx, position.x, position.y, size, size, ammo === 'balloon' ? '#b5f8ff' : '#fff0bd');
    }
    velocity.x *= friction;
    velocity.y = velocity.y * friction + engine.gravity.y * engine.gravity.scale * weapon.gravity * step * step * 2;
    position.x += velocity.x * .5;
    position.y += velocity.y * .5;
  }
  drawProjectile(ctx, ammo, muzzle.x, muzzle.y, angle);
}

function drawCraterPreview(at: Matter.Vector, radius: number): void {
  const profile = terrain.craterProfile(at.x, at.y, radius);
  const spacing = width / (profile.length - 1);
  ctx.save();
  ctx.beginPath();
  let cutting = false;
  for (let i = 1; i < profile.length; i++) {
    const previous = profile[i - 1]!;
    const next = profile[i]!;
    if (previous === terrain.heights[i - 1] && next === terrain.heights[i]) {
      cutting = false;
      continue;
    }
    if (!cutting) ctx.moveTo((i - 1) * spacing, previous);
    ctx.lineTo(i * spacing, next);
    cutting = true;
  }
  ctx.setLineDash([6, 5]);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#fff0bd';
  ctx.stroke();
  ctx.restore();
}

function render(dt: number): void {
  const pond = ponds[map]!;
  const { pixels, scale, x, y } = view;
  ctx.setTransform(pixels * scale, 0, 0, pixels * scale, pixels * x, pixels * y);
  const l = -x / scale, t = -y / scale;
  const r = (view.width - x) / scale, b = (view.height - y) / scale;
  drawSky(ctx, pond, time, l, t, r, b);
  ctx.save();
  if (!reduceMotion.matches && shake > .2) ctx.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake);
  drawLand(ctx, pond, terrain);
  for (const unit of critters) {
    if (!unit.hp) continue;
    drawCritter(ctx, unit.body.position.x, unit.body.position.y, unit.team, unit.facing, unit.hp,
      unit === active() && phase === 'aim', time);
  }
  drawWater(ctx, time, l - 12, r + 12, b + 12);
  trajectory();
  if (shot) {
    const angle = shotAmmo === 'firework' ? Math.atan2(shot.velocity.y, shot.velocity.x) : shot.angle;
    drawProjectile(ctx, shotAmmo, shot.position.x, shot.position.y, angle, shotAmmo === 'firework');
  }
  if (burstRing && time < burstRing.until) {
    const amount = 1 - (burstRing.until - time) / .38;
    ctx.globalAlpha = (1 - amount) * .7;
    ctx.strokeStyle = burstRing.color;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(burstRing.x, burstRing.y, 10 + amount * burstRing.radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  for (let i = particles.length - 1; i >= 0; i--) {
    const particle = particles[i]!;
    particle.life -= dt;
    if (particle.life <= 0) { particles.splice(i, 1); continue; }
    particle.x += particle.vx * dt;
    particle.y += particle.vy * dt;
    particle.vy += 420 * dt;
    ctx.globalAlpha = Math.min(1, particle.life * 4);
    ellipse(ctx, particle.x, particle.y, particle.size, particle.size * .7, particle.color);
  }
  ctx.restore();
  shake *= Math.pow(.79, dt * 60);
  stepsBar.style.transform = 'scaleX(' + steps / stepsPerTurn + ')';
}

refreshAmmo();
startRound(0);
resize();
let previous = performance.now();
let acc = 0;
function frame(now: number): void {
  const elapsed = clamp(now - previous, 0, 45);
  previous = now;
  if (phase !== 'won') {
    acc += elapsed;
    while (acc >= step) {
      acc -= step;
      updatePhysics();
    }
  }
  render(elapsed / 1000);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
