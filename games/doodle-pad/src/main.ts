import stampsUrl from '../assets/felt-stamps.webp';
import {
  DrawingHistory, STAMP_CELL, STAMP_NAMES, exportFrame, markBounds, mirrorAxis, pictureBounds, readDrawing,
  type DrawingMark, type Point, type Stamp, type Stroke,
} from './drawing';
import { HOME_VIEW, fitView, moveView, readView, screenToWorld, viewScale, type Size } from './viewport';
import './style.css';

type Tool = 'brush' | 'erase' | 'stamp';

const STORAGE_KEY = 'playtime.doodle-pad.picture';
const VIEW_KEY = 'playtime.doodle-pad.view';
const COLOURS = [
  ['Plum', '#53316e'], ['Ink', '#29233d'], ['Pink', '#e64f82'], ['Orange', '#ed7d4d'],
  ['Yellow', '#f4bd38'], ['Green', '#449e71'], ['Teal', '#238f9c'], ['Blue', '#4b70d1'],
] as const;
const BRUSH_SIZES = [7, 18, 41] as const;
const STAMP_SIZES = [115, 190, 285] as const;

// A service-worker update can load Doodle Pad inside a still-open, older shelf.
const shelfFrame = window.frameElement;
const shelfPlayer = shelfFrame?.parentElement;
if (shelfFrame?.id === 'game-frame' && shelfPlayer?.id === 'player'
    && shelfPlayer.querySelector('#home-button:not([hidden])')) {
  const shelfDocument = shelfPlayer.ownerDocument;
  const styleId = 'doodle-pad-shelf-home';
  if (!shelfDocument.getElementById(styleId)) {
    const style = shelfDocument.createElement('style');
    style.id = styleId;
    style.textContent = '#player:has(> #game-frame[src="doodle-pad/"]) > #home-button { display: none; }';
    shelfDocument.head.append(style);
  }
}

const paper = document.querySelector<HTMLCanvasElement>('#paper')!;
const ctx = paper.getContext('2d')!;
const palette = document.querySelector<HTMLDivElement>('#palette')!;
const stamps = document.querySelector<HTMLDivElement>('#stamps')!;
const picker = document.querySelector<HTMLLabelElement>('.picker')!;
const custom = document.querySelector<HTMLInputElement>('#custom-color')!;
const mirrorLine = document.querySelector<HTMLDivElement>('#mirror-line')!;
const notice = document.querySelector<HTMLDivElement>('#notice')!;
const undo = document.querySelector<HTMLButtonElement>('#undo')!;
const redo = document.querySelector<HTMLButtonElement>('#redo')!;
const fresh = document.querySelector<HTMLButtonElement>('#new')!;
const save = document.querySelector<HTMLButtonElement>('#save')!;
const mirror = document.querySelector<HTMLButtonElement>('#mirror')!;
const pan = document.querySelector<HTMLButtonElement>('#pan')!;
const app = document.querySelector<HTMLElement>('.app')!;
const drawer = document.querySelector<HTMLDialogElement>('#tools-drawer')!;
const openTools = document.querySelector<HTMLButtonElement>('#open-tools')!;
const closeTools = document.querySelector<HTMLButtonElement>('#close-tools')!;
const toolButtons = [...document.querySelectorAll<HTMLButtonElement>('[data-tool]')];
const sizeButtons = [...document.querySelectorAll<HTMLButtonElement>('[data-size]')];

let raw: string | null = null;
let view = HOME_VIEW;
try {
  raw = localStorage.getItem(STORAGE_KEY);
  view = readView(localStorage.getItem(VIEW_KEY));
} catch { /* Drawing still works without storage. */ }
const history = new DrawingHistory(readDrawing(raw));
let size: Size = { width: 1, height: 1 };
let frame = 0;
let panning = false;
let navigating = false;
const pointers = new Map<number, Point>();
let tool: Tool = 'brush';
let color: string = COLOURS[0][1];
let sizeIndex = 1;
let sticker = 0;
let mirrorX: number | undefined;
let pending: { pointerId: number; mark: Stroke } | undefined;
let pendingStamp: Stamp | undefined;
let hideNotice = 0;
let stampsReady = false;
const atlas = new Image();

