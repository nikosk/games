import { stops, approach, grassGap, Shake } from './meadow';
import { garden, blossom } from './garden';
import { clamp, readTilt, tiltInput, type Tilt } from './tilt';

const canvas = document.querySelector('canvas')!;
const ctx = canvas.getContext('2d')!;
const bee = document.querySelector<HTMLElement>('#bee')!;
const hud = document.querySelector<HTMLElement>('#hud')!;
const score = document.querySelector<HTMLOutputElement>('#score')!;
const center = document.querySelector<HTMLButtonElement>('#center')!;
const panel = document.querySelector<HTMLElement>('#panel')!;
const heading = document.querySelector<HTMLElement>('#heading')!;
const instructions = document.querySelector<HTMLElement>('#instructions')!;
const fly = document.querySelector<HTMLButtonElement>('#fly')!;

const hint = document.querySelector<HTMLElement>('#hint')!;
const launchButton = document.querySelector<HTMLButtonElement>('#launch')!;
const shake = new Shake();
let leg = 0;
let rest = 0;
let perched = false;
let rowPassed = -1;
let launchGrace = 0;
let gravityBase: number[] | undefined;
const gardenFlowers = new Set<string>();
try {
  for (const kind of (localStorage.getItem('bee-express-garden') ?? '').split(',')) {
    if (kind === 'Clover' || kind === 'Sunflower') gardenFlowers.add(kind);
  }
} catch { /* The garden can grow for this session. */ }
let audio: AudioContext | undefined;
function note(pitch: number, delay = 0) {
  if (!audio || audio.state !== 'running') return;
  const start = audio.currentTime + delay;
  const oscillator = audio.createOscillator(), gain = audio.createGain();
  oscillator.frequency.value = pitch;
  gain.gain.setValueAtTime(.0001, start);
  gain.gain.exponentialRampToValueAtTime(.075, start + .012);
  gain.gain.exponentialRampToValueAtTime(.0001, start + .24);
  oscillator.connect(gain); gain.connect(audio.destination);
  oscillator.start(start); oscillator.stop(start + .25);
}
const keys = new Set<string>();

let latest: Tilt | undefined;
let neutral: Tilt | undefined;
let active = false;
let elapsed = 0;
let collected = 0;
let x = 0;
let y = 0;
let steerX = 0;
let steerY = 0;
let flash = 0;

let width = 0;
let height = 0;

function onMotion(event: DeviceMotionEvent) {
  const gravity = event.accelerationIncludingGravity;
  const acceleration = event.acceleration;
  let ax = acceleration?.x, ay = acceleration?.y, az = acceleration?.z;
  if (gravity && gravity.x != null && gravity.y != null && gravity.z != null) {
    const values = [gravity.x, gravity.y, gravity.z];
    gravityBase ??= values.slice();
    if (ax == null || ay == null || az == null) {
      [ax, ay, az] = values.map((value, i) => value - gravityBase![i]!);
    }
    values.forEach((value,i) => { gravityBase![i]! += (value - gravityBase![i]!) * .12; });
  }
  if (perched && rest >= 1.2 && ax != null && ay != null && az != null &&
      shake.sample(ax, ay, az, performance.now())) launch();
  if (!gravity || gravity.x === null || gravity.y === null || gravity.z === null) return;
  if (Math.hypot(gravity.x, gravity.y, gravity.z) < 1) return;
  const screenAngle = window.screen.orientation?.angle ?? window.orientation ?? 0;
  latest = readTilt(gravity.x, gravity.y, gravity.z, screenAngle);
  if (neutral?.screenAngle !== screenAngle) neutral = latest;
}

window.addEventListener('devicemotion', onMotion);
// The shelf can hold focus while the game is playing in its iframe.
if (window.parent !== window) {
  try {
    window.parent.addEventListener('devicemotion', onMotion);
    window.addEventListener('pagehide', () => window.parent.removeEventListener('devicemotion', onMotion));
  } catch { /* The game can also run outside the shelf. */ }
}

function onKey(event: KeyboardEvent) {
  if (event.code === 'Space' && perched) {
    event.preventDefault();
    if (event.type === 'keydown' && !event.repeat) launch();
    return;
  }
  if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
  event.preventDefault();
  if (event.type === 'keydown') keys.add(event.key);
  else keys.delete(event.key);
}
window.addEventListener('keydown', onKey);
window.addEventListener('keyup', onKey);
window.addEventListener('blur', () => keys.clear());
document.addEventListener('gesturestart', (event) => event.preventDefault());

