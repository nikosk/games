import './style.css';
import hedgeUrl from '../assets/hedge.webp';
import boatUrl from '../assets/boat.webp';
import treeUrl from '../assets/olive.webp';
import frameUrl from '../assets/chime-frame.webp';
import { StorySound } from './sound';
import { distance, pathLength, pointAlong, traceGust } from './wind';
import type { Contact, Point } from './wind';
import { puzzles } from './garden';
import { Voyage, bellNotes, bellOrder } from './voyage';
import type { Move, VoyageScene } from './voyage';

const book = document.querySelector<HTMLElement>('#book')!;
const canvas = document.querySelector<HTMLCanvasElement>('#wind')!;
const ctx = canvas.getContext('2d')!;
const story = document.querySelector<HTMLElement>('#story')!;
const chapter = document.querySelector<HTMLElement>('#chapter')!;
const title = document.querySelector<HTMLElement>('#title')!;
const line = document.querySelector<HTMLElement>('#line')!;
const next = document.querySelector<HTMLButtonElement>('#continue')!;
const restart = document.querySelector<HTMLButtonElement>('#restart')!;
const soundButton = document.querySelector<HTMLButtonElement>('#sound')!;
const hint = document.querySelector<HTMLButtonElement>('#hint')!;
const ribbons = document.querySelector<HTMLOutputElement>('#ribbons')!;
const prompt = document.querySelector<HTMLElement>('#prompt')!;
const sound = new StorySound();
const hedge = new Image();
hedge.src = hedgeUrl;
const voyageArt = {
  boat: new Image(),
  tree: new Image(),
  frame: new Image(),
};
voyageArt.boat.src = boatUrl;
voyageArt.tree.src = treeUrl;
voyageArt.frame.src = frameUrl;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const W = 1200;
const H = 675;

type Scene = 'opening' | 'gust' | 'fig' | 'hedge' | 'ending' | VoyageScene;

let scene: Scene = 'opening';
let active: (typeof puzzles)[keyof typeof puzzles] | undefined;
let voyage: Voyage | undefined;
let arrivalAt = 0;
let arrive: (() => void) | undefined;
let drawing: { id: number; points: Point[]; length: number; pushed: boolean } | undefined;
let gust: { contact: Contact; start: number; duration: number; length: number; move?: Move } | undefined;
let freedAt: number | undefined;
let shakeAt = -10000;
let hintAt = -10000;
let idleAt = performance.now();
let shows = 0;
let mistakes = 0;
let found = 0;
let previousFrame = performance.now();
let nextWindSound = 0;
const saveKey = 'the-lost-kite-progress';
const harborPreview = location.hash === '#harbor';
let saved = load();

function load(): number {
  try {
    const value = Number(localStorage.getItem(saveKey) ?? localStorage.getItem('the-lost-kite-garden'));
    return Number.isInteger(value) && value >= 1 && value <= 5 ? value : 0;
  } catch { return 0; }
}

function save(value: number): void {
  if (harborPreview) return;
  saved = value;
  try { localStorage.setItem(saveKey, String(value)); } catch { /* Keep playing with session state. */ }
}

function storyPage(label: string, heading: string, text: string, action: string, onNext: () => void): void {
  story.hidden = false;
  chapter.textContent = label;
  title.textContent = heading;
  line.textContent = text;
  next.replaceChildren(document.createTextNode(action + ' '));
  const arrow = document.createElement('span');
  arrow.setAttribute('aria-hidden', 'true');
  arrow.textContent = '›';
  next.append(arrow);
  next.onclick = () => { sound.unlock(); onNext(); };
}

function showOpening(): void {
  sound.ambience('garden');
  scene = 'opening';
  book.dataset.scene = scene;
  book.removeAttribute('data-playing');
  active = undefined;
  voyage = undefined;
  arrive = undefined;
  drawing = gust = freedAt = undefined;
  hint.hidden = prompt.hidden = ribbons.hidden = true;
  restart.hidden = saved === 0;
  storyPage('A story you can touch', 'The Lost Kite', 'A kite for Grandad. A wind with plans of its own.', saved ? 'Continue' : 'Begin', () => {
    if (saved === 5) {
      showEnding();
    } else if (saved === 4) {
      startVoyage('flight');
    } else if (saved === 3) {
      startVoyage('hill');
    } else if (saved === 2) {
      start('hedge');
      found = 2;
      gardenEnd();
    } else if (saved === 1) {
      start('hedge');
    } else {
      sound.phrase('opening');
      restart.hidden = true;
      scene = 'gust';
      book.dataset.scene = scene;
      storyPage('The garden', 'There it goes!', 'The wind tugged the kite right out of her hands. A red ribbon fluttered in the fig tree.', 'Follow the ribbon', () => start('fig'));
    }
  });
}