function announce(message: string): void {
  window.clearTimeout(hideNotice);
  notice.hidden = false;
  notice.textContent = message;
  hideNotice = window.setTimeout(() => { notice.hidden = true; }, 3600);
}

function pressed(button: HTMLButtonElement, value: boolean): void {
  button.setAttribute('aria-pressed', String(value));
}

const swatches = COLOURS.map(([name, value]) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'swatch';
  button.style.setProperty('--spot', value);
  button.title = name;
  button.setAttribute('aria-label', name);
  button.append(document.createElement('span'));
  button.addEventListener('click', () => {
    color = value;
    custom.value = color;
    setTool('brush');
  });
  palette.insertBefore(button, picker);
  return { button, value };
});

document.documentElement.style.setProperty('--stickers', `url("${stampsUrl}")`);
const stickerButtons = STAMP_NAMES.map((name, i) => {
  const button = document.createElement('button');
  const picture = document.createElement('span');
  button.type = 'button';
  button.title = name;
  button.disabled = true;
  button.setAttribute('aria-label', name + ' stamp');
  picture.className = 'sticker';
  picture.style.setProperty('--tile-x', `${(i % 3) * 50}%`);
  picture.style.setProperty('--tile-y', `${Math.floor(i / 3) * 100}%`);
  button.append(picture);
  button.addEventListener('click', () => {
    sticker = i;
    setTool('stamp');
  });
  stamps.append(button);
  return button;
});

function refresh(): void {
  undo.disabled = !history.canUndo;
  redo.disabled = !history.canRedo;
  fresh.disabled = !history.hasDrawing;
  save.disabled = !history.hasDrawing;
  toolButtons.forEach((button) => pressed(button, !panning && button.dataset.tool === tool));
  sizeButtons.forEach((button, i) => pressed(button, i === sizeIndex));
  swatches.forEach(({ button, value }) => pressed(button, !panning && tool === 'brush' && value === color));
  stickerButtons.forEach((button, i) => pressed(button, !panning && tool === 'stamp' && i === sticker));
  picker.classList.toggle('selected', !panning && tool === 'brush' && !swatches.some(({ value }) => value === color));
  pressed(mirror, mirrorX !== undefined);
  pressed(pan, panning);
  paper.dataset.pan = String(panning || navigating);
  updateMirrorLine();
}

function setTool(next: Tool): void {
  finishStroke();
  pendingStamp = undefined;
  tool = next;
  panning = false;
  refresh();
}

function saveDraft(): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history.marks));
  } catch {
    announce('This picture could not be saved here. Use Save picture to keep it.');
  }
}

function addMark(mark: DrawingMark): void {
  history.add(mark);
  saveDraft();
  refresh();
}

function paintStroke(ctx: CanvasRenderingContext2D, mark: Stroke, from = 0): void {
  ctx.save();
  ctx.globalCompositeOperation = mark.tool === 'erase' ? 'destination-out' : 'source-over';
  ctx.fillStyle = mark.color;
  ctx.strokeStyle = mark.color;
  ctx.lineWidth = mark.size;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const versions = mark.mirror ? [false, true] : [false];
  const reflection = 2 * mirrorAxis(mark);
  if (from === 0) {
    const [x, y] = mark.points[0]!;
    ctx.beginPath();
    for (const flip of versions) {
      const xx = flip ? reflection - x : x;
      ctx.moveTo(xx + mark.size / 2, y);
      ctx.arc(xx, y, mark.size / 2, 0, Math.PI * 2);
    }
    ctx.fill();
    from = 1;
  }
  if (from < mark.points.length) {
    const [firstX, firstY] = mark.points[from - 1]!;
    ctx.beginPath();
    for (const flip of versions) {
      ctx.moveTo(flip ? reflection - firstX : firstX, firstY);
      for (let i = from; i < mark.points.length; i++) {
        const [x, y] = mark.points[i]!;
        ctx.lineTo(flip ? reflection - x : x, y);
      }
    }
    ctx.stroke();
  }
  ctx.restore();
}

