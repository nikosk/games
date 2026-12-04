import roomUrl from '../assets/bedroom.webp';
import { brickCells, buildBounds, cellKey, footprint, nextBrick, placementAt, type Cell, type PlacedBrick } from './blocks';
import { HOME_VIEW, newBuild, openBuilds, readBuilds, writeBuild, type Build } from './builds';
import { paintBrick, paintNext, paintThumbnail } from './paint';
import './style.css';

type Mode = 'build' | 'pan' | 'remove';
type Edit = { kind: 'add' | 'remove'; brick: PlacedBrick; position: number; index: number; turn: number };

const canvas = document.querySelector<HTMLCanvasElement>('#room')!;
const ctx = canvas.getContext('2d')!;
const nextCanvas = document.querySelector<HTMLCanvasElement>('#next-brick')!;
const nextLabel = document.querySelector<HTMLSpanElement>('#next-label')!;
const drawer = document.querySelector<HTMLDialogElement>('#tools')!;
const shelf = document.querySelector<HTMLDivElement>('#builds')!;
const newButton = document.querySelector<HTMLButtonElement>('#new')!;
const undoButton = document.querySelector<HTMLButtonElement>('#undo')!;
const panButton = document.querySelector<HTMLButtonElement>('#pan')!;
const removeButton = document.querySelector<HTMLButtonElement>('#remove')!;
const notice = document.querySelector<HTMLDivElement>('#notice')!;
const room = new Image();
const known = new Map<string, Build>();
const occupied = new Map<string, PlacedBrick>();
const pointers = new Map<number, Cell>();
const undo: Edit[] = [];

let build = newBuild();
let database: IDBDatabase | undefined;
let ready = false;
let mode: Mode = 'build';
let navigating = false;
let aim: Cell | undefined;
let pulse: { brick: PlacedBrick; started: number } | undefined;
let audio: AudioContext | undefined;
let width = 1;
let height = 1;
let frame = 0;
let noticeTimer = 0;

function announce(message: string): void {
  clearTimeout(noticeTimer);
  notice.textContent = message;
  notice.hidden = false;
  noticeTimer = window.setTimeout(() => { notice.hidden = true; }, 3600);
}

function store(): void {
  if (!build.bricks.length && !known.has(build.id)) return;
  build.updated = Date.now();
  known.set(build.id, build);
  if (database) void writeBuild(database, build).catch(() => announce('This build could not be saved.'));
}

function indexBrick(brick: PlacedBrick): void {
  for (const [x, y] of brickCells(brick)) occupied.set(cellKey(brick.x + x, brick.y + y), brick);
}

function rebuildIndex(): void {
  occupied.clear();
  build.bricks.forEach(indexBrick);
}

function next() { return nextBrick(build.seed, build.index, build.turn); }
function baseScale(): number { return Math.min(width / 18, height / 13); }
function scale(): number { return baseScale() * build.view.zoom; }

function toWorld([x, y]: Cell): Cell {
  const step = scale();
  return [build.view.x + (x - width / 2) / step, build.view.y + (y - height / 2) / step];
}

function refresh(): void {
  canvas.dataset.mode = navigating ? 'pan' : mode;
  panButton.setAttribute('aria-pressed', String(mode === 'pan'));
  removeButton.setAttribute('aria-pressed', String(mode === 'remove'));
  undoButton.disabled = undo.length === 0;
  nextLabel.textContent = mode === 'build' ? 'Next' : 'Build';
  paintNext(nextCanvas, next());
  redraw();
}

function redraw(): void {
  if (!frame) frame = requestAnimationFrame(paint);
}

function paintBackground(floor: number): void {
  ctx.fillStyle = '#cccff3';
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = '#fdc284';
  ctx.fillRect(0, Math.max(0, floor), width, Math.max(0, height - floor));
  if (room.naturalWidth) {
    const imageHeight = Math.max(height, width / 2);
    ctx.drawImage(room, 0, floor - imageHeight * 0.822, width, imageHeight);
  }
}

