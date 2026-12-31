import './style.css';
import {
  attack,
  chooseCreature,
  createBattle,
  currentRound,
  finishAttack,
  finishEnemyTurn,
  isBattleComplete,
  shouldShowHint,
  smudgeGoal,
  type BattleState,
  type LetterId,
} from '../../fonouses/src/battle';
import { heroById, letterHeroes, type LetterHero } from './letters';

const app = document.querySelector<HTMLElement>('#app')!;
const enemyImage = `${import.meta.env.BASE_URL}moudzouris.webp`;
const arenaImage = `${import.meta.env.BASE_URL}arena.webp`;
let battle: BattleState | undefined;
let timers: number[] = [];

function stop(): void {
  timers.forEach((timer) => window.clearTimeout(timer));
  timers = [];
  window.speechSynthesis?.cancel();
}

function later(callback: () => void, delay: number): void {
  const timer = window.setTimeout(() => {
    timers = timers.filter((item) => item !== timer);
    callback();
  }, delay);
  timers.push(timer);
}

function say(text: string): boolean {
  const synthesis = window.speechSynthesis;
  synthesis?.cancel();
  if (!synthesis || typeof SpeechSynthesisUtterance === 'undefined') return false;

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'el-GR';
  utterance.rate = 0.72;
  utterance.pitch = 1.05;
  const greekVoice = synthesis.getVoices().find((voice) => voice.lang.toLowerCase().startsWith('el'));
  if (greekVoice) utterance.voice = greekVoice;
  synthesis.speak(utterance);
  return true;
}

function setFeedback(text: string): void {
  const element = app.querySelector<HTMLElement>('.feedback');
  if (element) element.textContent = text;
}

function heroMarkup(hero: LetterHero): string {
  return `<span class="letter-figure ${hero.id}" aria-hidden="true">
    <span class="letter-upper">${hero.upper}<span class="letter-face"><span class="eye eye-left"></span><span class="eye eye-right"></span><span class="smile"></span></span></span>
    <span class="letter-lower">${hero.lower}</span>
    <span class="limb arm-left"></span><span class="limb arm-right"></span>
    <span class="limb leg-left"></span><span class="limb leg-right"></span>
  </span>`;
}

function showLetters(): void {
  stop();
  battle = undefined;
  app.innerHTML = `
    <header class="home-header">
      <h1>Φωνούλες</h1>
      <p>Τα γράμματα είναι οι ήρωες!</p>
    </header>
    <section class="letter-picker" aria-label="Διάλεξε ένα γράμμα">
      <p class="instruction">Πάτησε ένα γράμμα για να ακούσεις τη φωνή του.</p>
      <div class="hero-grid">
        ${letterHeroes.map((hero) => `
          <button class="hero-card ${hero.id}" type="button" data-letter="${hero.id}" aria-label="${hero.name}. Άκου ${hero.sound}.">
            ${heroMarkup(hero)}
            <span class="hero-name">${hero.name}</span>
            <span class="hero-sound">🔊 ${hero.pair} · ${hero.sound}</span>
          </button>
        `).join('')}
      </div>
      <button class="start-button" type="button">Μάχη με τον Μουτζούρη</button>
    </section>
    <p class="feedback" role="status" aria-live="polite">Διάλεξε ένα γράμμα.</p>
  `;

  app.querySelectorAll<HTMLButtonElement>('.hero-card').forEach((button) => {
    button.addEventListener('click', () => {
      const hero = heroById(button.dataset.letter as LetterId);
      stop();
      app.querySelectorAll('.hero-card').forEach((item) => item.classList.remove('is-speaking'));
      button.classList.add('is-speaking');
      setFeedback(`${hero.name}: ${hero.sound}`);
      if (!say(hero.spoken)) setFeedback('Η φωνή δεν είναι διαθέσιμη σε αυτόν τον browser.');
      later(() => button.classList.remove('is-speaking'), 1800);
    });
  });
  app.querySelector<HTMLButtonElement>('.start-button')!.addEventListener('click', startBattle);
}

function startBattle(): void {
  stop();
  battle = createBattle();
  renderBattle();
}

function battlePrompt(state: BattleState): string {
  const round = currentRound(state);
  if (state.phase === 'choose') return round?.prompt ?? 'Πάμε!';
  if (state.phase === 'aim' && state.selected) return `Σύρε το ${heroById(state.selected).pair} στην πινακίδα!`;
  if (state.phase === 'attack') return 'Μπράβο! Το γράμμα καθαρίζει τη μουντζούρα!';
  if (state.phase === 'enemy') return 'Ο Μουτζούρης απαντά!';
  return round?.prompt ?? 'Πάμε!';
}

