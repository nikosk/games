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

const trail = [
  [0, 0], [-0.24, -0.22], [-0.47, -0.44], [-0.66, -0.58], [-0.66, -0.58],
  [-0.42, -0.35], [-0.12, -0.10], [0.19, 0.17], [0.46, 0.43], [0.65, 0.61],
  [0.65, 0.61], [0.42, 0.40], [0.18, 0.12], [0, -0.16], [0, -0.45], [0, -0.58],
].map(([x = 0, y = 0], i) => ({ x, y, time: 3 + i * 1.15, taken: false }));
const finishTime = trail.at(-1)!.time + 1.6;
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
  const motion = window.DeviceMotionEvent as (typeof DeviceMotionEvent & {
    requestPermission?: () => Promise<string>;
  }) | undefined;
  try { await motion?.requestPermission?.(); } catch { /* Arrow keys remain available. */ }
  recenter();
  keys.clear();
  for (const drop of trail) drop.taken = false;
  elapsed = collected = x = y = flash = 0;
  score.value = `Nectar 0 / ${trail.length}`;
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

  for (const drop of trail) {
    if (drop.taken || Math.abs(drop.time - elapsed) > 0.19) continue;
    if (Math.hypot(x - drop.x, y - drop.y) > 0.25) continue;
    drop.taken = true;
    flash = 1;
    score.value = `Nectar ${++collected} / ${trail.length}`;
  }
  if (elapsed < finishTime) return;
  active = false;
  hud.hidden = true;
  heading.textContent = 'Back at the hive!';
  instructions.textContent = `Nectar collected: ${collected} of ${trail.length}`;
  fly.textContent = 'Fly again';
  panel.hidden = false;
  fly.focus({ preventScroll: true });
}

function draw() {
  const middle = width / 2;
  const horizon = height * 0.65;
  const flightCenter = height * 0.49;
  const spanX = width * 0.40;
  const spanY = height * 0.31;
  const beeX = middle + x * spanX;
  const beeY = flightCenter - y * spanY;

  ctx.clearRect(0, 0, width, height);
  // Rows of grass rush out from the horizon as the bee flies.
  ctx.fillStyle = '#497a4136';
  for (let row = 0; row < 12; row++) {
    const depth = 1 - ((row / 12 + elapsed * 0.23) % 1);
    const scale = 1 / (1 + depth * 14);
    for (let column = -4; column <= 4; column++) {
      ctx.beginPath();
      ctx.ellipse(middle + column * width * 0.23 * scale, horizon + height * 0.52 * scale,
        15 * scale, 4 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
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