function paint(time: number): void {
  frame = 0;
  const pixelX = canvas.width / width;
  const pixelY = canvas.height / height;
  const step = scale();
  const floor = height / 2 - build.view.y * step;
  const [left, top] = toWorld([0, 0]);
  const [right, bottom] = toWorld([width, height]);
  ctx.setTransform(pixelX, 0, 0, pixelY, 0, 0);
  paintBackground(floor);
  ctx.setTransform(step * pixelX, 0, 0, step * pixelY, -left * step * pixelX, -top * step * pixelY);
  if (step >= 12) {
    ctx.fillStyle = '#4c4a751f';
    const dot = 1.1 / step;
    for (let y = Math.ceil(top); y <= Math.min(0, bottom); y++) {
      for (let x = Math.ceil(left); x <= right; x++) ctx.fillRect(x - dot / 2, y - dot / 2, dot, dot);
    }
  }
  for (const brick of build.bricks) {
    if (brick.x > right || brick.x + 3 < left || brick.y > bottom || brick.y + 3 < top) continue;
    paintBrick(ctx, brick, brick.x, brick.y);
  }
  if (!drawer.open && !navigating && mode === 'build') {
    const target = aim ? toWorld(aim) : !build.bricks.length ? [0, -0.5] as const : undefined;
    const ghost = target && placementAt(next(), target, occupied);
    if (ghost) paintBrick(ctx, ghost, ghost.x, ghost.y, true);
  }
  if (pulse) {
    const fraction = Math.max(0, (time - pulse.started) / 250);
    if (fraction < 1) {
      const { brick } = pulse;
      const { width, height } = footprint(brickCells(brick));
      const inset = fraction * 0.22;
      ctx.strokeStyle = `rgb(255 254 234 / ${1 - fraction})`;
      ctx.lineWidth = 0.055;
      ctx.beginPath();
      ctx.roundRect(brick.x - inset, brick.y - inset, width + inset * 2, height + inset * 2, 0.14);
      ctx.stroke();
      redraw();
    } else pulse = undefined;
  }
}

function resize(): void {
  const bounds = canvas.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;
  width = bounds.width;
  height = bounds.height;
  const pixels = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.max(1, Math.round(width * pixels));
  canvas.height = Math.max(1, Math.round(height * pixels));
  redraw();
}

function pop(pitch: number): void {
  try {
    audio ??= new AudioContext();
    if (audio.state === 'suspended') void audio.resume().catch(() => undefined);
    const tone = audio.createOscillator();
    const gain = audio.createGain();
    const now = audio.currentTime;
    tone.frequency.setValueAtTime(pitch, now);
    tone.frequency.exponentialRampToValueAtTime(pitch * 0.44, now + 0.10);
    gain.gain.setValueAtTime(0.10, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    tone.connect(gain); gain.connect(audio.destination);
    tone.start(now); tone.stop(now + 0.13);
  } catch { /* The placed brick also flashes briefly. */ }
}

function edit(point: Cell): void {
  if (mode === 'build') {
    const brick = placementAt(next(), point, occupied);
    if (!brick) return;
    undo.push({ kind: 'add', brick, position: build.bricks.length, index: build.index, turn: build.turn });
    build.bricks.push(brick);
    indexBrick(brick);
    build.index++;
    build.turn = 0;
    pulse = { brick, started: performance.now() };
    pop(460);
  } else if (mode === 'remove') {
    const brick = occupied.get(cellKey(Math.floor(point[0]), Math.floor(point[1])));
    if (!brick) return;
    const position = build.bricks.indexOf(brick);
    undo.push({ kind: 'remove', brick, position, index: build.index, turn: build.turn });
    build.bricks.splice(position, 1);
    for (const [x, y] of brickCells(brick)) occupied.delete(cellKey(brick.x + x, brick.y + y));
    pulse = undefined;
    pop(230);
  }
  store();
  refresh();
}

function local(event: PointerEvent | WheelEvent): Cell {
  const bounds = canvas.getBoundingClientRect();
  return [event.clientX - bounds.left, event.clientY - bounds.top];
}

function gesture(): { center: Cell; span: number } {
  const [first, second] = pointers.values();
  if (!second) return { center: first!, span: 0 };
  return {
    center: [(first![0] + second[0]) / 2, (first![1] + second[1]) / 2],
    span: Math.hypot(first![0] - second[0], first![1] - second[1]),
  };
}

function moveView(from: Cell, to: Cell, factor: number): void {
  const [x, y] = toWorld(from);
  const zoom = Math.max(Math.min(0.025, build.view.zoom), Math.min(5, build.view.zoom * factor));
  const step = baseScale() * zoom;
  build.view = { x: x - (to[0] - width / 2) / step, y: y - (to[1] - height / 2) / step, zoom };
  redraw();
}

canvas.addEventListener('pointerdown', (event) => {
  if (!ready || drawer.open || (event.pointerType === 'mouse' && event.button !== 0)) return;
  const point = local(event);
  pointers.set(event.pointerId, point);
  canvas.setPointerCapture(event.pointerId);
  navigating = navigating || mode === 'pan' || pointers.size > 1;
  canvas.dataset.mode = navigating ? 'pan' : mode;
  aim = navigating ? undefined : point;
  redraw();
});
canvas.addEventListener('pointermove', (event) => {
  const point = local(event);
  if (!pointers.has(event.pointerId)) {
    if (event.pointerType === 'mouse' && pointers.size === 0) { aim = point; redraw(); }
    return;
  }
  const before = gesture();
  pointers.set(event.pointerId, point);
  if (!navigating) { aim = point; redraw(); return; }
  const after = gesture();
  const factor = before.span > 5 && after.span > 5 ? after.span / before.span : 1;
  moveView(before.center, after.center, factor);
});
function release(event: PointerEvent): void {
  if (!pointers.delete(event.pointerId)) return;
  if (navigating) {
    if (!pointers.size) { navigating = false; canvas.dataset.mode = mode; store(); }
  } else if (event.type === 'pointerup' && !drawer.open) {
    const [x, y] = local(event);
    if (x >= 0 && x < width && y >= 0 && y < height) edit(toWorld([x, y]));
  }
  aim = undefined;
  redraw();
}
canvas.addEventListener('pointerup', release);
canvas.addEventListener('pointercancel', release);
canvas.addEventListener('lostpointercapture', release);
canvas.addEventListener('pointerleave', () => { if (!pointers.size) { aim = undefined; redraw(); } });
canvas.addEventListener('wheel', (event) => {
  event.preventDefault();
  const point = local(event);
  const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? height : 1);
  moveView(point, point, Math.exp(-Math.max(-180, Math.min(180, delta)) * 0.004));
  store();
}, { passive: false });

