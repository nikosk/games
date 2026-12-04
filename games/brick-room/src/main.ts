import roomUrl from '../assets/bedroom-panorama.webp';
import { BRICK_CHOICES, buildBounds, nextBrick, type Cell } from './blocks';
import { HOME_VIEW, newBuild, openBuilds, readBuilds, writeBuild, type Build } from './builds';
import { paintBrick, paintBrickPreview, paintThumbnail } from './paint';
import { BrickPhysics, brickPose, makePhysicalBrick, physicsStep, type PhysicalBrick } from './physics';
import './style.css';

type Mode = 'build' | 'pan';
type Edit = Pick<Build, 'bricks' | 'index' | 'turn'> & { choice: Build['choice']; selectedIndex: number };
type Grab = { piece: PhysicalBrick; offset: Cell };
type BrickMove = Grab & { kind: 'move'; pointer: number; before: Edit; moved: boolean };
type Drag = BrickMove | { kind: 'tray'; pointer: number; piece: PhysicalBrick; at: Cell };

const canvas = document.querySelector<HTMLCanvasElement>('#room')!;
const ctx = canvas.getContext('2d')!;
const brickButton = document.querySelector<HTMLButtonElement>('#build-mode')!;
const brickPreview = document.querySelector<HTMLCanvasElement>('#brick-preview')!;
const drawer = document.querySelector<HTMLDialogElement>('#tools')!;
const picker = document.querySelector<HTMLDialogElement>('#brick-picker')!;
const choices = document.querySelector<HTMLDivElement>('#brick-choices')!;
const shelf = document.querySelector<HTMLDivElement>('#builds')!;
const newButton = document.querySelector<HTMLButtonElement>('#new')!;
const undoButton = document.querySelector<HTMLButtonElement>('#undo')!;
const panButton = document.querySelector<HTMLButtonElement>('#pan')!;
const rotateButton = document.querySelector<HTMLButtonElement>('#turn')!;
const deleteButton = document.querySelector<HTMLButtonElement>('#delete-brick')!;
const notice = document.querySelector<HTMLDivElement>('#notice')!;
const room = new Image();
const known = new Map<string, Build>();
const pointers = new Map<number, Cell>();
const undo: Edit[] = [];
const floorInPanorama = 586.5 / 724;
const dragThreshold = 10;

let build = newBuild();
let physics = new BrickPhysics();
let database: IDBDatabase | undefined;
let ready = false;
let mode: Mode = 'build';
let navigating = false;
let drag: Drag | undefined;
let selected: PhysicalBrick | undefined;
let press: { at: Cell; grab?: Grab } | undefined;
let aim: Cell | undefined;
let pulse: { piece: PhysicalBrick; started: number } | undefined;
let audio: AudioContext | undefined;
let width = 1;
let height = 1;
let frame = 0;
let noticeTimer = 0;
let holdTimer = 0;
let lastTick: number | undefined;
let elapsed = 0;
let lastSave = 0;

function announce(message: string): void {
  clearTimeout(noticeTimer);
  notice.textContent = message;
  notice.hidden = false;
  noticeTimer = window.setTimeout(() => { notice.hidden = true; }, 3600);
}

function store(): void {
  if (drag?.kind === 'move') return;
  build.bricks = physics.snapshot();
  if (!build.bricks.length && !known.has(build.id)) return;
  build.updated = Date.now();
  known.set(build.id, build);
  lastSave = performance.now();
  if (database) void writeBuild(database, build).catch(() => announce('This build could not be saved.'));
}

function advancePhysics(time: number): void {
  if (!physics.active) { lastTick = undefined; elapsed = 0; return; }
  elapsed += lastTick === undefined ? physicsStep : Math.min(Math.max(0, time - lastTick), 4 * physicsStep);
  lastTick = time;
  while (elapsed >= physicsStep && physics.active) {
    physics.step();
    elapsed -= physicsStep;
  }
  if (!physics.active || time - lastSave > 350) store();
  if (physics.active) redraw();
}

function currentBrick() {
  return build.choice ? { ...build.choice, turn: build.turn } : nextBrick(build.seed, build.index, build.turn);
}
function baseScale(): number { return Math.min(width / 18, height / 13); }
function scale(): number { return baseScale() * build.view.zoom; }
function distance([x, y]: Cell, [toX, toY]: Cell): number { return Math.hypot(x - toX, y - toY); }

function toWorld([x, y]: Cell): Cell {
  const step = scale();
  return [build.view.x + (x - width / 2) / step, build.view.y + (y - height / 2) / step];
}