function paintStamp(ctx: CanvasRenderingContext2D, mark: Stamp): void {
  if (!stampsReady) return;
  const [x, y] = mark.point;
  const sourceX = (mark.sticker % 3) * STAMP_CELL;
  const sourceY = Math.floor(mark.sticker / 3) * STAMP_CELL;
  const draw = (): void => ctx.drawImage(
    atlas, sourceX, sourceY, STAMP_CELL, STAMP_CELL,
    x - mark.size / 2, y - mark.size / 2, mark.size, mark.size,
  );
  draw();
  const axis = mirrorAxis(mark);
  if (mark.mirror && x !== axis) {
    ctx.save();
    ctx.translate(2 * axis, 0);
    ctx.scale(-1, 1);
    draw();
    ctx.restore();
  }
}

function updateMirrorLine(): void {
  const x = mirrorX === undefined ? -1 : (mirrorX - view.center[0]) * viewScale(view, size) + size.width / 2;
  mirrorLine.hidden = x < 0 || x >= size.width;
  if (!mirrorLine.hidden) mirrorLine.style.left = `${x}px`;
}

function repaint(): void {
  cancelAnimationFrame(frame);
  frame = 0;
  ctx.resetTransform();
  ctx.clearRect(0, 0, paper.width, paper.height);
  const scale = viewScale(view, size);
  const pixelX = paper.width / size.width;
  const pixelY = paper.height / size.height;
  ctx.setTransform(scale * pixelX, 0, 0, scale * pixelY,
    (size.width / 2 - view.center[0] * scale) * pixelX, (size.height / 2 - view.center[1] * scale) * pixelY);
  const [left, top] = screenToWorld([0, 0], view, size);
  const [right, bottom] = screenToWorld([size.width, size.height], view, size);
  for (const mark of history.visibleMarks()) {
    if (mark.kind === 'clear') continue;
    const bounds = markBounds(mark);
    if (bounds.right < left || bounds.left > right || bounds.bottom < top || bounds.top > bottom) continue;
    if (mark.kind === 'stroke') paintStroke(ctx, mark);
    else paintStamp(ctx, mark);
  }
  if (pending) paintStroke(ctx, pending.mark);
  updateMirrorLine();
}

function scheduleRepaint(): void {
  if (!frame) frame = requestAnimationFrame(repaint);
}

function resize(): void {
  const { width, height } = paper.getBoundingClientRect();
  if (!width || !height) return;
  size = { width, height };
  const pixels = Math.min(window.devicePixelRatio || 1, 2);
  paper.width = Math.max(1, Math.round(width * pixels));
  paper.height = Math.max(1, Math.round(height * pixels));
  repaint();
}

function saveView(): void {
  try { localStorage.setItem(VIEW_KEY, JSON.stringify(view)); } catch { /* The canvas still moves. */ }
}

function canvasPoint(event: PointerEvent | WheelEvent): Point {
  const bounds = paper.getBoundingClientRect();
  return [event.clientX - bounds.left, event.clientY - bounds.top];
}

