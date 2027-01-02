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
import { gramatouliaName, gramatouliaPrompt, heroById, letterHeroes, type LetterHero } from './letters';

const app = document.querySelector<HTMLElement>('#app')!;
const nanoAsset = (file: string): string => `${import.meta.env.BASE_URL}nano/${file}`;
const arenaImage = nanoAsset('background.webp');
const enemyIdleImage = nanoAsset('enemy-idle.webp');
const enemyAttackImage = nanoAsset('enemy-attack.webp');
const inkImage = nanoAsset('ink.webp');
const sparkImage = nanoAsset('spark.webp');
const impactImage = nanoAsset('impact.webp');
app.style.setProperty('--nano-background', `url("${arenaImage}")`);
let battle: BattleState | undefined;
let selectorLetter: LetterId = 'alpha';
let battleMusic: HTMLAudioElement | undefined;
let musicEnabled = true;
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

function updateMusicButton(): void {
  const button = app.querySelector<HTMLButtonElement>('[data-music-toggle]');
  if (!button) return;
  const label = musicEnabled ? 'Σίγαση μουσικής' : 'Ενεργοποίηση μουσικής';
  button.textContent = musicEnabled ? '🎵' : '🔇';
  button.setAttribute('aria-label', label);
  button.setAttribute('title', label);
  button.setAttribute('aria-pressed', String(musicEnabled));
}

function stopBattleMusic(): void {
  if (!battleMusic) return;
  battleMusic.pause();
  if (battleMusic.readyState > 0) battleMusic.currentTime = 0;
}

function startBattleMusic(): void {
  if (!musicEnabled) return;
  if (!battleMusic) {
    battleMusic = document.createElement('audio');
    battleMusic.src = `${import.meta.env.BASE_URL}audio/battle-tune.wav`;
    battleMusic.loop = true;
    battleMusic.volume = 0.38;
    battleMusic.preload = 'auto';
    battleMusic.hidden = true;
    battleMusic.dataset.battleMusic = '';
    document.body.append(battleMusic);
  }
  const audio = battleMusic;
  void audio.play().catch((error: unknown) => {
    if (error instanceof DOMException && error.name === 'AbortError') return;
    musicEnabled = false;
    updateMusicButton();
  });
}

function toggleBattleMusic(): void {
  musicEnabled = !musicEnabled;
  if (musicEnabled) startBattleMusic();
  else battleMusic?.pause();
  updateMusicButton();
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
  if (element) {
    element.textContent = text;
    element.classList.add('visible');
  }
}

function heroMarkup(hero: LetterHero, pose: 'idle' | 'attack' = 'idle'): string {
  const image = pose === 'attack' ? hero.attackImage : hero.idleImage;
  return `<span class="gramatoulion ${hero.id}" aria-hidden="true">
    <img class="gramatoulion-sprite" src="${nanoAsset(image)}" alt="" width="768" height="768" draggable="false" />
    <span class="gramatoulion-pair">${hero.pair}</span>
  </span>`;
}