function recenter() {
  neutral = latest;
  steerX = 0;
  steerY = 0;
}
center.addEventListener('click', recenter);

fly.addEventListener('click', async () => {
  fly.disabled = true;
  try {
    audio ??= new AudioContext();
    void audio.resume().catch(() => {});
  } catch { /* Silent flight on browsers without Web Audio. */ }
  const motion = window.DeviceMotionEvent as (typeof DeviceMotionEvent & {
    requestPermission?: () => Promise<string>;
  }) | undefined;
  try { await motion?.requestPermission?.(); } catch { /* Arrow keys remain available. */ }
  recenter();
  keys.clear();
  leg = rest = elapsed = collected = x = y = flash = launchGrace = 0;
  perched = false;
  rowPassed = -1;
  score.value = 'Pollen 0';
  panel.hidden = true;
  hud.hidden = false;
  active = true;
  fly.disabled = false;
});

function resize() {
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  const ratio = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}
window.addEventListener('resize', resize);
resize();

function launch() {
  if (!perched || rest < 1.2) return;
  perched = false;
  bee.classList.remove('perched');
  launchButton.hidden = true;
  hint.textContent = '';
  leg++;
  rowPassed = -1;
  elapsed = 0;
  launchGrace = .55;
  note(392); note(659,.09);
}
launchButton.addEventListener('click', launch);

// The collision check uses the same silhouette the player flies past.
function bladeShape(row: number, blade: number, side: number, scale: number) {
  const centerY = height * .49;
  const base = width * (.5 + (grassGap(leg,row) + side*(.47+blade*.24))*.40*scale);
  const root = centerY + height*.69*scale;
  const tip = centerY - height*(.22+.15*Math.sin(blade*2+row))*scale;
  const reach = side*(.09+.08*blade)*width*scale;
  const breadth = width*.058*scale;
  const outline = new Path2D();
  outline.moveTo(base-breadth,root);
  outline.quadraticCurveTo(base-breadth,centerY,base+reach,tip);
  outline.quadraticCurveTo(base+breadth*.35,centerY,base+breadth,root);
  outline.closePath();
  return {outline,base,root,tip,reach};
}

function grazedGrass(row: number) {
  ctx.save();
  ctx.resetTransform();
  const bx = width*(.5+x*.4), by = height*(.49-y*.31);
  const hit = [-1,1].some(side => [0,1,2,3].some(blade =>
    ctx.isPointInPath(bladeShape(row,blade,side,1).outline,bx,by)));
  ctx.restore();
  return hit;
}

function update(dt: number) {
  if (perched) {
    const previous = rest;
    rest += dt;
    if (previous < 1.2 && rest >= 1.2) {
      collected += 5;
      score.value = 'Pollen ' + collected;
      hint.textContent = 'Shake to take flight';
      launchButton.hidden = false;
      shake.reset();
      note(784);
    }
    return;
  }
  launchGrace = Math.max(0, launchGrace - dt);
  const tilt = launchGrace === 0 && latest && neutral ? tiltInput(latest, neutral) : { x: 0, y: 0 };
  const input = keys.size === 0 ? tilt : {
    x: Number(keys.has('ArrowRight')) - Number(keys.has('ArrowLeft')),
    y: Number(keys.has('ArrowUp')) - Number(keys.has('ArrowDown')),
  };
  const blend = 1 - Math.exp(-dt * 13);
  steerX += (input.x - steerX) * blend;
  steerY += (input.y - steerY) * blend;
  x = clamp(x + steerX * dt * 1.5, -1, 1);
  y = clamp(y + steerY * dt * 1.25, -1, 1);
  const stop = stops[leg];
  const before = elapsed;
  elapsed += dt * (flash > 0 ? .50 : 1);
  flash = Math.max(0, flash - dt * 1.6);
  for (let row = rowPassed + 1; row < 3; row++) {
    const at = 2.6 + row * 2.5;
    if (before >= at || elapsed < at) continue;
    rowPassed = row;
    if (grazedGrass(row)) {
      flash = 1;
      note(165);
      hint.textContent = 'Rustle!';
    }
  }
  if (stop) {
    elapsed = Math.min(approach,elapsed);
    if (elapsed >= approach && Math.hypot(x-stop.x,y-stop.y) < .29) {
      x = stop.x; y = stop.y; steerX = steerY = 0;
      perched = true;
      bee.classList.add('perched');
      rest = 0; shake.reset();
      gardenFlowers.add(stop.name);
      hint.textContent = 'Gathering ' + stop.name.toLowerCase() + ' pollen…';
      note(523); note(659,.16);
    } else if (elapsed > approach - 2) hint.textContent = 'Land on the golden center';
    else if (!flash) hint.textContent = leg === 0 && elapsed < 4 ? 'Weave through the tall grass' : '';
    return;
  }
  if (elapsed < 9) {
    if (!flash) hint.textContent = 'Home to the hive!';
    return;
  }
  hint.textContent = '';
  note(523); note(659,.14); note(784,.28);
  let honey = collected;
  try {
    honey += Math.max(0, Number(localStorage.getItem('bee-express-honey')) || 0);
    localStorage.setItem('bee-express-honey', String(honey));
    localStorage.setItem('bee-express-garden', [...gardenFlowers].join(','));
  } catch { /* The trip still counts when storage is unavailable. */ }
  active = false;
  hud.hidden = true;
  heading.textContent = 'Back at the hive!';
  instructions.textContent = `${stops.length} flowers visited. You brought home ${collected} pollen! Hive stores: ${honey}.`;
  fly.textContent = 'Fly again';
  panel.hidden = false;
  fly.focus({ preventScroll: true });
}