function refresh(): void {
  canvas.dataset.mode = navigating ? 'pan' : mode;
  panButton.setAttribute('aria-pressed', String(mode === 'pan'));
  undoButton.disabled = undo.length === 0;
  deleteButton.hidden = !selected;
  const rotateName = selected ? 'Rotate selected brick' : 'Rotate current brick';
  rotateButton.setAttribute('aria-label', rotateName);
  rotateButton.title = rotateName;
  paintBrickPreview(brickPreview, currentBrick());
  redraw();
}

function redraw(): void {
  if (!frame) frame = requestAnimationFrame(paint);
}

function paintBackground(floor: number, step: number): void {
  ctx.fillStyle = '#cacef4';
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = '#fdc682';
  ctx.fillRect(0, Math.max(0, floor), width, Math.max(0, height - floor));
  if (room.naturalWidth) {
    const aspect = room.naturalWidth / room.naturalHeight;
    const imageHeight = Math.max(height, width * 1.65 / aspect);
    const imageWidth = imageHeight * aspect;
    const top = floor - imageHeight * floorInPanorama;
    const origin = (width - imageWidth) / 2 - build.view.x * step * 0.4;
    // Bare walls at the mirrored edges keep the panorama continuous when panning far from home.
    for (let tile = Math.floor(-origin / imageWidth); origin + tile * imageWidth < width; tile++) {
      const left = origin + tile * imageWidth;
      ctx.save();
      ctx.translate(left + (tile % 2 ? imageWidth : 0), top);
      if (tile % 2) ctx.scale(-1, 1);
      ctx.drawImage(room, 0, 0, imageWidth, imageHeight);
      ctx.restore();
    }
  }
}

