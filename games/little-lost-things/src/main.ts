import './style.css';
import { createCamera, pictureHeight, pictureWidth, type Point } from './camera';
import { scenes, type Target } from './scenes';
import * as sound from './sound';

const $ = <T extends Element = HTMLElement>(q: string) => document.querySelector<T>(q)!;
const book = $('#book'), page = $('#page'), stage = $('#stage'), strip = $('#strip'), party = $('#party');
const picture = $<SVGSVGElement>('#picture'), art = $('#art'), preview = $('#preview'), effects = $('#effects');
const next = $<HTMLButtonElement>('#next');
const ns = 'http://www.w3.org/2000/svg';
const saveKey = 'little-lost-things-illustrated';
const camera = createCamera(stage, picture, guess);

let done: Record<string, string[]> = {};
try {
  const saved = localStorage.getItem(saveKey) ?? localStorage.getItem('little-lost-things');
  done = JSON.parse(saved ?? '{}') ?? {};
} catch { /* start fresh */ }

let index = 0;
let left: Target[] = [];
let partyTimer = 0;
let screenLock: WakeLockSentinel | undefined;
let requestingScreenLock = false;

const isPlayingInForeground = () => !page.hidden && document.visibilityState === 'visible';

async function keepScreenAwake() {
  if (!isPlayingInForeground() || !navigator.wakeLock || requestingScreenLock || screenLock?.released === false) return;
  requestingScreenLock = true;
  try {
    const lock = await navigator.wakeLock.request('screen');
    if (isPlayingInForeground()) screenLock = lock;
    else await lock.release();
  } catch {
    // The browser or device can decline the request.
  } finally {
    requestingScreenLock = false;
  }
}

function releaseScreenLock() {
  const lock = screenLock;
  screenLock = undefined;
  if (lock && !lock.released) void lock.release();
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) releaseScreenLock();
  else void keepScreenAwake();
});
stage.addEventListener('pointerdown', keepScreenAwake);

const label = (name: string) => name.replace(/[A-Z]/g, (letter) => ' ' + letter.toLowerCase());
const thumb = (name: string) => strip.querySelector<HTMLLIElement>(`[data-thing="${name}"]`)!;
const midpoint = ([, x, y, w, h]: Target) => ({ x: x + w / 2, y: y + h / 2 });

function showBook(restoreFocus = false) {
  clearTimeout(partyTimer);
  camera.clearPointers();
  page.hidden = true;
  releaseScreenLock();
  book.hidden = false;
  const cards = scenes.map((scene, i) => {
    const card = document.createElement('button');
    card.className = 'card';
    card.style.setProperty('--color', scene.color);
    card.innerHTML = `<img src="${scene.preview}" width="480" height="320" alt="" draggable="false">
      <span class="card-title">${scene.title}</span>
      <span class="dots" aria-hidden="true">${scene.targets.map(([name]) =>
        `<i class="${done[scene.id]?.includes(name) ? 'on' : ''}"></i>`).join('')}</span>`;
    card.onclick = () => open(i);
    return card;
  });
  $('#pages').replaceChildren(...cards);
  if (restoreFocus) cards[index]?.focus();
}

function open(i: number) {
  clearTimeout(partyTimer);
  index = i;
  const scene = scenes[i]!;
  // A finished picture starts over, and an unfinished one keeps its progress.
  left = scene.targets.filter(([name]) => !done[scene.id]?.includes(name));
  if (!left.length) {
    delete done[scene.id];
    left = [...scene.targets];
  }

  book.hidden = true;
  page.hidden = false;
  void keepScreenAwake();
  party.hidden = true;
  party.querySelectorAll('.bit').forEach((bit) => bit.remove());
  stage.setAttribute('aria-label', scene.title);
  stage.style.setProperty('--color', scene.color);
  effects.replaceChildren();
  preview.setAttribute('href', scene.preview);
  art.setAttribute('href', scene.art);
  strip.replaceChildren(...scene.targets.map(([name, x, y, w, h], n) => {
    const pad = Math.max(w, h) * .075;
    const item = document.createElement('li');
    item.className = 'thumb';
    item.dataset.thing = name;
    item.style.setProperty('--clue-color', ['#f6d3b0', '#d2dfa7', '#bfdfe2', '#f3c4bd', '#e4d7ed'][n % 5]!);
    const crop = [x - pad, y - pad, w + 2 * pad, h + 2 * pad];
    item.innerHTML = `<span class="sr-only">${label(name)}</span>
      <svg viewBox="${crop.join(' ')}" aria-hidden="true">
      <clipPath id="clue-${name}"><rect x="${crop[0]}" y="${crop[1]}" width="${crop[2]}" height="${crop[3]}" rx="8"/></clipPath>
      <image href="${scene.art}" width="${pictureWidth}" height="${pictureHeight}" clip-path="url(#clue-${name})"/>
      </svg>`;
    return item;
  }));
  strip.scrollTo(0, 0);
  updateStripEdges();
  camera.reset();
  for (const target of scene.targets) {
    if (left.includes(target)) continue;
    ring(target, false);
    markFound(target[0]);
  }
  updateTally();
  stage.focus({ preventScroll: true });
}