function start(puzzle: 'fig' | 'hedge'): void {
  sound.ambience('garden');
  scene = puzzle;
  book.dataset.scene = scene;
  book.setAttribute('data-playing', '');
  active = puzzles[puzzle];
  found = puzzle === 'fig' ? 0 : 1;
  updateRibbons();
  story.hidden = restart.hidden = true;
  hint.hidden = prompt.hidden = ribbons.hidden = false;
  drawing = gust = freedAt = undefined;
  mistakes = shows = 0;
  shakeAt = hintAt = -10000;
  idleAt = performance.now();
  prompt.textContent = active.instruction;
  canvas.setAttribute('aria-label', 'Draw a gust of wind');
  canvas.focus({ preventScroll: true });
}

function updateRibbons(): void {
  ribbons.value = (found ? '◆' : '◇') + ' ' + (found === 2 ? '◆' : '◇');
  ribbons.setAttribute('aria-label', found + ' of 2 ribbons found');
}

function gardenEnd(): void {
  active = undefined;
  book.removeAttribute('data-playing');
  hint.hidden = prompt.hidden = true;
  updateRibbons();
  storyPage('The garden', 'Two ribbons found', 'Beyond the garden gate, the wind carried the kite down toward the harbor.', 'To the harbor', () => startVoyage('harbor'));
  next.focus({ preventScroll: true });
}

function listen(): void {
  if (!voyage || voyage.scene !== 'hill') return;
  voyage.lessonAt = performance.now();
  bellOrder.forEach((bell, i) => sound.chime(bellNotes[bell], i * .56));
}

function startVoyage(destination: VoyageScene): void {
  sound.ambience(destination === 'harbor' ? 'harbor' : 'hill');
  scene = destination;
  voyage = new Voyage(destination, voyageArt);
  active = undefined;
  drawing = gust = freedAt = arrive = undefined;
  arrivalAt = 0;
  book.dataset.scene = scene;
  book.setAttribute('data-playing', '');
  story.hidden = restart.hidden = ribbons.hidden = true;
  prompt.hidden = hint.hidden = false;
  prompt.textContent = voyage.instruction;
  idleAt = performance.now();
  hintAt = -10000;
  shows = 0;
  canvas.focus({ preventScroll: true });
  if (destination === 'hill') listen();
  if (destination === 'harbor') canvas.setAttribute('aria-label', 'Swipe beside the sail. With a keyboard, use arrow keys to push and Space to turn the sail.');
  else canvas.setAttribute('aria-label', 'Draw a gust of wind');
}

function showEnding(): void {
  voyage = undefined;
  scene = 'ending';
  book.dataset.scene = scene;
  book.removeAttribute('data-playing');
  hint.hidden = prompt.hidden = ribbons.hidden = restart.hidden = true;
  sound.phrase('chapter');
  storyPage('The festival', 'High above home', 'Grandad held the spool with her. High above them, the kite danced with the wind that brought it home.', 'Read again', () => {
    save(0);
    showOpening();
  });
  next.focus({ preventScroll: true });
}

function finishGust(now: number): void {
  const finished = gust;
  if (!finished) return;
  gust = undefined;
  if (voyage && finished.move) {
    const move = finished.move;
    voyage.apply(move, now);
    prompt.textContent = move.message;
    if (move.tone) sound.chime(move.tone);
    if (move.carry && !move.finish) {
      arrivalAt = now + (reduced.matches ? 130 : 850);
    }
    if (move.finish) {
      finishVoyage(voyage.scene, now);
    }
    return;
  }
  if (!active) return;
  if (finished.contact.kind === 'ribbon') {
    freedAt = now;
    found++;
    updateRibbons();
    save(found);
    prompt.textContent = found === 1 ? 'You freed the ribbon!' : 'You found the second ribbon!';
    sound.phrase(found === 1 ? 'ribbon' : 'chapter');
  } else {
    mistakes++;
    shakeAt = now;
    if (finished.contact.kind === 'blocked') prompt.textContent = 'The hedge stopped the wind. Try a curve.';
    else if (finished.contact.kind === 'no-breeze') prompt.textContent = 'Start your gust at the swirl';
    else prompt.textContent = active.instruction;
    if (mistakes === 2) hintAt = now;
  }
}