function renderBattle(announce = true): void {
  stop();
  if (!battle) return;
  if (isBattleComplete(battle)) {
    renderCompletion();
    return;
  }
  const round = currentRound(battle);
  if (!round) {
    renderCompletion();
    return;
  }

  const state = battle;
  const selected = state.selected ? heroById(state.selected) : null;
  const prompt = battlePrompt(state);
  const signLetter = state.phase === 'attack' && selected ? selected.pair : '?';
  const signContent = `
    <span class="sign-letter" aria-hidden="true">${signLetter}</span>
    <span class="smudge ${state.phase === 'attack' ? 'cleared' : ''}" aria-hidden="true"></span>
  `;
  const sign = state.phase === 'aim'
    ? `<button class="sign attack-target" type="button" aria-label="Πινακίδα στόχος. Πάτησε για επίθεση.">${signContent}</button>`
    : `<div class="sign ${state.phase === 'attack' ? 'hit' : ''}">${signContent}</div>`;
  const player = selected && (state.phase === 'aim' || state.phase === 'attack')
    ? state.phase === 'aim'
      ? `<button class="attack-hero" type="button" aria-label="Σύρε ${selected.pair} στην πινακίδα">${heroMarkup(selected)}</button>`
      : `<div class="attack-hero attacking">${heroMarkup(selected)}</div>`
    : `<div class="hero-pair ${state.phase === 'enemy' ? 'dodging' : ''}">${letterHeroes.map((hero) => `<div class="player-hero">${heroMarkup(hero)}</div>`).join('')}</div>`;
  const controls = state.phase === 'choose'
    ? `<section class="answers" aria-label="Διάλεξε το γράμμα">${letterHeroes.map((hero) => `
        <button class="answer-card ${hero.id}" type="button" data-letter="${hero.id}" aria-label="${hero.pair}, ${hero.name}">
          ${heroMarkup(hero)}
          <span class="answer-sound">${hero.sound}</span>
        </button>
      `).join('')}</section>`
    : `<div class="action-panel"><strong>${prompt}</strong><span>${state.phase === 'aim' ? 'Ή πάτησε την πινακίδα.' : state.phase === 'attack' ? 'Η φωνή του γράμματος καθαρίζει το σημάδι.' : 'Ετοιμάσου για το επόμενο γράμμα.'}</span></div>`;

  app.innerHTML = `
    <header class="battle-header">
      <button class="back-button" type="button">← Γράμματα</button>
      <h1>Μάχη των γραμμάτων</h1>
      <div class="smudge-meter" role="img" aria-label="${state.smudges} από ${smudgeGoal} μουντζούρες">
        ${Array.from({ length: smudgeGoal }, (_, index) => `<span class="${index < state.smudges ? '' : 'removed'}" aria-hidden="true">●</span>`).join('')}
      </div>
    </header>
    <section class="battle-screen">
      <div class="arena phase-${state.phase}" style="background-image: url('${arenaImage}')">
        <div class="prompt-banner">${prompt}</div>
        <button class="listen-button" type="button" aria-label="Άκου πάλι">🔊 Άκου</button>
        <div class="enemy-zone">
          <img class="enemy-image ${state.phase === 'enemy' ? 'throwing' : state.phase === 'attack' ? 'hit' : ''}" src="${enemyImage}" alt="Ο Μουτζούρης" width="768" height="768" draggable="false" />
          ${sign}
        </div>
        <div class="player-zone">${player}</div>
        ${state.phase === 'attack' ? '<div class="attack-trail" aria-hidden="true"></div>' : ''}
        ${state.phase === 'enemy' ? '<div class="ink-projectile" aria-hidden="true"></div>' : ''}
      </div>
      <div class="battle-controls">${controls}</div>
    </section>
    <p class="feedback" role="status" aria-live="polite">${prompt}</p>
  `;

  app.querySelector<HTMLButtonElement>('.back-button')!.addEventListener('click', showLetters);
  app.querySelector<HTMLButtonElement>('.listen-button')!.addEventListener('click', () => say(prompt));
  app.querySelectorAll<HTMLButtonElement>('.answer-card').forEach((button) => {
    button.addEventListener('click', () => handleAnswer(button.dataset.letter as LetterId));
  });
  if (state.phase === 'aim') setupAttackDrag();
  if (announce) say(prompt);
}

