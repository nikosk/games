import './style.css';
import { drawCroc, drawHat, paintBed, paintLake } from './art';
import { hats, home, keepInLake, lakePath, start, world, type Point } from './lake';

const canvas = document.querySelector<HTMLCanvasElement>('#lake')!;
const ctx = canvas.getContext('2d', { alpha: false })!;
const map = document.querySelector<HTMLCanvasElement>('#map')!;
const mapCtx = map.getContext('2d')!;
const bed = document.querySelector<HTMLCanvasElement>('#bed')!.getContext('2d')!;
const dialog = document.querySelector<HTMLDialogElement>('#bedtime')!;
const tally = document.querySelector<HTMLSpanElement>('#tally')!;
const message = document.querySelector<HTMLParagraphElement>('#message')!;
const controls = document.querySelector<HTMLParagraphElement>('#controls')!;
const sound = document.querySelector<HTMLButtonElement>('#sound')!;

document.body.classList.toggle('in-shelf', window.parent !== window);

const lake = document.createElement('canvas');
const artScale = .75;
lake.width = world.width * artScale;
lake.height = Math.ceil(world.height * artScale);
const lakeCtx = lake.getContext('2d', { alpha: false })!;
lakeCtx.scale(artScale, artScale);
paintLake(lakeCtx);

const mapBackground = document.createElement('canvas');
mapBackground.width = map.width;
mapBackground.height = map.height;
const mapBg = mapBackground.getContext('2d')!;
const mapScale = map.width / world.width;
mapBg.scale(mapScale, map.height / world.height);
mapBg.fillStyle = '#527e65';
mapBg.fillRect(0, 0, world.width, world.height);
lakePath(mapBg, 24);
mapBg.fillStyle = '#c9ca89';
mapBg.fill();
lakePath(mapBg);
mapBg.fillStyle = '#438f99';
mapBg.fill();

const player = { ...start, heading: -.25, moving: 0 };
const camera = { ...start };
const keys = new Set<string>();
const movementKeys = ['arrowleft', 'arrowright', 'arrowup', 'arrowdown', 'a', 'd', 'w', 's'];
let pointer: (Point & { id: number; since: number; steering: boolean }) | null = null;
let destination: Point | null = null;
let count = 0;
let equipped: (typeof hats)[number] | null = null;
let pickedAt = -10;
let wentHomeAt: number | null = null;
let time = 0;
let lastFrame = 0;
let lastWake = 0;
let width = 0;
let height = 0;
let zoom = 1;
let pixelRatio = 1;
let audio: AudioContext | undefined;
let soundOn = true;
const wakes: (Point & { at: number; heading: number })[] = [];
const pickups: (Point & { at: number })[] = [];

function unlockAudio() {
  if (!soundOn || !('AudioContext' in window)) return;
  audio ??= new AudioContext();
  if (audio.state === 'suspended') void audio.resume().catch(() => undefined);
}

function chime(notes: number[]) {
  if (!audio || !soundOn || audio.state !== 'running') return;
  const startTime = audio.currentTime;
  for (const [i, note] of notes.entries()) {
    const when = startTime + i * .12;
    const oscillator = audio.createOscillator();
    const volume = audio.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.value = 440 * 2 ** ((note - 69) / 12);
    volume.gain.setValueAtTime(.001, when);
    volume.gain.exponentialRampToValueAtTime(.13, when + .018);
    volume.gain.exponentialRampToValueAtTime(.001, when + .31);
    oscillator.connect(volume).connect(audio.destination);
    oscillator.start(when);
    oscillator.stop(when + .32);
  }
}

function resize() {
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.round(width * pixelRatio));
  canvas.height = Math.max(1, Math.round(height * pixelRatio));
  zoom = Math.max(.58, Math.min(1.38, width / 910, height / 550));
}

function pointOnLake(x: number, y: number) {
  return keepInLake(camera.x + (x - width / 2) / zoom, camera.y + (y - height / 2) / zoom);
}

function distance(a: Point, b: Point) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function updateTally() {
  tally.innerHTML = count + ' <small>/ ' + hats.length + '</small>';
  tally.parentElement!.setAttribute('aria-label', count + ' of ' + hats.length + ' hats collected');
}

function reset() {
  for (const hat of hats) hat.collected = false;
  Object.assign(player, start, { heading: -.25, moving: 0 });
  Object.assign(camera, start);
  pointer = null;
  destination = null;
  equipped = null;
  count = 0;
  pickedAt = -10;
  wentHomeAt = null;
  wakes.length = 0;
  pickups.length = 0;
  keys.clear();
  message.textContent = 'Collect the floating hats!';
  message.classList.remove('go-home');
  controls.classList.remove('dismissed');
  updateTally();
}