function finishVoyage(location: VoyageScene, now: number): void {
  arrivalAt = now + (reduced.matches ? 450 : 1300);
  arrive = () => {
    if (location === 'flight') { save(5); showEnding(); return; }
    save(location === 'harbor' ? 3 : 4);
    voyage = undefined;
    book.removeAttribute('data-playing');
    hint.hidden = prompt.hidden = true;
    if (location === 'harbor') {
      storyPage('The harbor', 'A patch of blue', 'The little boat brought back the blue patch. A bell rang above the village.', 'Climb the hill', () => startVoyage('hill'));
    } else {
      storyPage('The hilltop', 'The wind remembers', 'Through the gate, she found the kite. She set the ribbons and the blue patch back in place.', 'Fly the kite', () => startVoyage('flight'));
    }
    next.focus({ preventScroll: true });
  };
}

function release(points: Point[]): void {
  if ((!active && !voyage) || gust || freedAt !== undefined || performance.now() < arrivalAt || pathLength(points) < 22) return;
  sound.unlock();
  const move = voyage?.draw(points);
  const contact: Contact = move ? { kind: 'miss', trail: move.trail } : traceGust(points, active!.target, active!.obstacle, active!.source);
  const length = pathLength(contact.trail);
  const duration = reduced.matches ? 280 : Math.min(1050, 420 + length * .58);
  gust = { contact, start: performance.now(), duration, length, ...(move ? { move } : {}) };
  sound.gust(duration / 1000, contact.kind === 'blocked');
}

function pointer(event: PointerEvent): Point {
  const box = canvas.getBoundingClientRect();
  return { x: (event.clientX - box.left) * W / box.width, y: (event.clientY - box.top) * H / box.height };
}

canvas.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || event.button !== 0 || drawing || (!active && !voyage) || gust || freedAt !== undefined || performance.now() < arrivalAt) return;
  sound.unlock();
  canvas.setPointerCapture(event.pointerId);
  drawing = { id: event.pointerId, points: [pointer(event)], length: 0, pushed: false };
  idleAt = performance.now();
});

function extendDrawing(stroke: NonNullable<typeof drawing>, point: Point, minDistance = 7): void {
  const previous = stroke.points.at(-1)!;
  const length = distance(previous, point);
  if (length < minDistance) return;
  stroke.points.push(point);
  stroke.length += length;
  const boat = voyage?.harbor;
  if (!boat || stroke.length < 16) return;
  const windStart = stroke.length - length < 16 ? stroke.points[0]! : previous;
  if (stroke.points.length > 14) stroke.points.shift();
  if (boat.blow(windStart, point) > 0) {
    if (!stroke.pushed) prompt.textContent = 'Keep nudging it toward the patch. Tap the sail to turn it.';
    stroke.pushed = true;
    const now = performance.now();
    if (now >= nextWindSound) {
      sound.gust(.25, false);
      nextWindSound = now + 240;
    }
  }
}

canvas.addEventListener('pointermove', (event) => {
  if (!drawing || event.pointerId !== drawing.id) return;
  const points = drawing.points;
  if (points.length >= 250) return;
  const events = event.getCoalescedEvents?.() ?? [];
  for (const sample of events.length ? events : [event]) {
    extendDrawing(drawing, pointer(sample));
  }
});
canvas.addEventListener('pointerup', (event) => {
  if (!drawing || event.pointerId !== drawing.id) return;
  const stroke = drawing;
  const point = pointer(event);
  extendDrawing(stroke, point, 1);
  drawing = undefined;
  if (voyage && stroke.length < 22 && !stroke.pushed) {
    const lastLesson = voyage.lessonAt;
    const note = voyage.tap(point, performance.now());
    if (note) sound.chime(note);
    if (voyage.lessonAt !== lastLesson) listen();
    return;
  }
  if (voyage?.harbor) {
    if (!stroke.pushed && stroke.length >= 22) prompt.textContent = 'Try a swipe closer to the sail';
    return;
  }
  release(stroke.points);
});
for (const kind of ['pointercancel', 'lostpointercapture'] as const) {
  canvas.addEventListener(kind, (event) => { if (drawing?.id === event.pointerId) drawing = undefined; });
}
canvas.addEventListener('keydown', (event) => {
  if ((!active && !voyage) || event.repeat || performance.now() < arrivalAt) return;
  const boat = voyage?.harbor;
  if (boat) {
    const offsets: Record<string, Point> = {
      ArrowLeft: { x: -72, y: 0 }, ArrowRight: { x: 72, y: 0 },
      ArrowUp: { x: 0, y: -72 }, ArrowDown: { x: 0, y: 72 },
    };
    const offset = offsets[event.code];
    if (offset) {
      event.preventDefault();
      const { x, y } = boat.sailPoint;
      if (boat.blow({ x: x - offset.x, y: y - offset.y }, { x: x + offset.x, y: y + offset.y })) sound.gust(.22, false);
    } else if (event.code === 'Space') {
      event.preventDefault();
      const note = voyage?.tap(boat.sailPoint, performance.now());
      if (note) sound.chime(note);
    }
    return;
  }
  if (!['Space', 'Enter'].includes(event.code)) return;
  event.preventDefault();
  release(voyage?.demo ?? active!.demo);
});
hint.onclick = () => {
  if ((!active && !voyage) || freedAt !== undefined || performance.now() < arrivalAt) return;
  if (voyage?.scene === 'hill') { listen(); return; }
  hintAt = performance.now();
  shows++;
};
soundButton.onclick = () => {
  sound.mute(!sound.muted);
  soundButton.textContent = sound.muted ? '×' : '♪';
  soundButton.setAttribute('aria-pressed', String(sound.muted));
  soundButton.setAttribute('aria-label', sound.muted ? 'Unmute sound' : 'Mute sound');
  if (!sound.muted) {
    sound.unlock();
    sound.ambience(scene === 'harbor' ? 'harbor' : scene === 'hill' || scene === 'flight' || scene === 'ending' ? 'hill' : 'garden');
    sound.phrase('ribbon');
  }
};
restart.onclick = () => { save(0); showOpening(); };
window.addEventListener('pagehide', (event) => { if (!event.persisted) sound.close(); });