function showLetters(): void {
  stop();
  stopBattleMusic();
  app.classList.remove('battle-active');
  battle = undefined;
  app.innerHTML = `
    <header class="home-header">
      <h1>${gramatouliaName}</h1>
      <p>Τα γράμματα είναι οι ήρωες!</p>
    </header>
    <section class="letter-picker" aria-label="Διάλεξε ένα γράμμα">
      <p class="instruction">Πάτησε ένα γραμματούλι για να ακούσεις τη φωνή του.</p>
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
  stopBattleMusic();
  selectorLetter = 'alpha';
  battle = createBattle();
  renderBattle();
  startBattleMusic();
}

function battlePrompt(state: BattleState): string {
  const round = currentRound(state);
  const roundPrompt = round ? gramatouliaPrompt(round.prompt) : 'Πάμε!';
  if (state.phase === 'choose') return roundPrompt;
  if (state.phase === 'aim' && state.selected) return `Σύρε το γραμματούλι ${heroById(state.selected).pair} στην πινακίδα!`;
  if (state.phase === 'attack') return 'Μπράβο! Το γράμμα καθαρίζει τη μουντζούρα!';
  if (state.phase === 'enemy') return 'Ο Μουτζούρης απαντά!';
  return roundPrompt;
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

  app.classList.add('battle-active');
  const state = battle;
  const selected = state.selected ? heroById(state.selected) : null;
  const selector = heroById(selectorLetter);
  const prompt = battlePrompt(state);
  const signLetter = state.phase === 'attack' && selected ? selected.pair : '?';
  const signContent = `
    <span class="sign-letter" aria-hidden="true">${signLetter}</span>
    <img class="smudge ${state.phase === 'attack' ? 'cleared' : ''}" src="${inkImage}" alt="" width="512" height="512" draggable="false" />
  `;
  const sign = state.phase === 'choose'
    ? `<button class="sign attack-target" data-submit-letter type="button" aria-label="Διάλεξε ${selector.pair}">${signContent}</button>`
    : `<div class="sign ${state.phase === 'attack' ? 'hit' : ''}">${signContent}</div>`;
  const player = state.phase === 'attack' && selected
    ? `<div class="attack-hero attacking">${heroMarkup(selected, 'attack')}</div>`
    : state.phase === 'enemy'
      ? `<div class="hero-pair dodging">${letterHeroes.map((hero) => `<div class="player-hero">${heroMarkup(hero)}</div>`).join('')}</div>`
      : '';
  const controls = state.phase === 'choose'
    ? `<section class="letter-selector" aria-label="Διάλεξε το γράμμα">
        <button class="selector-arrow previous" data-selector-previous type="button" aria-label="Προηγούμενο γράμμα">‹</button>
        <button class="selector-letter ${selector.id}" data-selector-letter type="button" aria-label="${selector.pair}, ${selector.name}. Πάτησε για να διαλέξεις.">
          <span class="gramatoulion ${selector.id}" aria-hidden="true"><img class="gramatoulion-sprite" src="${nanoAsset(selector.idleImage)}" alt="" width="768" height="768" draggable="false" /></span>
          <span class="selector-copy"><strong>${selector.pair}</strong><span>${selector.sound}</span></span>
        </button>
        <button class="selector-arrow next" data-selector-next type="button" aria-label="Επόμενο γράμμα">›</button>
        <p class="selector-help">Σύρε αριστερά ή δεξιά. Μετά πάτα το γράμμα ή την πινακίδα.</p>
      </section>`
    : `<div class="action-panel"><strong>${prompt}</strong><span>${state.phase === 'attack' ? 'Η φωνή του γράμματος καθαρίζει το σημάδι.' : 'Ετοιμάσου για το επόμενο γράμμα.'}</span></div>`;

  const enemyImage = state.phase === 'enemy' ? enemyAttackImage : enemyIdleImage;
  app.innerHTML = `
    <header class="battle-header">
      <button class="back-button" type="button">← Γράμματα</button>
      <h1>Μάχη των Γραμματούλιων</h1>
      <div class="smudge-meter" role="img" aria-label="${state.smudges} από ${smudgeGoal} μουντζούρες">
        ${Array.from({ length: smudgeGoal }, (_, index) => `<span class="${index < state.smudges ? '' : 'removed'}" aria-hidden="true">●</span>`).join('')}
      </div>
    </header>
    <section class="battle-screen">
      <div class="arena phase-${state.phase}" style="background-image: url('${arenaImage}')">
        <div class="prompt-banner">${prompt}</div>
        <button class="listen-button" data-listen type="button" aria-label="Άκου πάλι">🔊 Άκου</button>
        <button class="listen-button music-button" data-music-toggle type="button" aria-label="Σίγαση μουσικής">🎵</button>
        <div class="enemy-zone">
          <img class="enemy-image ${state.phase === 'enemy' ? 'throwing' : state.phase === 'attack' ? 'hit' : ''}" src="${enemyImage}" alt="Ο Μουτζούρης" width="768" height="768" draggable="false" />
          ${sign}
        </div>
        ${player ? `<div class="player-zone">${player}</div>` : ''}
        ${state.phase === 'attack' ? `<img class="effect-sprite impact-effect" src="${impactImage}" alt="" width="512" height="512" draggable="false" /><img class="effect-sprite spark-effect" src="${sparkImage}" alt="" width="512" height="512" draggable="false" />` : ''}
        ${state.phase === 'enemy' ? `<img class="effect-sprite ink-effect" src="${inkImage}" alt="" width="512" height="512" draggable="false" />` : ''}
      </div>
      <div class="battle-controls">${controls}</div>
    </section>
    <p class="feedback" role="status" aria-live="polite">${prompt}</p>
  `;

  app.querySelector<HTMLButtonElement>('.back-button')!.addEventListener('click', showLetters);
  app.querySelector<HTMLButtonElement>('[data-listen]')!.addEventListener('click', () => say(prompt));
  app.querySelector<HTMLButtonElement>('[data-music-toggle]')!.addEventListener('click', toggleBattleMusic);
  updateMusicButton();
  if (state.phase === 'choose') {
    app.querySelector<HTMLButtonElement>('[data-selector-previous]')!.addEventListener('click', () => cycleSelector(-1));
    app.querySelector<HTMLButtonElement>('[data-selector-next]')!.addEventListener('click', () => cycleSelector(1));
    app.querySelector<HTMLButtonElement>('[data-submit-letter]')!.addEventListener('click', submitSelector);
    setupSelectorSwipe();
  }
  if (announce) say(prompt);
}

function cycleSelector(direction: number): void {
  if (!battle || battle.phase !== 'choose') return;
  const current = letterHeroes.findIndex((hero) => hero.id === selectorLetter);
  const next = (current + direction + letterHeroes.length) % letterHeroes.length;
  const nextHero = letterHeroes[next];
  if (!nextHero) return;
  selectorLetter = nextHero.id;
  renderBattle(false);
}

function submitSelector(): void {
  if (!battle || battle.phase !== 'choose') return;
  const round = currentRound(battle);
  if (!round) return;
  const id = selectorLetter;
  const next = chooseCreature(battle, id);

  if (next.phase === 'aim') {
    battle = attack(next);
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
        selectorLetter = 'alpha';
        renderBattle();
      }, 1100);
    }, 900);
    return;
  }

  battle = next;
  if (shouldShowHint(next.mistakes)) selectorLetter = round.target;
  renderBattle(false);
  const message = `Πάμε πάλι. ${round.sound}.`;
  setFeedback(message);
  if (selectorLetter === id) app.querySelector('.selector-letter')?.classList.add('wrong');
  app.querySelector('.enemy-image')?.classList.add('giggle');
  if (shouldShowHint(next.mistakes)) app.querySelector('.selector-letter')?.classList.add('hint');
  say(message);
}

function setupSelectorSwipe(): void {
  const token = app.querySelector<HTMLButtonElement>('[data-selector-letter]');
  if (!token) return;
  let startX = 0;
  let startY = 0;
  let tracking = false;
  let swiped = false;

  token.addEventListener('pointerdown', (event) => {
    if (!battle || battle.phase !== 'choose') return;
    tracking = true;
    swiped = false;
    startX = event.clientX;
    startY = event.clientY;
    token.setPointerCapture(event.pointerId);
  });
  token.addEventListener('pointermove', (event) => {
    if (!tracking) return;
    const x = event.clientX - startX;
    const y = event.clientY - startY;
    if (Math.abs(x) > 10 && Math.abs(x) > Math.abs(y)) {
      swiped = true;
      token.style.transform = `translateX(${x * 0.18}px)`;
      event.preventDefault();
    }
  });
  token.addEventListener('pointerup', (event) => {
    if (!tracking) return;
    tracking = false;
    token.style.transform = '';
    const x = event.clientX - startX;
    const y = event.clientY - startY;
    if (swiped && Math.abs(x) > 45 && Math.abs(x) > Math.abs(y)) {
      cycleSelector(x < 0 ? 1 : -1);
    }
  });
  token.addEventListener('pointercancel', () => {
    tracking = false;
    swiped = false;
    token.style.transform = '';
  });
  token.addEventListener('click', (event) => {
    if (swiped) {
      event.preventDefault();
      return;
    }
    submitSelector();
  });
}

function renderCompletion(): void {
  stop();
  stopBattleMusic();
  app.classList.remove('battle-active');
  app.innerHTML = `
    <header class="home-header"><h1>Μπράβο!</h1><p>Τα Γραμματούλια νίκησαν!</p></header>
    <section class="completion">
      <img class="completion-spark" src="${sparkImage}" alt="" width="512" height="512" draggable="false" />
      <div class="completion-heroes">${letterHeroes.map((hero) => heroMarkup(hero)).join('')}</div>
      <h2>Η φωνή καθάρισε τα σημάδια!</h2>
      <p>Τα Γραμματούλια έπαιξαν μαζί.</p>
      <div class="completion-actions">
        <button class="start-button again-button" type="button">Ρεβάνς</button>
        <button class="back-button letters-button" type="button">Γράμματα</button>
      </div>
    </section>
    <p class="feedback" role="status" aria-live="polite">Μπράβο! Τα Γραμματούλια νίκησαν!</p>
  `;
  app.querySelector<HTMLButtonElement>('.again-button')!.addEventListener('click', startBattle);
  app.querySelector<HTMLButtonElement>('.letters-button')!.addEventListener('click', showLetters);
  say('Μπράβο! Τα Γραμματούλια νίκησαν!');
}

window.addEventListener('pagehide', () => {
  stop();
  stopBattleMusic();
  battleMusic?.remove();
  battleMusic = undefined;
}, { once: true });
showLetters();
