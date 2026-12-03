import stampsUrl from '../assets/felt-stamps.webp';
import {
  DrawingHistory, PAPER_HEIGHT, PAPER_WIDTH, STAMP_CELL, STAMP_NAMES, paperPoint, readDrawing,
  type DrawingMark, type Point, type Stamp, type Stroke,
} from './drawing';
import './style.css';

type Tool = 'brush' | 'erase' | 'stamp';

const STORAGE_KEY = 'playtime.doodle-pad.picture';
const COLOURS = [
  ['Plum', '#53316e'], ['Ink', '#29233d'], ['Pink', '#e64f82'], ['Orange', '#ed7d4d'],
  ['Yellow', '#f4bd38'], ['Green', '#449e71'], ['Teal', '#238f9c'], ['Blue', '#4b70d1'],
] as const;
const BRUSH_SIZES = [7, 18, 41] as const;
const STAMP_SIZES = [115, 190, 285] as const;

if (window !== window.top) document.documentElement.classList.add('in-shelf');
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
const toolButtons = [...document.querySelectorAll<HTMLButtonElement>('[data-tool]')];
const sizeButtons = [...document.querySelectorAll<HTMLButtonElement>('[data-size]')];

let raw: string | null = null;
try { raw = localStorage.getItem(STORAGE_KEY); } catch { /* Drawing still works without storage. */ }
const history = new DrawingHistory(readDrawing(raw));
let tool: Tool = 'brush';
let color: string = COLOURS[0][1];
let sizeIndex = 1;
let sticker = 0;
let reflected = false;
let pending: { pointerId: number; mark: Stroke } | undefined;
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
  button.setAttribute('aria-label', name + ' stamp');
  picture.className = 'sticker';
  picture.style.setProperty('--tile-x', `${(i % 3) * 50}%`);
  picture.style.setProperty('--tile-y', `${Math.floor(i / 3) * 100}%`);
  button.append(picture);
  button.addEventListener('click', () => {
    sticker = i;
    refresh();
  });
  stamps.append(button);
  return button;
});

function refresh(): void {
  undo.disabled = !history.canUndo;
  redo.disabled = !history.canRedo;
  fresh.disabled = !history.hasDrawing;
  save.disabled = !history.hasDrawing;
  toolButtons.forEach((button) => pressed(button, button.dataset.tool === tool));
  sizeButtons.forEach((button, i) => pressed(button, i === sizeIndex));
  swatches.forEach(({ button, value }) => pressed(button, tool === 'brush' && value === color));
  stickerButtons.forEach((button, i) => pressed(button, i === sticker));
  picker.classList.toggle('selected', tool === 'brush' && !swatches.some(({ value }) => value === color));
  palette.hidden = tool === 'stamp';
  stamps.hidden = tool !== 'stamp';
  pressed(mirror, reflected);
  mirrorLine.hidden = !reflected;
}

function setTool(next: Tool): void {
  finishStroke();
  tool = next;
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

function paintStroke(mark: Stroke, from = 0): void {
  ctx.save();
  ctx.globalCompositeOperation = mark.tool === 'erase' ? 'destination-out' : 'source-over';
  ctx.fillStyle = mark.color;
  ctx.strokeStyle = mark.color;
  ctx.lineWidth = mark.size;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const versions = mark.mirror ? [false, true] : [false];
  if (from === 0) {
    const [x, y] = mark.points[0]!;
    ctx.beginPath();
    for (const flip of versions) {
      const xx = flip ? PAPER_WIDTH - x : x;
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
      ctx.moveTo(flip ? PAPER_WIDTH - firstX : firstX, firstY);
      for (let i = from; i < mark.points.length; i++) {
        const [x, y] = mark.points[i]!;
        ctx.lineTo(flip ? PAPER_WIDTH - x : x, y);
      }
    }
    ctx.stroke();
  }
  ctx.restore();
}

function paintStamp(mark: Stamp): void {
  if (!stampsReady) return;
  const [x, y] = mark.point;
  const sourceX = (mark.sticker % 3) * STAMP_CELL;
  const sourceY = Math.floor(mark.sticker / 3) * STAMP_CELL;
  const draw = (): void => ctx.drawImage(
    atlas, sourceX, sourceY, STAMP_CELL, STAMP_CELL,
    x - mark.size / 2, y - mark.size / 2, mark.size, mark.size,
  );
  draw();
  if (mark.mirror && x !== PAPER_WIDTH / 2) {
    ctx.save();
    ctx.translate(PAPER_WIDTH, 0);
    ctx.scale(-1, 1);
    draw();
    ctx.restore();
  }
}

function repaint(): void {
  ctx.clearRect(0, 0, PAPER_WIDTH, PAPER_HEIGHT);
  for (const mark of history.visibleMarks()) {
    if (mark.kind === 'stroke') paintStroke(mark);
    else if (mark.kind === 'stamp') paintStamp(mark);
  }
  if (pending) paintStroke(pending.mark);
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
  const bounds = paper.getBoundingClientRect();
  const coalesced = event.getCoalescedEvents?.();
  const start = mark.points.length;
  for (const sample of coalesced?.length ? coalesced : [event]) {
    const point = paperPoint(sample.clientX, sample.clientY, bounds);
    const previous = mark.points.at(-1)!;
    if (previous[0] !== point[0] || previous[1] !== point[1]) mark.points.push(point);
  }
  if (start < mark.points.length) paintStroke(mark, start);
}

paper.addEventListener('pointerdown', (event) => {
  if (pending || !event.isPrimary || (event.pointerType === 'mouse' && event.button !== 0)) return;
  const point: Point = paperPoint(event.clientX, event.clientY, paper.getBoundingClientRect());
  if (tool === 'stamp') {
    const mark: Stamp = { kind: 'stamp', sticker, point, size: STAMP_SIZES[sizeIndex]!, mirror: reflected };
    paintStamp(mark);
    addMark(mark);
    return;
  }
  const mark: Stroke = {
    kind: 'stroke', tool, color, size: BRUSH_SIZES[sizeIndex]! * (tool === 'erase' ? 2.5 : 1),
    mirror: reflected, points: [point],
  };
  pending = { pointerId: event.pointerId, mark };
  paper.setPointerCapture(event.pointerId);
  paintStroke(mark);
});
paper.addEventListener('pointermove', extendStroke);
paper.addEventListener('pointerup', (event) => {
  extendStroke(event);
  finishStroke(event.pointerId);
});
paper.addEventListener('pointercancel', (event) => finishStroke(event.pointerId));
paper.addEventListener('lostpointercapture', (event) => finishStroke(event.pointerId));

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
  const picture = document.createElement('canvas');
  picture.width = PAPER_WIDTH;
  picture.height = PAPER_HEIGHT;
  const output = picture.getContext('2d')!;
  output.fillStyle = '#ffffff';
  output.fillRect(0, 0, PAPER_WIDTH, PAPER_HEIGHT);
  output.drawImage(paper, 0, 0);
  picture.toBlob((blob) => {
    if (!blob) { announce('The picture could not be downloaded.'); return; }
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `doodle-${new Date().toISOString().slice(0, 10)}.png`;
    document.body.append(link);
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
  reflected = !reflected;
  refresh();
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
window.addEventListener('pagehide', () => finishStroke());

atlas.addEventListener('load', () => {
  stampsReady = true;
  document.querySelector<HTMLButtonElement>('[data-tool="stamp"]')!.disabled = false;
  repaint();
});
atlas.addEventListener('error', () => announce('The stamps could not be loaded.'));
atlas.src = stampsUrl;
repaint();
refresh();
