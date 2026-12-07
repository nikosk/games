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
const finishTime = 66;
let route: 'Clover Hollow' | 'Sunflower Row' | undefined;
let pollen = '';
let blooms = 0;
const gardenFlowers = new Set<string>();
try {
  for (const kind of (localStorage.getItem('bee-express-garden') ?? '').split(',')) {
    if (kind === 'Clover' || kind === 'Sunflower') gardenFlowers.add(kind);
  }
} catch { /* The garden can grow for this session. */ }
let message = '';
let messageUntil = 0;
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
function makeTrail(gold: boolean) {
  return Array.from({ length: 60 }, (_, i) => {
    const branch = i >= 23 && i < 44;
    const wave = Math.sin(i * .32);
    return {
      x: (branch ? (gold ? 1 : -1) : 1) * wave * .69,
      y: branch ? (gold ? .31 : -.31) + .36 * Math.sin(i * .34) : -.57 * Math.sin(i * .26),
      time: i + 3, taken: false, flower: i % 8 === 4,
      gold: branch ? gold : i >= 44,
    };
  });
}
let trail = makeTrail(false);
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
let bloomTime = -2;
let width = 0;
let height = 0;

function onMotion(event: DeviceMotionEvent) {
  const gravity = event.accelerationIncludingGravity;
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
  route = undefined;
  pollen = message = '';
  blooms = messageUntil = 0;
  bloomTime = -2;
  trail = makeTrail(false);
  elapsed = collected = x = y = flash = 0;
  score.value = `Nectar 0`;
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

function update(dt: number) {
  const tilt = latest && neutral ? tiltInput(latest, neutral) : { x: 0, y: 0 };
  const input = keys.size === 0 ? tilt : {
    x: Number(keys.has('ArrowRight')) - Number(keys.has('ArrowLeft')),
    y: Number(keys.has('ArrowUp')) - Number(keys.has('ArrowDown')),
  };
  const blend = 1 - Math.exp(-dt * 13);
  steerX += (input.x - steerX) * blend;
  steerY += (input.y - steerY) * blend;
  x = clamp(x + steerX * dt * 1.5, -1, 1);
  y = clamp(y + steerY * dt * 1.25, -1, 1);
  elapsed += dt;
  flash = Math.max(0, flash - dt * 3);

  if (!route && elapsed >= 23) {
    route = x > 0 ? 'Sunflower Row' : 'Clover Hollow';
    const branch = makeTrail(x > 0);
    trail.splice(23, trail.length - 23, ...branch.slice(23));
    message = route;
    messageUntil = elapsed + 3;
  }
  for (const drop of trail) {
    if (drop.taken || Math.abs(drop.time - elapsed) > 0.19) continue;
    if (Math.hypot(x - drop.x, y - drop.y) > 0.25) continue;
    drop.taken = true;
    flash = 1;
    collected++;
    if (drop.flower) {
      const kind = drop.gold ? 'Sunflower' : 'Clover';
      if (pollen === kind) {
        collected += 5;
        blooms++;
        bloomTime = elapsed;
        gardenFlowers.add(kind);
        pollen = '';
        message = 'Pollinated! +5 nectar';
        note(784, .10); note(988, .20);
      } else {
        pollen = kind;
        message = kind + ' pollen • Find another ' + kind.toLowerCase();
      }
      messageUntil = elapsed + 3;
    }
    note([392, 440, 523, 587, 659][collected % 5]!);
    score.value = `Nectar ${collected}`;
  }
  const prompt = elapsed >= 18 && elapsed < 23 ? '← Clover Hollow　•　Sunflower Row →'
    : elapsed < messageUntil ? message : elapsed > 61 ? 'Home to the hive!' : '';
  if (hint.textContent !== prompt) hint.textContent = prompt;
  if (elapsed < finishTime) return;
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
  instructions.textContent = `${route} · ${blooms} pollinated · ${collected} nectar delivered. Your hive holds ${honey} nectar.`;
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
  garden(ctx, width, height, elapsed, x, route === 'Sunflower Row', clamp((elapsed - 58) / 8, 0, 1));
  if (!active || elapsed > 61) {
    for (const kind of gardenFlowers) {
      for (let i = 0; i < 5; i++) {
        const side = kind === 'Sunflower' ? 1 : -1;
        blossom(ctx, width * (.5 + side * (.24 + i * .052)), height * (.72 + i * .037), height * (.024 + i * .006), kind === 'Sunflower');
      }
    }
  }
  for (let i = trail.length - 1; i >= 0; i--) {
    const drop = trail[i]!;
    const ahead = drop.time - elapsed;
    if (drop.taken || ahead < -0.19 || ahead > 5) continue;
    const scale = 1 / (1 + Math.max(0, ahead) * 0.67);
    const dropX = middle + drop.x * spanX * scale;
    const dropY = flightCenter - drop.y * spanY * scale;
    const radius = clamp(height * 0.038, 10, 23) * scale;
    ctx.globalAlpha = ahead < 0 ? 1 + ahead / 0.19 : Math.min(1, (5 - ahead) * 2);
    if (drop.flower) {
      blossom(ctx, dropX, dropY, radius * 2.2, drop.gold);
      continue;
    }
    ctx.fillStyle = '#ffcb47';
    ctx.strokeStyle = '#a86d20';
    ctx.lineWidth = Math.max(1, 2 * scale);
    ctx.beginPath();
    ctx.arc(dropX, dropY, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fff4bd';
    ctx.beginPath();
    ctx.arc(dropX - radius * 0.26, dropY - radius * 0.27, radius * 0.26, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  const bloomAge = elapsed - bloomTime;
  if (bloomAge < 1) {
    ctx.globalAlpha = 1 - bloomAge;
    for (let petal = 0; petal < 9; petal++) {
      const angle = petal * Math.PI * 2 / 9;
      const distance = height * (.05 + bloomAge * .16);
      ctx.fillStyle = petal % 2 ? '#fff1aa' : '#f5a1bc';
      ctx.beginPath();
      ctx.ellipse(beeX + Math.cos(angle) * distance, beeY + Math.sin(angle) * distance,
        6, 3, angle, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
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