function beginSwim() {
  unlockAudio();
  controls.classList.add('dismissed');
}

canvas.addEventListener('pointerdown', (event) => {
  if (pointer || wentHomeAt !== null || event.button !== 0) return;
  beginSwim();
  canvas.setPointerCapture(event.pointerId);
  pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, since: time, steering: false };
  destination = pointOnLake(pointer.x, pointer.y);
});
canvas.addEventListener('pointermove', (event) => {
  if (pointer?.id !== event.pointerId) return;
  if (Math.hypot(event.clientX - pointer.x, event.clientY - pointer.y) > 2) pointer.steering = true;
  pointer.x = event.clientX;
  pointer.y = event.clientY;
});
function releasePointer(event: PointerEvent) {
  if (pointer?.id !== event.pointerId) return;
  if (pointer.steering || event.type === 'pointercancel') destination = null;
  pointer = null;
}
for (const name of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) {
  canvas.addEventListener(name, releasePointer);
}

map.addEventListener('click', (event) => {
  if (wentHomeAt !== null) return;
  const bounds = map.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width * world.width;
  const y = (event.clientY - bounds.top) / bounds.height * world.height;
  if (count === hats.length && distance({ x, y }, home) < 225) {
    destination = home;
  } else {
    let spot = keepInLake(x, y);
    let snapDistance = 115;
    for (const hat of hats) {
      if (hat.collected) continue;
      const gap = distance({ x, y }, hat);
      if (gap < snapDistance) {
        spot = hat;
        snapDistance = gap;
      }
    }
    destination = spot;
  }
  beginSwim();
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (!movementKeys.includes(key) || event.altKey || event.ctrlKey || event.metaKey || wentHomeAt !== null) return;
  event.preventDefault();
  beginSwim();
  keys.add(key);
  destination = null;
});
window.addEventListener('keyup', (event) => keys.delete(event.key.toLowerCase()));
window.addEventListener('blur', () => {
  keys.clear();
  if (pointer?.steering) destination = null;
  pointer = null;
});
window.addEventListener('resize', resize);

sound.addEventListener('click', () => {
  soundOn = !soundOn;
  sound.setAttribute('aria-pressed', String(soundOn));
  if (soundOn) {
    unlockAudio();
    chime([76]);
  }
});
dialog.addEventListener('cancel', (event) => event.preventDefault());
document.querySelector('#again')!.addEventListener('click', () => {
  dialog.close();
  reset();
});

function move(dt: number) {
  if (pointer && (pointer.steering || time - pointer.since > .23)) {
    pointer.steering = true;
    destination = pointOnLake(pointer.x, pointer.y);
  }
  const dx = Number(keys.has('arrowright') || keys.has('d')) - Number(keys.has('arrowleft') || keys.has('a'));
  const dy = Number(keys.has('arrowdown') || keys.has('s')) - Number(keys.has('arrowup') || keys.has('w'));
  const keyboard = dx !== 0 || dy !== 0;
  const x = keyboard ? dx : (destination?.x ?? player.x) - player.x;
  const y = keyboard ? dy : (destination?.y ?? player.y) - player.y;
  const length = Math.hypot(x, y);
  let speed = 0;
  if (length > 2 || keyboard) {
    const heading = Math.atan2(y, x);
    const turn = heading - player.heading;
    player.heading += Math.atan2(Math.sin(turn), Math.cos(turn)) * Math.min(dt * 14, 1);
    const step = keyboard ? 350 * dt : Math.min(length, 350 * dt);
    const spot = keepInLake(player.x + x / length * step, player.y + y / length * step);
    speed = Math.min(1, distance(player, spot) / Math.max(dt * 300, .1));
    Object.assign(player, spot);
  } else if (!pointer) {
    destination = null;
  }
  player.moving += (speed - player.moving) * Math.min(dt * 8, 1);
  if (speed > .1 && time - lastWake > .063) {
    wakes.push({
      x: player.x - Math.cos(player.heading) * 55,
      y: player.y - Math.sin(player.heading) * 55,
      heading: player.heading,
      at: time,
    });
    lastWake = time;
  }
}