function resize(): void {
  const density = Math.min(devicePixelRatio, 2);
  canvas.width = Math.round(canvas.clientWidth * density);
  canvas.height = Math.round(canvas.clientHeight * density);
  ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
}
new ResizeObserver(resize).observe(canvas);

function path(points: readonly Point[], stroke: string, width: number): void {
  if (points.length < 2) return;
  ctx.beginPath();
  ctx.moveTo(points[0]!.x, points[0]!.y);
  for (const point of points.slice(1)) ctx.lineTo(point.x, point.y);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineJoin = ctx.lineCap = 'round';
  ctx.stroke();
}

function spark(point: Point, radius: number, opacity: number): void {
  ctx.save();
  ctx.translate(point.x, point.y);
  ctx.globalAlpha = Math.max(0, Math.min(1, opacity));
  ctx.fillStyle = '#fff5c2';
  ctx.beginPath();
  ctx.moveTo(0, -radius);
  ctx.quadraticCurveTo(radius * .17, -radius * .16, radius, 0);
  ctx.quadraticCurveTo(radius * .17, radius * .16, 0, radius);
  ctx.quadraticCurveTo(-radius * .17, radius * .16, -radius, 0);
  ctx.quadraticCurveTo(-radius * .17, -radius * .16, 0, -radius);
  ctx.fill();
  ctx.restore();
}

