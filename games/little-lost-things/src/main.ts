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

const label = (name: string) => name.replace(/[A-Z]/g, (letter) => ' ' + letter.toLowerCase());
const thumb = (name: string) => strip.querySelector<HTMLButtonElement>(`[data-thing="${name}"]`)!;
const midpoint = ([, x, y, w, h]: Target) => ({ x: x + w / 2, y: y + h / 2 });

function showBook(restoreFocus = false) {
  clearTimeout(partyTimer);
  camera.clearPointers();
  page.hidden = true;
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
  party.hidden = true;
  party.querySelectorAll('.bit').forEach((bit) => bit.remove());
  stage.setAttribute('aria-label', scene.title);
  stage.style.setProperty('--color', scene.color);
  effects.replaceChildren();
  preview.setAttribute('href', scene.preview);
  art.setAttribute('href', scene.art);
  strip.replaceChildren(...scene.targets.map((target, n) => {
    const [name, x, y, w, h] = target;
    const pad = Math.max(w, h) * .075;
    const b = document.createElement('button');
    b.className = 'thumb';
    b.dataset.thing = name;
    b.setAttribute('aria-label', 'Hint for ' + label(name));
    b.style.setProperty('--clue-color', ['#f6d3b0', '#d2dfa7', '#bfdfe2', '#f3c4bd', '#e4d7ed'][n]!);
    const crop = [x - pad, y - pad, w + 2 * pad, h + 2 * pad];
    b.innerHTML = `<svg viewBox="${crop.join(' ')}" aria-hidden="true">
      <clipPath id="clue-${name}"><rect x="${crop[0]}" y="${crop[1]}" width="${crop[2]}" height="${crop[3]}" rx="8"/></clipPath>
      <image href="${scene.art}" width="${pictureWidth}" height="${pictureHeight}" clip-path="url(#clue-${name})"/>
      </svg>`;
    b.onclick = () => hint(target);
    return b;
  }));
  camera.reset();
  for (const target of scene.targets) {
    if (left.includes(target)) continue;
    ring(target, false);
    markClue(target[0]);
  }
  updateTally();
  stage.focus({ preventScroll: true });
}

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

function markClue(name: string) {
  const clue = thumb(name);
  clue.classList.add('found');
  clue.setAttribute('aria-label', label(name) + ' found');
  clue.setAttribute('aria-disabled', 'true');
}

function collect(target: Target) {
  const scene = scenes[index]!, [name] = target, { x, y } = midpoint(target);
  ring(target);
  left = left.filter((other) => other !== target);
  (done[scene.id] ??= []).push(name);
  try { localStorage.setItem(saveKey, JSON.stringify(done)); } catch { /* private mode */ }
  markClue(name);
  pop(thumb(name));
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

/** Light up a patch of the picture around the thing. */
function hint(target: Target) {
  if (!left.includes(target)) return;
  effects.querySelector('.hint')?.remove();
  const { x, y } = midpoint(target), angle = Math.random() * Math.PI * 2;
  const r = Math.max(target[3], target[4]) / 2 + 88;
  const cx = x + Math.cos(angle) * 60, cy = y + Math.sin(angle) * 60;
  camera.reveal({ x, y }, Math.min(r, 130));
  add('circle', { class: 'hint', cx, cy, r }, 2500);
  pop(thumb(target[0]));
  sound.hint();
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