function update(dt: number) {
  if (wentHomeAt === null) {
    move(dt);
    for (const hat of hats) {
      if (hat.collected || distance(player, hat) > 52) continue;
      hat.collected = true;
      equipped = hat;
      pickedAt = time;
      pickups.push({ x: hat.x, y: hat.y, at: time });
      count++;
      updateTally();
      if (count === hats.length) {
        message.textContent = 'All hats found! Swim home to sleep.';
        message.classList.add('go-home');
        chime([72, 76, 79, 84]);
      } else {
        const note = 71 + count % 5;
        chime([note, note + 5]);
      }
    }
    if (count === hats.length && distance(player, home) < 47) {
      wentHomeAt = time;
      destination = null;
      pointer = null;
      keys.clear();
      message.textContent = 'Home at last!';
      chime([79, 76, 72, 67, 60]);
    }
  } else {
    player.moving *= Math.max(0, 1 - dt * 5);
    if (time - wentHomeAt > .95 && !dialog.open) dialog.showModal();
  }
  const focus = wentHomeAt !== null ? home : player;
  const halfWidth = width / (2 * zoom);
  const halfHeight = height / (2 * zoom);
  const x = halfWidth * 2 > world.width ? world.x : Math.max(halfWidth, Math.min(world.width - halfWidth, focus.x));
  const y = halfHeight * 2 > world.height ? world.y : Math.max(halfHeight, Math.min(world.height - halfHeight, focus.y));
  const follow = 1 - Math.exp(-dt * 6);
  camera.x += (x - camera.x) * follow;
  camera.y += (y - camera.y) * follow;
  while (wakes[0] && time - wakes[0].at > .88) wakes.shift();
  while (pickups[0] && time - pickups[0].at > .65) pickups.shift();
}

function circle(context: CanvasRenderingContext2D, x: number, y: number, radius: number, color: string) {
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.fillStyle = color;
  context.fill();
}