function drawingPoint(local: Point): Point {
  const [x, y] = screenToWorld(local, view, size);
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

function gesture(): { center: Point; distance: number } {
  const [first, second] = pointers.values();
  if (!second) return { center: first!, distance: 0 };
  const dx = second[0] - first![0];
  const dy = second[1] - first![1];
  return { center: [first![0] + dx / 2, first![1] + dy / 2], distance: Math.hypot(dx, dy) };
}

function finishStroke(pointerId?: number): void {
  if (!pending || (pointerId !== undefined && pointerId !== pending.pointerId)) return;
  const { mark } = pending;
  pending = undefined;
  addMark(mark);
}

function extendStroke(event: PointerEvent): void {
  if (!pending || event.pointerId !== pending.pointerId) return;
  const { mark } = pending;
  const coalesced = event.getCoalescedEvents?.();
  const start = mark.points.length;
  for (const sample of coalesced?.length ? coalesced : [event]) {
    const point = drawingPoint(canvasPoint(sample));
    const previous = mark.points.at(-1)!;
    if (Math.hypot(point[0] - previous[0], point[1] - previous[1]) * viewScale(view, size) >= 0.3) mark.points.push(point);
  }
  if (start < mark.points.length && !frame) paintStroke(ctx, mark, start);
}

paper.addEventListener('pointerdown', (event) => {
  if (event.pointerType === 'mouse' && event.button !== 0) return;
  const local = canvasPoint(event);
  pointers.set(event.pointerId, local);
  paper.setPointerCapture(event.pointerId);
  if (navigating || panning || pointers.size > 1) {
    navigating = true;
    pending = undefined;
    pendingStamp = undefined;
    paper.dataset.pan = 'true';
    scheduleRepaint();
    return;
  }
  const point = drawingPoint(local);
  const mirror = mirrorX !== undefined;
  if (tool === 'stamp') {
    pendingStamp = { kind: 'stamp', sticker, point, size: STAMP_SIZES[sizeIndex]!, mirror, mirrorX };
    return;
  }
  const mark: Stroke = {
    kind: 'stroke', tool, color, size: BRUSH_SIZES[sizeIndex]! * (tool === 'erase' ? 2.5 : 1),
    mirror, mirrorX, points: [point],
  };
  pending = { pointerId: event.pointerId, mark };
  if (!frame) paintStroke(ctx, mark);
});
paper.addEventListener('pointermove', (event) => {
  if (!pointers.has(event.pointerId)) return;
  const before = gesture();
  pointers.set(event.pointerId, canvasPoint(event));
  if (!navigating) { extendStroke(event); return; }
  const after = gesture();
  const factor = before.distance >= 5 && after.distance >= 5 ? after.distance / before.distance : 1;
  view = moveView(view, size, before.center, after.center, factor);
  scheduleRepaint();
});

function releasePointer(event: PointerEvent): void {
  if (!pointers.delete(event.pointerId)) return;
  if (navigating) {
    if (!pointers.size) {
      navigating = false;
      paper.dataset.pan = String(panning);
      saveView();
    }
    return;
  }
  if (event.type === 'pointerup') {
    extendStroke(event);
    if (pendingStamp) {
      if (!frame) paintStamp(ctx, pendingStamp);
      addMark(pendingStamp);
    }
  }
  pendingStamp = undefined;
  finishStroke(event.pointerId);
}

paper.addEventListener('pointerup', releasePointer);
paper.addEventListener('pointercancel', releasePointer);
paper.addEventListener('lostpointercapture', releasePointer);

function zoomAt(anchor: Point, factor: number): void {
  finishStroke();
  pendingStamp = undefined;
  view = moveView(view, size, anchor, anchor, factor);
  scheduleRepaint();
  saveView();
}

paper.addEventListener('wheel', (event) => {
  event.preventDefault();
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? size.height : 1;
  const delta = Math.max(-180, Math.min(180, event.deltaY * unit));
  zoomAt(canvasPoint(event), Math.exp(-delta * 0.004));
}, { passive: false });
pan.addEventListener('click', () => {
  finishStroke();
  pendingStamp = undefined;
  panning = !panning;
  refresh();
});
document.querySelector('#zoom-in')!.addEventListener('click', () => zoomAt([size.width / 2, size.height / 2], 1.35));
document.querySelector('#zoom-out')!.addEventListener('click', () => zoomAt([size.width / 2, size.height / 2], 1 / 1.35));
document.querySelector('#fit')!.addEventListener('click', () => {
  finishStroke();
  pendingStamp = undefined;
  view = fitView(pictureBounds(history.visibleMarks()), size);
  repaint();
  saveView();
});

function changeHistory(direction: 'undo' | 'redo'): void {
  finishStroke();
  if (!history[direction]()) return;
  repaint();
  saveDraft();
  refresh();
}

undo.addEventListener('click', () => changeHistory('undo'));
redo.addEventListener('click', () => changeHistory('redo'));
fresh.addEventListener('click', () => {
  finishStroke();
  addMark({ kind: 'clear' });
  repaint();
});
save.addEventListener('click', () => {
  finishStroke();
  const marks = history.visibleMarks();
  const bounds = pictureBounds(marks);
  if (!bounds) return;
  if (!stampsReady && marks.some((mark) => mark.kind === 'stamp')) {
    announce('Wait for the stamps to load before saving.');
    return;
  }
  const region = exportFrame(bounds);
  const picture = document.createElement('canvas');
  picture.width = region.width;
  picture.height = region.height;
  const output = picture.getContext('2d')!;
  output.setTransform(region.scale, 0, 0, region.scale, -region.left * region.scale, -region.top * region.scale);
  for (const mark of marks) {
    if (mark.kind === 'stroke') paintStroke(output, mark);
    else if (mark.kind === 'stamp') paintStamp(output, mark);
  }
  output.resetTransform();
  output.globalCompositeOperation = 'destination-over';
  output.fillStyle = '#ffffff';
  output.fillRect(0, 0, picture.width, picture.height);
  picture.toBlob((blob) => {
    if (!blob) { announce('The picture could not be downloaded.'); return; }
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `doodle-${new Date().toISOString().slice(0, 10)}.png`;
    (drawer.open ? drawer : document.body).append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 30000);
  }, 'image/png');
});