function paint(time: number): void {
  frame = 0;
  advancePhysics(time);
  const pixelX = canvas.width / width;
  const pixelY = canvas.height / height;
  const step = scale();
  const floor = height / 2 - build.view.y * step;
  const [left, top] = toWorld([0, 0]);
  const [right, bottom] = toWorld([width, height]);
  ctx.setTransform(pixelX, 0, 0, pixelY, 0, 0);
  paintBackground(floor, step);
  ctx.setTransform(step * pixelX, 0, 0, step * pixelY, -left * step * pixelX, -top * step * pixelY);
  const held = drag?.kind === 'move' ? drag.piece : undefined;
  for (const piece of physics.pieces) {
    const brick = brickPose(piece);
    if (brick.x - 3 > right || brick.x + 4 < left || brick.y - 3 > bottom || brick.y + 4 < top) continue;
    paintBrick(ctx, brick, brick.x, brick.y, { angle: brick.angle ?? 0, selected: piece === selected });
  }
  const trayBrick = drag?.kind === 'tray' && aim ? drag.piece : undefined;
  brickButton.classList.toggle('is-dragging', !!trayBrick);
  canvas.classList.toggle('is-dragging', !!held || !!trayBrick);
  if (trayBrick && aim) {
    const canDrop = physics.positionDrop(trayBrick, toWorld(aim));
    const brick = brickPose(trayBrick);
    paintBrick(ctx, brick, brick.x, brick.y, { faded: !canDrop });
  }
  if (pulse) {
    const fraction = Math.max(0, (time - pulse.started) / 250);
    if (fraction < 1) {
      const { piece } = pulse;
      const brick = brickPose(piece);
      const { width, height } = piece.size;
      const inset = fraction * 0.22;
      ctx.save();
      ctx.translate(brick.x + piece.pivot[0], brick.y + piece.pivot[1]);
      ctx.rotate(brick.angle ?? 0);
      ctx.strokeStyle = `rgb(255 254 234 / ${1 - fraction})`;
      ctx.lineWidth = 0.055;
      ctx.beginPath();
      ctx.roundRect(-piece.pivot[0] - inset, -piece.pivot[1] - inset, width + inset * 2, height + inset * 2, 0.14);
      ctx.stroke();
      ctx.restore();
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

function beforeEdit(): Edit {
  return {
    bricks: physics.snapshot(), index: build.index, turn: build.turn, choice: build.choice,
    selectedIndex: selected ? physics.pieces.indexOf(selected) : -1,
  };
}

function saveEdit(before: Edit): void {
  undo.push(before);
  if (undo.length > 25) undo.shift();
  store();
  refresh();
}

function restorePhysics(bricks: Build['bricks'], selectedIndex = -1): void {
  physics = new BrickPhysics(bricks);
  selected = physics.pieces[selectedIndex];
  lastTick = undefined;
  elapsed = 0;
  pulse = undefined;
}

function cancelDrag(): void {
  clearTimeout(holdTimer);
  if (drag?.kind === 'move') restorePhysics(drag.before.bricks, drag.before.selectedIndex);
  drag = undefined;
  press = undefined;
  aim = undefined;
}

function moveBrick(move: BrickMove, point: Cell): void {
  const [x, y] = toWorld(point);
  if (physics.moveHeld(move.piece, [x + move.offset[0], y + move.offset[1]])) move.moved = true;
}

function drop(piece: PhysicalBrick, point: Cell): void {
  if (!physics.positionDrop(piece, point)) return;
  const before = beforeEdit();
  physics.add(piece);
  build.index++;
  build.turn = 0;
  delete build.choice;
  pulse = { piece, started: performance.now() };
  pop(460);
  saveEdit(before);
}

function touchBrick(point: Cell): void {
  const piece = physics.pieceAt(point);
  if (piece && piece === selected) {
    const before = beforeEdit();
    pulse = { piece, started: performance.now() };
    if (physics.straighten(piece)) {
      pop(330);
      saveEdit(before);
    }
  } else {
    selected = piece;
    refresh();
  }
}

function local(event: PointerEvent | WheelEvent): Cell {
  const bounds = canvas.getBoundingClientRect();
  return [event.clientX - bounds.left, event.clientY - bounds.top];
}

function isOverRoom(event: PointerEvent): boolean {
  return document.elementFromPoint(event.clientX, event.clientY) === canvas;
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
  if (!ready || drawer.open || picker.open || (event.pointerType === 'mouse' && event.button !== 0)) return;
  const point = local(event);
  pointers.set(event.pointerId, point);
  canvas.setPointerCapture(event.pointerId);
  navigating = navigating || mode === 'pan' || pointers.size > 1;
  canvas.dataset.mode = navigating ? 'pan' : mode;
  if (navigating) cancelDrag();
  else {
    press = { at: point };
    const world = toWorld(point);
    const piece = physics.pieceAt(world);
    if (piece) {
      const { x, y } = brickPose(piece);
      press.grab = { piece, offset: [x - world[0], y - world[1]] };
    }
  }
  redraw();
});
brickButton.addEventListener('pointerdown', (event) => {
  if (!ready || drawer.open || picker.open || pointers.size || event.button !== 0) return;
  mode = 'build';
  selected = undefined;
  const { pointerId } = event;
  const at = local(event);
  drag = { kind: 'tray', pointer: pointerId, piece: makePhysicalBrick(currentBrick()), at };
  pointers.set(pointerId, at);
  canvas.setPointerCapture(pointerId);
  holdTimer = window.setTimeout(() => {
    if (drag?.kind !== 'tray' || drag.pointer !== pointerId) return;
    pointers.delete(pointerId);
    cancelDrag();
    if (canvas.hasPointerCapture(pointerId)) canvas.releasePointerCapture(pointerId);
    openPicker();
  }, 450);
  aim = undefined;
  refresh();
});
for (const element of [brickButton, canvas]) element.addEventListener('contextmenu', event => event.preventDefault());
canvas.addEventListener('pointermove', (event) => {
  if (!pointers.has(event.pointerId)) return;
  const point = local(event);
  const before = gesture();
  pointers.set(event.pointerId, point);
  if (!navigating) {
    const inRoom = isOverRoom(event);
    if (!drag && inRoom && press?.grab && distance(point, press.at) >= dragThreshold) {
      if (physics.active) store();
      selected = press.grab.piece;
      drag = { kind: 'move', pointer: event.pointerId, ...press.grab, before: beforeEdit(), moved: false };
      physics.hold(drag.piece);
      refresh();
    }
    if (drag?.kind === 'tray') {
      const moving = distance(drag.at, point) >= dragThreshold;
      if (moving) clearTimeout(holdTimer);
      aim = moving && inRoom ? point : undefined;
    }
    if (drag?.kind === 'move' && inRoom) moveBrick(drag, point);
    if (drag) redraw();
    return;
  }
  const after = gesture();
  const factor = before.span > 5 && after.span > 5 ? after.span / before.span : 1;
  moveView(before.center, after.center, factor);
});
function release(event: PointerEvent): void {
  if (!pointers.delete(event.pointerId)) return;
  clearTimeout(holdTimer);
  const finishing = drag?.pointer === event.pointerId ? drag : undefined;
  if (navigating) {
    if (!pointers.size) { navigating = false; canvas.dataset.mode = mode; store(); }
  } else if (event.type === 'pointerup' && !drawer.open && !picker.open && isOverRoom(event)) {
    const point = local(event);
    drag = undefined;
    if (finishing?.kind === 'tray') {
      if (distance(finishing.at, point) >= dragThreshold) drop(finishing.piece, toWorld(point));
    } else if (finishing?.kind === 'move') {
      moveBrick(finishing, point);
      physics.release(finishing.piece);
      if (finishing.moved) saveEdit(finishing.before);
    } else if (press && distance(point, press.at) < dragThreshold) touchBrick(toWorld(point));
  } else cancelDrag();
  press = undefined;
  aim = undefined;
  redraw();
}
canvas.addEventListener('pointerup', release);
canvas.addEventListener('pointercancel', release);
canvas.addEventListener('lostpointercapture', release);
canvas.addEventListener('wheel', (event) => {
  event.preventDefault();
  if (drag) return;
  const point = local(event);
  const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? height : 1);
  moveView(point, point, Math.exp(-Math.max(-180, Math.min(180, delta)) * 0.004));
  store();
}, { passive: false });

function select(buildToOpen: Build): void {
  cancelDrag();
  if (ready && physics.active) store();
  build = buildToOpen;
  restorePhysics(build.bricks);
  mode = 'build';
  undo.length = 0;
  refresh();
}

function openShelf(): void {
  cancelDrag();
  if (physics.active) store();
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
  drawer.showModal();
  redraw();
}

function openPicker(): void {
  if (!ready || picker.open || drawer.open) return;
  mode = 'build';
  selected = undefined;
  picker.showModal();
  refresh();
}

for (const { name, shape, color } of BRICK_CHOICES) {
  const button = document.createElement('button');
  const preview = document.createElement('canvas');
  preview.width = 72;
  preview.height = 50;
  preview.setAttribute('aria-hidden', 'true');
  paintBrickPreview(preview, { shape, color, turn: 0 });
  button.type = 'button';
  button.setAttribute('aria-label', name);
  button.append(preview);
  button.addEventListener('click', () => {
    build.choice = { shape, color };
    build.turn = 0;
    picker.close();
    store();
    refresh();
  });
  choices.append(button);
}

document.querySelector('#close-picker')!.addEventListener('click', () => picker.close());
brickButton.addEventListener('click', event => { if (event.detail === 0) openPicker(); });

document.querySelector('#open-tools')!.addEventListener('click', () => { if (ready) openShelf(); });
document.querySelector('#done')!.addEventListener('click', () => drawer.close());
drawer.addEventListener('close', redraw);
newButton.addEventListener('click', () => { select(newBuild()); drawer.close(); });
panButton.addEventListener('click', () => { mode = mode === 'pan' ? 'build' : 'pan'; drawer.close(); refresh(); });
document.querySelector('#fit')!.addEventListener('click', () => {
  const bounds = buildBounds(physics.snapshot());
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
rotateButton.addEventListener('click', () => {
  if (!ready || drag) return;
  mode = 'build';
  if (selected) {
    const before = beforeEdit();
    if (!physics.rotate(selected)) { announce('This brick needs more room to turn.'); refresh(); return; }
    pulse = { piece: selected, started: performance.now() };
    pop(380);
    saveEdit(before);
  } else {
    build.turn = (build.turn + 1) % 4;
    store();
    refresh();
  }
});
deleteButton.addEventListener('click', () => {
  if (!selected || drag) return;
  const before = beforeEdit();
  physics.remove(selected);
  selected = undefined;
  pulse = undefined;
  pop(230);
  saveEdit(before);
});
undoButton.addEventListener('click', () => {
  if (drag) return;
  const change = undo.pop();
  if (!change) return;
  build.index = change.index;
  build.turn = change.turn;
  if (change.choice) build.choice = change.choice;
  else delete build.choice;
  restorePhysics(change.bricks, change.selectedIndex);
  store();
  drawer.close();
  refresh();
});

function saveBeforeLeaving(): void {
  cancelDrag();
  if (physics.active) store();
  redraw();
}

document.addEventListener('visibilitychange', () => { if (document.hidden) saveBeforeLeaving(); });
window.addEventListener('pagehide', saveBeforeLeaving);

room.addEventListener('load', redraw);
room.src = roomUrl;
new ResizeObserver(resize).observe(canvas);
resize();
paintBrickPreview(brickPreview, currentBrick());
try {
  database = await openBuilds();
  const saved = await readBuilds(database);
  for (const item of saved) known.set(item.id, item);
  saved.sort((a, b) => b.updated - a.updated);
  if (saved[0]) select(saved[0]);
} catch { announce('Builds cannot be saved on this device.'); }
ready = true;
refresh();