function ripple(x: number, y: number, radius: number, color: string, thickness = 2) {
  ctx.beginPath();
  ctx.ellipse(x, y, radius, radius * .32, 0, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = thickness;
  ctx.stroke();
}

function paintMap() {
  const scaleY = map.height / world.height;
  mapCtx.drawImage(mapBackground, 0, 0);
  mapCtx.fillStyle = '#e0f6e826';
  mapCtx.fillRect((camera.x - width / (2 * zoom)) * mapScale, (camera.y - height / (2 * zoom)) * scaleY,
    width / zoom * mapScale, height / zoom * scaleY);
  for (const hat of hats) if (!hat.collected) circle(mapCtx, hat.x * mapScale, hat.y * scaleY, 1.7, '#ffe2a0');
  const x = home.x * mapScale;
  const y = home.y * scaleY;
  if (count === hats.length) circle(mapCtx, x, y, 7 + Math.sin(time * 5) * 2, '#fff0a15e');
  mapCtx.fillStyle = '#ffd8a1';
  mapCtx.fillRect(x - 3.5, y - 2, 7, 6);
  mapCtx.beginPath();
  mapCtx.moveTo(x - 5, y - 1);
  mapCtx.lineTo(x, y - 6);
  mapCtx.lineTo(x + 5, y - 1);
  mapCtx.fillStyle = '#ef9877';
  mapCtx.fill();
  circle(mapCtx, player.x * mapScale, player.y * scaleY, 4.3, '#25594f');
  circle(mapCtx, player.x * mapScale, player.y * scaleY, 2.8, '#baff9b');
}

function paintGuide(focus: Point) {
  const x = (focus.x - camera.x) * zoom;
  const y = (focus.y - camera.y) * zoom;
  const maxX = width / 2 - 42;
  const maxY = height / 2 - 59;
  const factor = Math.min(maxX / Math.abs(x), maxY / Math.abs(y));
  if (factor >= 1 || factor <= 0) return;
  const screenX = width / 2 + x * factor;
  const screenY = Math.max(width <= 650 ? 152 : 105, Math.min(height - 54, height / 2 + y * factor));
  ctx.save();
  ctx.translate(screenX, screenY);
  circle(ctx, 0, 0, 19, '#16484de8');
  ctx.beginPath();
  ctx.arc(0, 0, 19, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffe3a2';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  if (focus === home) {
    ctx.fillStyle = '#ffe3a2';
    ctx.fillRect(-6, -2, 12, 9);
    ctx.beginPath();
    ctx.moveTo(-9, -1);
    ctx.lineTo(0, -9);
    ctx.lineTo(9, -1);
    ctx.fillStyle = '#f59d7b';
    ctx.fill();
  } else {
    ctx.scale(.42, .42);
    drawHat(ctx, 0, 0);
    ctx.scale(1 / .42, 1 / .42);
  }
  ctx.rotate(Math.atan2(y, x));
  ctx.beginPath();
  ctx.moveTo(20, -6);
  ctx.lineTo(28, 0);
  ctx.lineTo(20, 6);
  ctx.fillStyle = '#ffe3a2';
  ctx.fill();
  ctx.restore();
}

function paint() {
  ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  ctx.fillStyle = '#527e65';
  ctx.fillRect(0, 0, width, height);
  ctx.save();
  ctx.translate(width / 2 - camera.x * zoom, height / 2 - camera.y * zoom);
  ctx.scale(zoom, zoom);
  ctx.drawImage(lake, 0, 0, world.width, world.height);
  const homeReady = count === hats.length;
  if (homeReady && wentHomeAt === null) {
    ripple(home.x, home.y + 5, 37 + 8 * Math.sin(time * 5), '#ffe3a6dd', 4);
    ripple(home.x, home.y + 4, 56 + 8 * Math.sin(time * 5), '#ffe3a67a');
  }

  let guide: Point | null = null;
  let nearest = Infinity;
  for (const [i, hat] of hats.entries()) {
    if (hat.collected) continue;
    const dx = Math.abs(hat.x - camera.x);
    const dy = Math.abs(hat.y - camera.y);
    const gap = distance(player, hat);
    if (gap < nearest) {
      nearest = gap;
      guide = hat;
    }
    if (dx * zoom > width / 2 + 55 || dy * zoom > height / 2 + 55) continue;
    const phase = time * 2.9 + i * 1.62;
    ripple(hat.x, hat.y + 12, 32 + 5 * Math.sin(phase), '#d6f9dc80');
    circle(ctx, hat.x, hat.y, 30, '#fff7b735');
    ctx.save();
    ctx.translate(hat.x, hat.y + Math.sin(phase) * 4);
    ctx.rotate(.13 * Math.sin(phase * .73));
    drawHat(ctx, hat.kind, hat.color);
    ctx.restore();
  }

  for (const wake of wakes) {
    const age = (time - wake.at) / .88;
    ctx.save();
    ctx.translate(wake.x, wake.y);
    ctx.rotate(wake.heading);
    ctx.globalAlpha = (1 - age) * .64;
    ctx.strokeStyle = '#d9f9e3';
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    const spread = 11 + age * 23;
    ctx.beginPath();
    ctx.moveTo(-17 * age, -spread);
    ctx.quadraticCurveTo(7, -spread / 2, 8, 0);
    ctx.quadraticCurveTo(7, spread / 2, -17 * age, spread);
    ctx.stroke();
    ctx.restore();
  }

  if (destination && !pointer && distance(player, destination) > 24) {
    ripple(destination.x, destination.y, 13 + 3 * Math.sin(time * 9), '#d6f9d5a8');
  }
  ctx.save();
  ctx.translate(player.x, player.y);
  ctx.rotate(player.heading);
  drawCroc(ctx, time, player.moving);
  ctx.restore();
  if (equipped) {
    const pop = Math.max(0, 1 - (time - pickedAt) / .42);
    ctx.save();
    ctx.translate(player.x, player.y - 20 - 31 * pop);
    ctx.rotate(Math.sin(time * 3) * .08);
    ctx.scale(.56 + .34 * pop, .56 + .34 * pop);
    drawHat(ctx, equipped.kind, equipped.color);
    ctx.restore();
  }
  for (const pickup of pickups) {
    const phase = (time - pickup.at) / .65;
    ctx.globalAlpha = 1 - phase;
    for (let i = 0; i < 10; i++) {
      const angle = i * Math.PI / 5;
      const radius = 14 + 53 * phase;
      circle(ctx, pickup.x + Math.cos(angle) * radius, pickup.y + Math.sin(angle) * radius - phase * 25,
        2 + (i % 3), i % 2 ? '#fff1aa' : '#f8ae91');
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();

  if (wentHomeAt !== null) {
    ctx.fillStyle = 'rgba(25, 50, 81, ' + Math.min(.38, (time - wentHomeAt) * .38) + ')';
    ctx.fillRect(0, 0, width, height);
  } else if (homeReady || guide) {
    paintGuide(homeReady ? home : guide!);
  }
}

function frame(now: number) {
  const dt = lastFrame ? Math.min((now - lastFrame) / 1000, .05) : 0;
  lastFrame = now;
  time += dt;
  if (dialog.open) {
    paintBed(bed, time);
  } else {
    update(dt);
    paint();
    paintMap();
    if (dialog.open) paintBed(bed, time);
  }
  requestAnimationFrame(frame);
}

resize();
reset();
requestAnimationFrame(frame);
