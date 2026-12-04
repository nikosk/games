import './style.css';
import { puzzleKinds } from './puzzles';
import type { PuzzleKind } from './puzzles/types';
import { makeRng, pick } from './rng';
import { sound } from './sound';
import { themes, type Theme } from './themes';

const SAVE_KEY = 'peek-and-find';
const SOLVES_PER_LEVEL = 3;

interface Save {
  stars: number;
  solved: Record<string, number>;
}

function load(): Save {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY) ?? '{}') as Partial<Save>;
    return { stars: raw.stars ?? 0, solved: raw.solved ?? {} };
  } catch {
    return { stars: 0, solved: {} };
  }
}

function store(): void {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  } catch {
    // Progress just won't be remembered.
  }
}

const save = load();
const rng = makeRng();
const app = document.querySelector<HTMLElement>('#app')!;
let cleanup: (() => void) | undefined;
let timers: number[] = [];

function stop(): void {
  cleanup?.();
  cleanup = undefined;
  timers.forEach((t) => window.clearTimeout(t));
  timers = [];
}

function showMenu(): void {
  stop();
  app.innerHTML = `
    <div class="menu">
      <h1>Peek <span>&amp;</span> Find</h1>
      <div class="choices">
        ${themes
          .map(
            (t) => `<button class="choice" data-theme="${t.id}" style="--tint:${t.color}">
              <span class="choice-icons">${t.symbols.slice(0, 3).map((s) => t.render(s)).join('')}</span>
              <span class="choice-title">${t.title}</span>
            </button>`,
          )
          .join('')}
      </div>
      <div class="menu-stars">⭐ ${save.stars}</div>
    </div>`;
  app.querySelectorAll<HTMLButtonElement>('.choice').forEach((button) => {
    button.addEventListener('click', () => {
      sound.unlock();
      sound.tap();
      const theme = themes.find((t) => t.id === button.dataset.theme);
      if (theme) play(theme);
    });
  });
}

function levelFor(kind: PuzzleKind): number {
  return Math.min(kind.maxLevel, Math.floor((save.solved[kind.id] ?? 0) / SOLVES_PER_LEVEL));
}

function play(theme: Theme): void {
  stop();
  app.innerHTML = `
    <div class="play" style="--tint:${theme.color}">
      <button class="home" aria-label="Home">🏠</button>
      <div class="stars" aria-live="polite">⭐ <b>${save.stars}</b></div>
      <div class="puzzle"></div>
      <div class="confetti"></div>
    </div>`;
  app.querySelector('.home')!.addEventListener('click', () => {
    sound.tap();
    showMenu();
  });
  const root = app.querySelector<HTMLElement>('.puzzle')!;
  const starCount = app.querySelector<HTMLElement>('.stars b')!;
  const confetti = app.querySelector<HTMLElement>('.confetti')!;

  const next = () => {
    cleanup?.();
    const kind = pick(rng, puzzleKinds);
    root.classList.remove('leaving');
    cleanup = kind.start(root, {
      theme,
      level: levelFor(kind),
      rng,
      sound,
      solved: () => {
        save.stars += 1;
        save.solved[kind.id] = (save.solved[kind.id] ?? 0) + 1;
        store();
        sound.win();
        starCount.textContent = String(save.stars);
        burst(confetti);
        timers.push(window.setTimeout(() => root.classList.add('leaving'), 1500));
        timers.push(window.setTimeout(next, 1900));
      },
    });
  };
  next();
}

function burst(layer: HTMLElement): void {
  layer.innerHTML = '';
  const bits = ['⭐', '✨', '🌟', '💛'];
  for (let i = 0; i < 26; i++) {
    const bit = document.createElement('span');
    bit.textContent = pick(rng, bits);
    const angle = rng() * Math.PI * 2;
    const dist = 25 + rng() * 30;
    bit.style.setProperty('--x', `${Math.cos(angle) * dist}vmin`);
    bit.style.setProperty('--y', `${Math.sin(angle) * dist}vmin`);
    bit.style.setProperty('--r', `${rng() * 720 - 360}deg`);
    bit.style.animationDelay = `${rng() * 120}ms`;
    layer.append(bit);
  }
  timers.push(window.setTimeout(() => (layer.innerHTML = ''), 1800));
}

showMenu();
