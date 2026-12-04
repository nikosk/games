import { createHinter, replay } from '../board';
import type { PuzzleKind } from '../types';
import { generateNext, maxLevel, nextLevel } from './generate';

/** Look at a repeating pattern and pick what comes next. */
export const nextInLine: PuzzleKind = {
  id: 'next-in-line',
  maxLevel,
  start(root, ctx) {
    const puzzle = generateNext(nextLevel(ctx.level), ctx.theme.symbols, ctx.rng);
    const slots = puzzle.shown.length + 1;
    // Each symbol gets its own note, so the pattern sounds like a tune.
    const notes = [...new Set(puzzle.shown)];

    root.innerHTML = `
      <div class="next">
        <div class="pattern-area">
          <div class="pattern">
            ${puzzle.shown.map((s, i) => `<div class="tile" style="animation-delay:${i * 60}ms">${ctx.theme.render(s)}</div>`).join('')}
            <div class="tile slot" style="animation-delay:${puzzle.shown.length * 60}ms"><span class="question">?</span></div>
          </div>
        </div>
        <div class="choices-tray">
          ${puzzle.choices.map((s, i) => `<button class="choice-card" data-index="${i}" aria-label="choice">${ctx.theme.render(s)}</button>`).join('')}
        </div>
      </div>`;
    const area = root.querySelector<HTMLElement>('.pattern-area')!;
    const pattern = root.querySelector<HTMLElement>('.pattern')!;
    const tiles = [...root.querySelectorAll<HTMLElement>('.tile')];
    const slot = root.querySelector<HTMLElement>('.slot')!;
    const buttons = [...root.querySelectorAll<HTMLButtonElement>('.choice-card')];

    const resize = () => {
      const gap = 8;
      const size = Math.floor(Math.min((area.clientWidth - gap * (slots - 1)) / slots, area.clientHeight * 0.8, 130));
      pattern.style.setProperty('--cell', `${Math.max(size, 28)}px`);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(area);
    resize();

    const timers: number[] = [];
    let done = false;
    const hinter = createHinter(() => buttons[puzzle.choices.indexOf(puzzle.answer)]);
    hinter.reset();

    const choose = (i: number) => {
      if (done) return;
      const button = buttons[i]!;
      if (puzzle.choices[i] !== puzzle.answer) {
        replay(button, 'wiggle');
        ctx.sound.miss();
        hinter.reset();
        return;
      }
      done = true;
      hinter.stop();
      button.classList.add('used');
      slot.innerHTML = ctx.theme.render(puzzle.answer);
      slot.classList.add('found');
      replay(slot, 'bounce');
      // Play the whole pattern back as a little tune.
      tiles.forEach((tile, t) => {
        timers.push(
          window.setTimeout(() => {
            replay(tile, 'cheer');
            ctx.sound.found(2 * notes.indexOf(puzzle.shown[t] ?? puzzle.answer));
          }, 200 + t * 120),
        );
      });
      timers.push(window.setTimeout(() => ctx.solved(), 300 + tiles.length * 120));
    };
    buttons.forEach((button, i) => button.addEventListener('pointerdown', () => choose(i)));
    buttons.forEach((button, i) =>
      button.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          choose(i);
        }
      }),
    );

    return () => {
      observer.disconnect();
      hinter.stop();
      timers.forEach((t) => window.clearTimeout(t));
    };
  },
};