toolButtons.forEach((button) => button.addEventListener('click', () => setTool(button.dataset.tool as Tool)));
sizeButtons.forEach((button, i) => button.addEventListener('click', () => {
  sizeIndex = i;
  refresh();
}));
custom.addEventListener('input', () => {
  color = custom.value;
  setTool('brush');
});
mirror.addEventListener('click', () => {
  mirrorX = mirrorX === undefined ? view.center[0] : undefined;
  refresh();
});
openTools.addEventListener('click', () => {
  finishStroke();
  pendingStamp = undefined;
  drawer.append(notice);
  drawer.showModal();
  openTools.setAttribute('aria-expanded', 'true');
});
closeTools.addEventListener('click', () => drawer.close());
drawer.addEventListener('close', () => {
  app.insertBefore(notice, drawer);
  openTools.setAttribute('aria-expanded', 'false');
});
document.addEventListener('keydown', (event) => {
  if ((!event.ctrlKey && !event.metaKey) || event.altKey || event.target instanceof HTMLInputElement) return;
  const key = event.key.toLowerCase();
  if (key !== 'z' && key !== 'y') return;
  event.preventDefault();
  changeHistory(key === 'y' || event.shiftKey ? 'redo' : 'undo');
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) finishStroke();
});
window.addEventListener('pagehide', () => {
  finishStroke();
  if (navigating) saveView();
});

atlas.addEventListener('load', () => {
  stampsReady = true;
  stickerButtons.forEach((button) => { button.disabled = false; });
  document.querySelector<HTMLButtonElement>('[data-tool="stamp"]')!.disabled = false;
  repaint();
});
atlas.addEventListener('error', () => announce('The stamps could not be loaded.'));
atlas.src = stampsUrl;
resize();
new ResizeObserver(resize).observe(paper);
refresh();