function draw() {
  const middle = width / 2;

  const flightCenter = height * 0.49;
  const spanX = width * 0.40;
  const spanY = height * 0.31;
  const beeX = middle + x * spanX;
  const beeY = flightCenter - y * spanY;

  ctx.clearRect(0, 0, width, height);
  const stop = stops[leg];
  garden(ctx, width, height, elapsed + leg * approach, x, !!stop?.gold, stop ? 0 : clamp(elapsed / 9,0,1));
  if (!active || !stop) {
    for (const kind of gardenFlowers) {
      for (let i = 0; i < 5; i++) {
        const side = kind === 'Sunflower' ? 1 : -1;
        blossom(ctx, width * (.5 + side * (.24 + i * .052)), height * (.72 + i * .037), height * (.024 + i * .006), kind === 'Sunflower');
      }
    }
  }
  if (stop) {
    const scale = 1 / (1 + (approach - elapsed) * .48);
    const fx = middle + stop.x * spanX * scale, fy = flightCenter - stop.y * spanY * scale;
    const r = Math.min(height*.32,width*.25)*scale;
    ctx.strokeStyle = '#46764d'; ctx.lineWidth = r*.13;
    ctx.beginPath(); ctx.moveTo(fx,fy); ctx.quadraticCurveTo(fx+r*.48,fy+r*1.6,fx+r*.22,fy+r*4); ctx.stroke();
    blossom(ctx,fx,fy,r,stop.gold);
    for (let i = 0; i < 18; i++) {
      const angle = i * 2.4, radius = r*.30*Math.sqrt(i/18);
      const gather = perched ? clamp(1-rest/1.2,0,1) : 1;
      ctx.fillStyle = '#ffe690'; ctx.beginPath();
      ctx.arc(fx+Math.cos(angle)*radius*gather,fy+Math.sin(angle)*radius*gather,Math.max(1,r*.029),0,Math.PI*2); ctx.fill();
    }
  }
  for (let row = 2; row >= 0; row--) {
    const ahead = 2.6 + row*2.5 - elapsed;
    if (ahead < -.7) continue;
    const scale = 1 / (1 + ahead * .64);
    for (const side of [-1,1]) {
      for (let blade = 3; blade >= 0; blade--) {
        const {outline,base,root,tip,reach} = bladeShape(row,blade,side,scale);
        ctx.fillStyle = ['#53854e','#63945a','#3e7350','#83a85e'][blade]!;
        ctx.fill(outline);
        ctx.strokeStyle='#c9d88d99'; ctx.lineWidth=2*scale; ctx.beginPath();
        ctx.moveTo(base,root); ctx.quadraticCurveTo(base,flightCenter,base+reach,tip); ctx.stroke();
      }
    }
  }
  if (flash > 0) {
    ctx.strokeStyle = `rgba(255, 186, 36, ${flash})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(beeX, beeY, 26 + (1 - flash) * 38, 0, Math.PI * 2);
    ctx.stroke();
  }
  bee.style.transform = `translate(${beeX}px, ${beeY}px) translate(-50%, -50%) rotate(${steerX * 24}deg)`;
}

let lastFrame = performance.now();
function frame(now: number) {
  const dt = clamp((now - lastFrame) / 1000, 0, 0.05);
  lastFrame = now;
  if (active) update(dt);
  draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