// Fade the ends of the bar where more items are waiting.
function updateStripEdges() {
  const before = strip.scrollTop + strip.scrollLeft;
  const hidden = strip.scrollHeight - strip.clientHeight + strip.scrollWidth - strip.clientWidth;
  strip.classList.toggle('more-before', before > 2);
  strip.classList.toggle('more-after', hidden - before > 2);
}
strip.addEventListener('scroll', updateStripEdges, { passive: true });
new ResizeObserver(updateStripEdges).observe(strip);

function updateTally() {
  const total = scenes[index]!.targets.length;
  $('#tally').textContent = `${total - left.length} of ${total} found`;
}

function add(tag: string, attrs: Record<string, string | number>, life = 0) {
  const el = document.createElementNS(ns, tag);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, String(value));
  effects.append(el);
  if (life) setTimeout(() => el.remove(), life);
  return el;
}

function pop(el: HTMLElement) {
  el.animate([{ scale: '.85' }, { scale: '1.12', offset: .45 }, { scale: '1' }], 360);
}

function ring(target: Target, animate = true) {
  const [, , , w, h] = target;
  const { x, y } = midpoint(target);
  add('ellipse', {
    class: animate ? 'ring drawing' : 'ring', pathLength: 1,
    cx: x, cy: y, rx: w * .67 + 8, ry: h * .67 + 8,
  });
}

function markFound(name: string) {
  const item = thumb(name);
  item.classList.add('found');
  item.querySelector('.sr-only')!.textContent = label(name) + ' found';
  return item;
}

function collect(target: Target) {
  const scene = scenes[index]!, [name] = target, { x, y } = midpoint(target);
  ring(target);
  left = left.filter((other) => other !== target);
  (done[scene.id] ??= []).push(name);
  try { localStorage.setItem(saveKey, JSON.stringify(done)); } catch { /* private mode */ }
  const item = markFound(name);
  item.scrollIntoView({
    block: 'center', inline: 'center',
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
  });
  pop(item);
  updateTally();

  for (let i = 0; i < 12; i++) {
    const angle = i * Math.PI / 6;
    const dot = add('circle', {
      class: 'spark', cx: x, cy: y, r: 7, fill: ['#fff3b8', '#f4b942', '#f1817a'][i % 3]!,
    }, 750);
    dot.style.setProperty('--x', Math.cos(angle) * 90 + 'px');
    dot.style.setProperty('--y', Math.sin(angle) * 90 + 'px');
  }
  sound.found(scene.targets.length - left.length);
  if (!left.length) partyTimer = window.setTimeout(celebrate, 850);
}

function celebrate() {
  party.hidden = false;
  next.setAttribute('aria-label', index + 1 < scenes.length ? 'Next picture' : 'All pictures');
  next.focus({ preventScroll: true });
  sound.party();
  for (let i = 0; i < 50; i++) {
    const bit = document.createElement('div');
    bit.className = 'bit';
    bit.style.cssText = `left:${Math.random() * 100}%;background:${['#e0675a', '#f4cf6d', '#5e93ab', '#7dae67', '#b48ac0'][i % 5]};animation-delay:${Math.random()}s;--x:${Math.random() * 160 - 80}px`;
    party.append(bit);
  }
}

function guess(point: Point, scale: number) {
  if (!left.length || point.x < 0 || point.x > pictureWidth || point.y < 0 || point.y > pictureHeight) return;
  let best: Target | undefined;
  let bestGap = Infinity;
  for (const target of left) {
    const center = midpoint(target);
    const dx = Math.abs(point.x - center.x), dy = Math.abs(point.y - center.y);
    const rx = Math.max(19 / scale, target[3] / 2 + 5 / scale);
    const ry = Math.max(19 / scale, target[4] / 2 + 5 / scale);
    const gap = dx / rx + dy / ry;
    if (dx <= rx && dy <= ry && gap < bestGap) {
      best = target;
      bestGap = gap;
    }
  }
  if (best) return collect(best);
  add('circle', { class: 'miss', cx: point.x, cy: point.y, r: 15 / scale }, 500);
  sound.miss();
}

$('#zoom-in').onclick = () => camera.zoomBy(1.3);
$('#zoom-out').onclick = () => camera.zoomBy(1 / 1.3);
$('#overview').onclick = camera.overview;
$('#back').onclick = () => showBook(true);
next.onclick = () => index + 1 < scenes.length ? open(index + 1) : showBook(true);
stage.addEventListener('contextmenu', (ev) => ev.preventDefault());

showBook();
