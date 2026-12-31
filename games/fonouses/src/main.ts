import './style.css';
import alphaImage from '../assets/alpha.svg';
import omegaImage from '../assets/omega.svg';
import moudzourisImage from '../assets/moudzouris.svg';
import {
  attack,
  chooseCreature,
  comboGoal,
  createBattle,
  currentRound,
  finishAttack,
  finishEnemyTurn,
  isBattleComplete,
  shouldShowHint,
  specialReady,
  smudgeGoal,
  toggleSpecial,
  type BattleState,
  type LetterId,
} from './battle';

interface LetterSample {
  id: LetterId;
  pair: string;
  name: string;
  image: string;
  alt: string;
  spoken: string;
}

const samples: LetterSample[] = [
  {
    id: 'alpha',
    pair: 'Αα',
    name: 'Η Άλφα',
    image: alphaImage,
    alt: 'Μεγάλο Αα με ένα μικρό κατσικάκι από κάτω',
    spoken: 'Άλφα. ααα.',
  },
  {
    id: 'omega',
    pair: 'Ωω',
    name: 'Η Ωμέγα',
    image: omegaImage,
    alt: 'Μεγάλο Ωω με μια μικρή χελώνα από κάτω',
    spoken: 'Ωμέγα. οοο.',
  },
];

const app = document.querySelector<HTMLElement>('#app')!;
let battle: BattleState | undefined;
let speakingButton: HTMLButtonElement | undefined;
let animationTimer: number | undefined;
let timers: number[] = [];
let speechId = 0;

function finishSpeaking(): void {
  speakingButton?.classList.remove('is-speaking');
  speakingButton = undefined;
  if (animationTimer !== undefined) window.clearTimeout(animationTimer);
  animationTimer = undefined;
}

function cancelSpeech(): void {
  speechId += 1;
  window.speechSynthesis?.cancel();
}

function stop(): void {
  finishSpeaking();
  timers.forEach((timer) => window.clearTimeout(timer));
  timers = [];
  cancelSpeech();
}

function later(callback: () => void, delay: number): void {
  const timer = window.setTimeout(() => {
    timers = timers.filter((item) => item !== timer);
    callback();
  }, delay);
  timers.push(timer);
}

function say(text: string, onend?: () => void): boolean {
  const id = ++speechId;
  const synthesis = window.speechSynthesis;
  synthesis?.cancel();
  if (!synthesis || typeof SpeechSynthesisUtterance === 'undefined') return false;

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'el-GR';
  utterance.rate = 0.72;
  utterance.pitch = 1.05;
  const greekVoice = synthesis.getVoices().find((voice) => voice.lang.toLowerCase().startsWith('el'));
  if (greekVoice) utterance.voice = greekVoice;
  const done = () => {
    if (id === speechId) onend?.();
  };
  utterance.onend = done;
  utterance.onerror = done;
  synthesis.speak(utterance);
  return true;
}

function sampleById(id: LetterId): LetterSample {
  return samples.find((sample) => sample.id === id)!;
}

function speakSample(sample: LetterSample, button: HTMLButtonElement): void {
  finishSpeaking();
  speakingButton = button;
  button.classList.add('is-speaking');
  const feedback = app.querySelector<HTMLElement>('.feedback');
  if (feedback) feedback.textContent = `${sample.name}: ${sample.spoken}`;
  animationTimer = window.setTimeout(finishSpeaking, 1800);
  if (!say(sample.spoken, finishSpeaking) && feedback) {
    feedback.textContent = 'Η φωνή δεν είναι διαθέσιμη σε αυτόν τον browser.';
  }
}

function showLetters(): void {
  stop();
  battle = undefined;
  app.innerHTML = `
    <header>
      <h1>Φωνούλες</h1>
      <p>Διάλεξε ένα γράμμα.</p>
    </header>
    <section class="samples" aria-label="Γράμματα και χαρακτήρες">
      ${samples.map((sample) => `
        <button class="letter-card" type="button" data-letter="${sample.id}" aria-label="${sample.name}. Άκου το γράμμα και τη φωνή.">
          <img src="${sample.image}" alt="${sample.alt}" width="640" height="720" draggable="false" />
          <span class="sound-label" aria-hidden="true"><span class="speaker">🔊</span> Άκου · ${sample.pair}</span>
        </button>
      `).join('')}
    </section>
    <button class="battle-start" type="button"><img src="${moudzourisImage}" alt="" width="360" height="260" draggable="false" /> Μάχη με τον Μουτζούρη</button>
    <p class="feedback" role="status" aria-live="polite">Τα γράμματα πρώτα.</p>
  `;

  app.querySelectorAll<HTMLButtonElement>('.letter-card').forEach((button) => {
    button.addEventListener('click', () => {
      const sample = samples.find((item) => item.id === button.dataset.letter);
      if (sample) speakSample(sample, button);
    });
  });
  app.querySelector<HTMLButtonElement>('.battle-start')!.addEventListener('click', startBattle);
}