function drawRibbon(at: Point, time: number, released?: number): void {
  const t = released === undefined ? 0 : Math.min((time - released) / 1100, 1);
  const motion = reduced.matches ? 0 : Math.sin(time / 190);
  ctx.save();
  ctx.translate(at.x - t * 230, at.y + t * 350 - Math.sin(t * Math.PI) * 92);
  ctx.rotate(motion * .11 + t * 3);
  ctx.globalAlpha = Math.max(0, 1 - t ** 3);
  ctx.shadowColor = '#d85e37';
  ctx.shadowBlur = 13;
  ctx.fillStyle = scene === 'fig' ? '#dd624a' : '#547da7';
  ctx.beginPath();
  ctx.moveTo(-9, 0);
  ctx.bezierCurveTo(-17, 16, -12 + motion * 7, 37, -25 + motion * 9, 55);
  ctx.lineTo(-10 + motion * 9, 50);
  ctx.lineTo(0 + motion * 9, 63);
  ctx.bezierCurveTo(14 + motion * 9, 40, 0 + motion * 7, 17, 8, 2);
  ctx.closePath();
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = '#fff3cbad';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.fillStyle = '#f2ad66';
  ctx.beginPath();
  ctx.ellipse(0, 1, 11, 5, -.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function render(time: number): void {
  ctx.clearRect(0, 0, W, H);
  if (scene === 'hedge' && hedge.complete && hedge.naturalWidth) {
    const shake = reduced.matches || time - shakeAt > 450 ? 0 : Math.sin((time - shakeAt) / 38) * (1 - (time - shakeAt) / 450) * 9;
    ctx.fillStyle = '#63553b39';
    ctx.beginPath();
    ctx.ellipse(600, 423, 146, 15, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.drawImage(hedge, 452 + shake, 241, 292, 184);
  }
  voyage?.render(ctx, time, reduced.matches);
  if (!active && !voyage) return;
  const at = active?.target;
  if (active?.source && freedAt === undefined) {
    const source = active.source;
    const phase = reduced.matches ? 0 : time / 510;
    const swirl: Point[] = [];
    for (let i = 0; i < 28; i++) {
      const a = i / 28 * Math.PI * 2.4 + phase;
      const r = i * 1.25;
      swirl.push({ x: source.x + Math.cos(a) * r, y: source.y + Math.sin(a) * r * .62 });
    }
    path(swirl, '#51655365', 7);
    path(swirl, '#fffce5', 3);
    spark(source, 9, .88);
  }
  if (scene === 'hedge' && at) {
    path([{ x: at.x, y: at.y }, { x: at.x + 7, y: at.y + 111 }], '#836444', 9);
    path([{ x: at.x - 1, y: at.y + 6 }, { x: at.x + 6, y: at.y + 105 }], '#d1a877', 2);
  }
  if (at && freedAt === undefined && !gust && !drawing) {
    const moment = ((time - idleAt) % 4200) / 4200;
    if (moment > .35 && moment < .82) spark({ x: at.x + 25, y: at.y + 14 }, 12, Math.sin((moment - .35) / .47 * Math.PI));
  }
  if (at) drawRibbon(at, time, freedAt);
  if (drawing) {
    path(drawing.points, drawing.pushed ? '#f6dc8688' : '#fdf7d45c', drawing.pushed ? 19 : 15);
    path(drawing.points, drawing.pushed ? '#fff1b7' : '#fffbedeb', 4);
    spark(drawing.points.at(-1)!, 11, 1);
  }
  if (gust) {
    const fraction = Math.min(1, (time - gust.start) / gust.duration);
    const front = fraction * gust.length;
    for (let ribbon = 0; ribbon < 3; ribbon++) {
      const stream: Point[] = [];
      for (let i = 12; i >= 0; i--) {
        const along = front - i * 10 - ribbon * 12;
        if (along < 0) continue;
        const p = pointAlong(gust.contact.trail, along);
        stream.push({ x: p.x, y: p.y + Math.sin(i * .5 + ribbon * 2.3) * (ribbon + 2) * 3 });
      }
      path(stream, ribbon ? '#fff1adab' : '#fffdf2e8', ribbon ? 2.5 : 5);
      if (stream.length) spark(stream.at(-1)!, 7, .85);
    }
  }
  const elapsed = time - hintAt;
  if (elapsed < 4800 && !drawing && !gust && freedAt === undefined && time >= arrivalAt) {
    const demo = voyage?.demo ?? active!.demo;
    const total = pathLength(demo);
    const reveal = scene === 'fig' || scene === 'harbor' || shows >= 2 ? 1 : .52;
    const head = Math.min(1, ((elapsed % 2400) / 1780)) * total * reveal;
    for (let i = 0; i < 6; i++) {
      if (head - i * 20 < 0) continue;
      spark(pointAlong(demo, head - i * 20), i ? 6 : 13, 1 - i / 7);
    }
  }
  if (at && freedAt !== undefined) {
    const t = (time - freedAt) / 900;
    for (let i = 0; i < 10 && t < 1; i++) {
      const angle = i * Math.PI / 5;
      spark({ x: at.x + Math.cos(angle) * (26 + t * 114), y: at.y + Math.sin(angle) * (26 + t * 85) }, 7 * (1 - t), 1 - t);
    }
  }
}

function frame(time: number): void {
  const dt = Math.min(.045, (time - previousFrame) / 1000);
  previousFrame = time;
  const boat = voyage?.harbor;
  if (boat && !boat.docked) {
    boat.step(dt);
    if (boat.docked) {
      drawing = undefined;
      prompt.textContent = 'You brought back the blue patch!';
      sound.phrase('ribbon');
      finishVoyage('harbor', time);
    }
  }
  if (gust && time >= gust.start + gust.duration) finishGust(time);
  if (freedAt !== undefined && time >= freedAt + 1250) {
    freedAt = undefined;
    if (scene === 'hedge') gardenEnd();
    else start('hedge');
  }
  if (arrive && time >= arrivalAt) {
    const done = arrive;
    arrive = undefined;
    done();
  }
  const wantsHint = (active && time - idleAt > 10000) || (boat && !boat.docked && time - idleAt > 3300 && Math.hypot(boat.velocity.x, boat.velocity.y) < 15);
  if (!reduced.matches && wantsHint && !drawing && !gust && freedAt === undefined && hintAt < idleAt) hintAt = time;
  render(time);
  requestAnimationFrame(frame);
}

if (harborPreview) startVoyage('harbor');
else showOpening();
resize();
requestAnimationFrame(frame);
