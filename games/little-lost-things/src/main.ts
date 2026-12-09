import './style.css';
import { scenes } from './scenes';
import * as sound from './sound';
import { things, type ThingName } from './things';

const $ = <T extends Element = HTMLElement>(q: string) => document.querySelector<T>(q)!;
const book = $('#book'), page = $('#page'), stage = $('#stage'), strip = $('#strip'), party = $('#party');
const ns = 'http://www.w3.org/2000/svg';
const box = '0 0 1540 1000';
const saveKey = 'little-lost-things';

let done: Record<string, ThingName[]> = {};
try { done = JSON.parse(localStorage.getItem(saveKey) ?? '{}') ?? {}; } catch { /* start fresh */ }
const save = () => { try { localStorage.setItem(saveKey, JSON.stringify(done)); } catch { /* private mode */ } };

let index = 0;
let left: ThingName[] = [];
let svg: SVGSVGElement;
let partyTimer = 0;

const pictures = scenes.map((s) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="${ns}" viewBox="${box}">${s.art}</svg>`));

function showBook() {
  clearTimeout(partyTimer);
  page.hidden = true;
  book.hidden = false;
  $('#pages').replaceChildren(...scenes.map((s, i) => {
    const card = document.createElement('button');
    card.className = 'card';
    card.setAttribute('aria-label', s.title);
    card.style.setProperty('--c', s.color);
    card.innerHTML = `<img src="${pictures[i]}" alt="" draggable="false"><span>${s.targets.map((t) => `<i class="${done[s.id]?.includes(t) ? 'on' : ''}"></i>`).join('')}</span>`;
    card.onclick = () => open(i);
    return card;
  }));
}

function open(i: number) {
  clearTimeout(partyTimer);
  index = i;
  const s = scenes[i]!;
  // A finished picture starts over.
  if ((done[s.id]?.length ?? 0) >= s.targets.length) delete done[s.id];
  left = s.targets.filter((t) => !done[s.id]?.includes(t));
  book.hidden = true;
  page.hidden = false;
  party.hidden = true;
  party.querySelectorAll('.bit').forEach((b) => b.remove());
  stage.innerHTML = `<svg viewBox="${box}" role="img" aria-label="${s.title}">${s.art}</svg>`;
  svg = stage.querySelector('svg')!;
  strip.replaceChildren(...s.targets.map((t, n) => {
    const b = document.createElement('button');
    b.className = 'thumb';
    b.dataset.thing = t;
    b.setAttribute('aria-label', 'Find the ' + t.replace(/[A-Z]/g, (x) => ' ' + x.toLowerCase()));
    b.style.setProperty('--c', ['#f6d3b0', '#cfe0b8', '#bfdfe2', '#f3c4bd', '#d9cbe6'][n]!);
    b.innerHTML = `<svg viewBox="-70 -70 140 140" aria-hidden="true"><g>${things[t]()}</g></svg>`;
    b.onclick = () => hint(t);
    return b;
  }));
  for (const t of strip.querySelectorAll('svg')) {
    const b = t.querySelector('g')!.getBBox(), size = Math.max(b.width, b.height) * 1.45;
    t.setAttribute('viewBox', `${b.x + b.width / 2 - size / 2} ${b.y + b.height / 2 - size / 2} ${size} ${size}`);
  }
  for (const t of s.targets) if (!left.includes(t)) { ring(t); thumb(t).classList.add('found'); }
}

const thumb = (t: ThingName) => strip.querySelector<HTMLElement>(`[data-thing="${t}"]`)!;
const lost = (t: ThingName) => svg.querySelector<SVGGElement>(`[data-thing="${t}"]`)!;

function toScene(x: number, y: number) { return new DOMPoint(x, y).matrixTransform(svg.getScreenCTM()!.inverse()); }

/** Center and size of a thing, in picture units. */
function spot(t: ThingName) {
  const b = lost(t).getBoundingClientRect();
  const a = toScene(b.left, b.top), z = toScene(b.right, b.bottom);
  return { x: (a.x + z.x) / 2, y: (a.y + z.y) / 2, rx: (z.x - a.x) / 2, ry: (z.y - a.y) / 2 };
}

function add(tag: string, attrs: Record<string, string | number>, life = 0) {
  const el = document.createElementNS(ns, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  svg.append(el);
  if (life) setTimeout(() => el.remove(), life);
  return el;
}

function play(el: Element, name: string) {
  el.classList.remove(name);
  el.getBoundingClientRect();
  el.classList.add(name);
  el.addEventListener('animationend', () => el.classList.remove(name), { once: true });
}

function ring(t: ThingName) {
  const { x, y, rx, ry } = spot(t), q = Math.max(rx, ry) + 18;
  add('path', { class: 'ring', pathLength: 1, d: `M${x - q * .5} ${y - q * .9}C${x - q * 1.5} ${y - q * .3} ${x - q * 1.1} ${y + q * 1.1} ${x} ${y + q}C${x + q * 1.4} ${y + q * .95} ${x + q * 1.3} ${y - q * 1.1} ${x} ${y - q}Q${x - q * .5} ${y - q * 1.02} ${x - q * .8} ${y - q * .62}` });
}

function collect(t: ThingName) {
  const s = scenes[index]!, { x, y } = spot(t);
  ring(t);
  left = left.filter((q) => q !== t);
  (done[s.id] ??= []).push(t);
  save();
  play(lost(t), 'wiggle');
  thumb(t).classList.add('found');
  play(thumb(t), 'pop');
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, dot = add('circle', { class: 'spark', cx: x, cy: y, r: 11, fill: ['#fff3b8', '#f4b942', '#f1817a'][i % 3]! }, 900);
    dot.style.setProperty('--x', Math.cos(a) * 120 + 'px');
    dot.style.setProperty('--y', Math.sin(a) * 120 + 'px');
  }
  sound.found(s.targets.length - left.length);
  if (!left.length) partyTimer = window.setTimeout(celebrate, 1300);
}

function celebrate() {
  party.hidden = false;
  sound.party();
  for (let i = 0; i < 50; i++) {
    const bit = document.createElement('div');
    bit.className = 'bit';
    bit.style.cssText = `left:${Math.random() * 100}%;background:${['#e0675a', '#f4cf6d', '#5e93ab', '#7dae67', '#b48ac0'][i % 5]};animation-delay:${Math.random()}s;--x:${Math.random() * 160 - 80}px`;
    party.append(bit);
  }
}

/** Lights up the right part of the picture without pointing straight at the thing. */
function hint(t: ThingName) {
  if (!left.includes(t)) return;
  svg.querySelectorAll('.hint').forEach((h) => h.remove());
  const { x, y } = spot(t), a = Math.random() * 6.28;
  add('circle', { class: 'hint', cx: x + Math.cos(a) * 90, cy: y + Math.sin(a) * 90, r: 190 }, 2500);
  play(thumb(t), 'pop');
  sound.hint();
}

stage.addEventListener('pointerdown', (ev) => {
  if (!ev.isPrimary || !party.hidden) return;
  let best: ThingName | undefined, bestGap = Infinity;
  for (const t of left) {
    const b = lost(t).getBoundingClientRect();
    const cx = (b.left + b.right) / 2, cy = (b.top + b.bottom) / 2;
    const dx = Math.abs(ev.clientX - cx), dy = Math.abs(ev.clientY - cy);
    // Small fingers get a little extra room.
    const inside = dx < Math.max(30, b.width / 2 + 10) && dy < Math.max(30, b.height / 2 + 10);
    if (inside && dx + dy < bestGap) { best = t; bestGap = dx + dy; }
  }
  if (best) return collect(best);
  const bob = (ev.target as Element).closest('.friend')?.querySelector('.bob');
  if (bob) { play(bob, 'hop'); sound.squeak(); return; }
  const at = toScene(ev.clientX, ev.clientY);
  add('circle', { class: 'miss', cx: at.x, cy: at.y, r: 24 }, 500);
  sound.miss();
});
$('#back').onclick = showBook;
$('#next').onclick = () => index + 1 < scenes.length ? open(index + 1) : showBook();
document.addEventListener('contextmenu', (ev) => ev.preventDefault());

showBook();