function startBattle(): void {
  stop();
  battle = createBattle();
  renderBattle();
}

function particleMarkup(special: boolean): string {
  const count = special ? 22 : 14;
  const distance = special ? 150 : 95;
  return `<div class="particles" aria-hidden="true">${Array.from({ length: count }, (_, index) => {
    const angle = (index / count) * Math.PI * 2;
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;
    return `<span style="--x:${x.toFixed(1)}px;--y:${y.toFixed(1)}px;--delay:${index * 12}ms"></span>`;
  }).join('')}</div>`;
}

function battlePrompt(state: BattleState): string {
  if (state.phase === 'aim') return 'Σύρε τη Φωνούλα στην πινακίδα!';
  if (state.phase === 'attack') return state.lastAttackSpecial ? 'Φωνο-καταιγίδα!' : 'Μπράβο!';
  if (state.phase === 'enemy') return 'Ο Μουτζούρης απαντά!';
  return currentRound(state)?.prompt ?? 'Πάμε!';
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
  const selected = state.selected ? sampleById(state.selected) : null;
  const turnText = state.phase === 'choose'
    ? 'Η σειρά σου!'
    : state.phase === 'aim'
      ? 'Σύρε για επίθεση!'
      : state.phase === 'attack'
        ? 'Φωνο-επίθεση!'
        : 'Η σειρά του Μουτζούρη!';
  const signContent = `
    <span class="sign-letter" aria-hidden="true">${state.phase === 'attack' && selected ? selected.pair : '?'}</span>
    <span class="smudge ${state.phase === 'attack' ? 'cleared' : ''}" aria-hidden="true"></span>
  `;
  const sign = state.phase === 'aim'
    ? `<button class="sign attack-target" type="button" aria-label="Πινακίδα στόχος. Πάτησε για επίθεση.">${signContent}</button>`
    : `<div class="sign ${state.phase === 'attack' ? 'hit' : ''}">${signContent}</div>`;
  const player = selected && (state.phase === 'aim' || state.phase === 'attack')
    ? state.phase === 'aim'
      ? `<button class="attack-creature" type="button" aria-label="Σύρε ${selected.pair} στην πινακίδα"><img src="${selected.image}" alt="" width="640" height="720" draggable="false" /><span>${selected.pair}</span></button>`
      : `<div class="attack-creature attacking"><img src="${selected.image}" alt="" width="640" height="720" draggable="false" /><span>${selected.pair}</span></div>`
    : `<div class="player-pair ${state.phase === 'enemy' ? 'dodging' : ''}">${samples.map((sample) => `<img src="${sample.image}" alt="${sample.pair}" width="640" height="720" draggable="false" />`).join('')}</div>`;
  const specialButton = specialReady(state)
    ? `<button class="special-button" type="button" aria-pressed="${state.specialArmed}">ϟ Φωνο-καταιγίδα!</button>`
    : '';
  const instruction = state.phase === 'choose'
    ? `<section class="answers" aria-label="Διάλεξε τη Φωνούλα">${samples.map((sample) => `
        <button class="answer-card" type="button" data-letter="${sample.id}" aria-label="${sample.pair}, ${sample.name}">
          <img src="${sample.image}" alt="" width="640" height="720" draggable="false" />
          <span class="answer-pair" aria-hidden="true">${sample.pair}</span>
        </button>
      `).join('')}</section>`
    : state.phase === 'aim' && selected
      ? `<div class="action-instruction"><strong>Σύρε ${selected.pair} στην πινακίδα!</strong><span>Ή πάτησε την πινακίδα.</span></div>`
      : state.phase === 'attack'
        ? `<div class="action-instruction"><strong>${state.lastAttackSpecial ? 'Φωνο-καταιγίδα!' : 'Μπράβο!'}</strong><span>Η φωνή καθαρίζει τη μουντζούρα!</span></div>`
        : '<div class="action-instruction"><strong>Ο Μουτζούρης απαντά!</strong><span>Ετοιμάσου για την επόμενη φωνή.</span></div>';

  app.innerHTML = `
    <header class="battle-header">
      <h1>Ο Μουτζούρης</h1>
      <div class="battle-meters">
        <div class="smudge-meter" role="img" aria-label="${state.smudges} από ${smudgeGoal} μουντζούρες">
          ${Array.from({ length: smudgeGoal }, (_, index) => `<span class="${index < state.smudges ? '' : 'removed'}" aria-hidden="true">●</span>`).join('')}
        </div>
        <div class="combo-meter" role="img" aria-label="Φόρτιση ${Math.min(state.combo, comboGoal)} από ${comboGoal}">
          ${Array.from({ length: comboGoal }, (_, index) => `<span class="${index < state.combo ? 'charged' : ''}" aria-hidden="true">ϟ</span>`).join('')}
        </div>
      </div>
      <button class="back-button" type="button">Γράμματα</button>
    </header>
    <div class="duel-arena phase-${state.phase} ${state.specialArmed ? 'special-armed' : ''} ${state.lastAttackSpecial && state.phase === 'attack' ? 'special-attack' : ''}">
      <div class="arena-sun" aria-hidden="true"></div>
      <div class="cloud cloud-one" aria-hidden="true"></div>
      <div class="cloud cloud-two" aria-hidden="true"></div>
      <div class="arena-ground" aria-hidden="true"></div>
      <div class="turn-banner">${turnText}</div>
      <button class="prompt-button arena-prompt" type="button" aria-label="Άκου πάλι"><span aria-hidden="true">🔊</span> Άκου</button>
      ${specialButton}
      <div class="enemy-zone">
        <img class="moudzouris ${state.phase === 'enemy' ? 'throwing' : state.phase === 'attack' ? 'hit' : ''}" src="${moudzourisImage}" alt="Ο Μουτζούρης" width="360" height="260" draggable="false" />
        ${sign}
      </div>
      <div class="player-zone">${player}</div>
      ${state.phase === 'attack' ? `<div class="attack-trail" aria-hidden="true"></div>${particleMarkup(state.lastAttackSpecial)}` : ''}
      ${state.phase === 'enemy' ? '<div class="ink-projectile" aria-hidden="true"></div>' : ''}
    </div>
    <div class="player-tools">${instruction}</div>
    <p class="feedback battle-feedback" role="status" aria-live="polite">${battlePrompt(state)}</p>
  `;

  app.querySelector<HTMLButtonElement>('.back-button')!.addEventListener('click', showLetters);
  app.querySelector<HTMLButtonElement>('.arena-prompt')!.addEventListener('click', () => say(battlePrompt(state)));
  app.querySelectorAll<HTMLButtonElement>('.answer-card').forEach((button) => {
    button.addEventListener('click', () => handleAnswer(button.dataset.letter as LetterId));
  });
  app.querySelector<HTMLButtonElement>('.special-button')?.addEventListener('click', handleSpecial);
  if (state.phase === 'aim') setupAttackDrag();
  if (announce) say(battlePrompt(state));
}