function handleAnswer(id: LetterId): void {
  if (!battle || battle.phase !== 'choose') return;
  const round = currentRound(battle);
  if (!round) return;
  const next = chooseCreature(battle, id);
  const correct = next.phase === 'aim';
  battle = next;
  renderBattle(false);
  if (correct) {
    say(`Σύρε το ${heroById(id).pair} στην πινακίδα!`);
    return;
  }

  const message = `Πάμε πάλι. ${round.sound}.`;
  setFeedback(message);
  app.querySelector(`.answer-card[data-letter="${id}"]`)?.classList.add('wrong');
  app.querySelector('.enemy-image')?.classList.add('giggle');
  if (shouldShowHint(next.mistakes)) {
    app.querySelector(`.answer-card[data-letter="${round.target}"]`)?.classList.add('hint');
  }
  say(message);
}

function performAttack(): void {
  if (!battle || battle.phase !== 'aim') return;
  battle = attack(battle);
  renderBattle(false);
  say('Μπράβο! Το γράμμα καθαρίζει τη μουντζούρα!');
  later(() => {
    if (!battle) return;
    battle = finishAttack(battle);
    if (isBattleComplete(battle)) {
      renderBattle();
      return;
    }
    renderBattle(false);
    say('Ο Μουτζούρης απαντά!');
    later(() => {
      if (!battle) return;
      battle = finishEnemyTurn(battle);
      renderBattle();
    }, 1100);
  }, 900);
}

function setupAttackDrag(): void {
  const token = app.querySelector<HTMLButtonElement>('.attack-hero');
  const target = app.querySelector<HTMLButtonElement>('.attack-target');
  if (!token || !target || !battle || battle.phase !== 'aim') return;
  let startX = 0;
  let startY = 0;
  let dragging = false;

  token.addEventListener('pointerdown', (event) => {
    if (!battle || battle.phase !== 'aim') return;
    dragging = true;
    startX = event.clientX;
    startY = event.clientY;
    token.setPointerCapture(event.pointerId);
    token.classList.add('dragging');
    event.preventDefault();
  });
  token.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    const x = event.clientX - startX;
    const y = event.clientY - startY;
    token.style.transform = `translate(${x}px, ${y}px) scale(1.08)`;
    event.preventDefault();
  });
  token.addEventListener('pointerup', (event) => {
    if (!dragging) return;
    dragging = false;
    token.classList.remove('dragging');
    token.style.transform = '';
    const rect = target.getBoundingClientRect();
    const margin = 42;
    const hit = event.clientX >= rect.left - margin
      && event.clientX <= rect.right + margin
      && event.clientY >= rect.top - margin
      && event.clientY <= rect.bottom + margin;
    if (hit) {
      performAttack();
      return;
    }
    setFeedback('Πιο κοντά! Σύρε το γράμμα επάνω στην πινακίδα.');
    say('Πιο κοντά! Σύρε το γράμμα επάνω στην πινακίδα.');
  });
  token.addEventListener('pointercancel', () => {
    dragging = false;
    token.classList.remove('dragging');
    token.style.transform = '';
  });
  target.addEventListener('click', performAttack);
}

function renderCompletion(): void {
  stop();
  app.innerHTML = `
    <header class="home-header"><h1>Μπράβο!</h1><p>Τα γράμματα νίκησαν!</p></header>
    <section class="completion">
      <div class="completion-heroes">${letterHeroes.map(heroMarkup).join('')}</div>
      <h2>Η φωνή καθάρισε τα σημάδια!</h2>
      <p>Άλφα και Ωμέγα έπαιξαν μαζί.</p>
      <div class="completion-actions">
        <button class="start-button again-button" type="button">Ρεβάνς</button>
        <button class="back-button letters-button" type="button">Γράμματα</button>
      </div>
    </section>
    <p class="feedback" role="status" aria-live="polite">Μπράβο! Τα γράμματα νίκησαν!</p>
  `;
  app.querySelector<HTMLButtonElement>('.again-button')!.addEventListener('click', startBattle);
  app.querySelector<HTMLButtonElement>('.letters-button')!.addEventListener('click', showLetters);
  say('Μπράβο! Τα γράμματα νίκησαν!');
}

window.addEventListener('pagehide', stop, { once: true });
showLetters();