function select(buildToOpen: Build): void {
  build = buildToOpen;
  mode = 'build';
  aim = undefined;
  pulse = undefined;
  undo.length = 0;
  rebuildIndex();
  refresh();
}

function openShelf(): void {
  shelf.replaceChildren(newButton);
  const sorted = [...known.values()].sort((a, b) => b.updated - a.updated);
  sorted.forEach((saved, index) => {
    const card = document.createElement('button');
    const image = document.createElement('canvas');
    image.width = 124;
    image.height = 82;
    image.setAttribute('aria-hidden', 'true');
    paintThumbnail(image, saved.bricks);
    card.type = 'button';
    card.className = 'build';
    card.setAttribute('aria-label', `Build ${index + 1}`);
    if (saved.id === build.id) card.setAttribute('aria-current', 'true');
    card.append(image);
    card.addEventListener('click', () => { select(saved); store(); drawer.close(); });
    shelf.append(card);
  });
  aim = undefined;
  drawer.showModal();
  redraw();
}

document.querySelector('#open-tools')!.addEventListener('click', () => { if (ready) openShelf(); });
document.querySelector('#done')!.addEventListener('click', () => drawer.close());
drawer.addEventListener('close', redraw);
newButton.addEventListener('click', () => { select(newBuild()); drawer.close(); });
panButton.addEventListener('click', () => { mode = mode === 'pan' ? 'build' : 'pan'; drawer.close(); refresh(); });
removeButton.addEventListener('click', () => { mode = mode === 'remove' ? 'build' : 'remove'; drawer.close(); refresh(); });
document.querySelector('#fit')!.addEventListener('click', () => {
  const bounds = buildBounds(build.bricks);
  build.view = bounds ? {
    x: (bounds.left + bounds.right) / 2,
    y: (bounds.top + bounds.bottom) / 2,
    zoom: Math.min(1, width * 0.77 / ((bounds.right - bounds.left) * baseScale()),
      height * 0.72 / ((bounds.bottom - bounds.top) * baseScale())),
  } : { ...HOME_VIEW };
  store();
  drawer.close();
  redraw();
});
document.querySelector('#turn')!.addEventListener('click', () => {
  if (!ready) return;
  if (mode === 'build') build.turn = (build.turn + 1) % 4;
  mode = 'build';
  store();
  refresh();
});
document.querySelector('#build-mode')!.addEventListener('click', () => { mode = 'build'; refresh(); });
document.querySelector('#skip')!.addEventListener('click', () => {
  if (!ready) return;
  mode = 'build';
  build.index++;
  build.turn = 0;
  store();
  refresh();
});
undoButton.addEventListener('click', () => {
  const change = undo.pop();
  if (!change) return;
  if (change.kind === 'add') {
    build.bricks.splice(change.position, 1);
    build.index = change.index;
    build.turn = change.turn;
  } else build.bricks.splice(change.position, 0, change.brick);
  pulse = undefined;
  rebuildIndex();
  store();
  refresh();
});

room.addEventListener('load', redraw);
room.src = roomUrl;
new ResizeObserver(resize).observe(canvas);
resize();
paintNext(nextCanvas, next());
try {
  database = await openBuilds();
  const saved = await readBuilds(database);
  for (const item of saved) known.set(item.id, item);
  saved.sort((a, b) => b.updated - a.updated);
  if (saved[0]) select(saved[0]);
} catch { announce('Builds cannot be saved on this device.'); }
ready = true;
refresh();