function handleSpecial(): void {
  if (!battle) return;
  const next = toggleSpecial(battle);
  if (next === battle) return;
  battle = next;
  renderBattle(false);
  say(battle.specialArmed ? 'Φωνο-καταιγίδα έτοιμη!' : battlePrompt(battle));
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
    say('Σύρε τη Φωνούλα στην πινακίδα!');
    return;
  }

  const message = `Πάμε πάλι. ${round.sound}.`;
  const feedback = app.querySelector<HTMLElement>('.feedback');
  if (feedback) feedback.textContent = message;
  app.querySelector(`.answer-card[data-letter="${id}"]`)?.classList.add('wrong');
  app.querySelector('.moudzouris')?.classList.add('giggle');
  if (shouldShowHint(next.mistakes)) {
    app.querySelector(`.answer-card[data-letter="${round.target}"]`)?.classList.add('hint');
  }
  say(message);
}

function performAttack(): void {
  if (!battle || battle.phase !== 'aim') return;
  battle = attack(battle);
  const special = battle.lastAttackSpecial;
  renderBattle(false);
  say(special ? 'Φωνο-καταιγίδα!' : 'Μπράβο!');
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
  const token = app.querySelector<HTMLButtonElement>('.attack-creature');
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
    const feedback = app.querySelector<HTMLElement>('.feedback');
    if (feedback) feedback.textContent = 'Πιο κοντά! Σύρε επάνω στην πινακίδα.';
    say('Πιο κοντά! Σύρε επάνω στην πινακίδα.');
  });
  token.addEventListener('pointercancel', () => {
    dragging = false;
    token.classList.remove('dragging');
    token.style.transform = '';
  });
  target.addEventListener('click', performAttack);
}

function renderCompletion(): void {
  app.innerHTML = `
    <header class="battle-header">
      <h1>Νίκη των Φωνών!</h1>
    </header>
    <section class="completion">
      ${particleMarkup(true)}
      <img class="moudzouris" src="${moudzourisImage}" alt="Ο Μουτζούρης χαμογελάει" width="360" height="260" draggable="false" />
      <h2>Μπράβο!</h2>
      <p>Ο Μουτζούρης έμεινε χωρίς μουντζούρες!</p>
      <div class="completion-actions">
        <button class="prompt-button again-button" type="button">Ρεβάνς</button>
        <button class="back-button letters-button" type="button">Γράμματα</button>
      </div>
    </section>
    <p class="feedback" role="status" aria-live="polite">Νίκη των Φωνών!</p>
  `;
  app.querySelector<HTMLButtonElement>('.again-button')!.addEventListener('click', startBattle);
  app.querySelector<HTMLButtonElement>('.letters-button')!.addEventListener('click', showLetters);
  say('Μπράβο! Νίκη των Φωνών!');
}

window.addEventListener('pagehide', stop, { once: true });
showLetters();
