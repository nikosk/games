import './style.css';
import alphaImage from '../assets/alpha.svg';
import omegaImage from '../assets/omega.svg';
import moudzourisImage from '../assets/moudzouris.svg';
import { battleRounds, isBattleComplete, shouldShowHint, type LetterId } from './battle';

interface LetterSample {
  id: LetterId;
  pair: string;
  name: string;
  image: string;
  alt: string;
  spoken: string;
}

interface BattleState {
  round: number;
  mistakes: number;
  locked: boolean;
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
    <button class="battle-start" type="button"><img src="${moudzourisImage}" alt="" width="360" height="260" draggable="false" /> Παίξε με τον Μουτζούρη</button>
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
  battle = { round: 0, mistakes: 0, locked: false };
  renderBattle();
}

function renderBattle(): void {
  stop();
  if (!battle) return;
  if (isBattleComplete(battle.round)) {
    renderCompletion();
    return;
  }

  const round = battleRounds[battle.round];
  if (!round) {
    renderCompletion();
    return;
  }
  app.innerHTML = `
    <header class="battle-header">
      <h1>Ο Μουτζούρης</h1>
      <div class="round-progress" aria-label="Πινακίδα ${battle.round + 1} από ${battleRounds.length}">
        ${battleRounds.map((_, index) => `<span class="${index < battle!.round ? 'cleaned' : ''}" aria-hidden="true">★</span>`).join('')}
      </div>
      <button class="back-button" type="button">Γράμματα</button>
    </header>
    <div class="battle-layout">
      <section class="battle-scene" aria-label="Η μουντζουρωμένη πινακίδα">
        <img class="moudzouris" src="${moudzourisImage}" alt="Ο Μουτζούρης κοιτάζει τη μουντζουρωμένη πινακίδα" width="360" height="260" draggable="false" />
        <div class="sign">
          <span class="sign-letter" aria-hidden="true">?</span>
          <span class="smudge" aria-hidden="true"></span>
        </div>
        <button class="prompt-button" type="button"><span aria-hidden="true">🔊</span> Άκου πάλι</button>
      </section>
      <section class="answers" aria-label="Διάλεξε τη Φωνούλα">
        ${samples.map((sample) => `
          <button class="answer-card" type="button" data-letter="${sample.id}" aria-label="${sample.pair}, ${sample.name}">
            <img src="${sample.image}" alt="" width="640" height="720" draggable="false" />
            <span class="answer-pair" aria-hidden="true">${sample.pair}</span>
          </button>
        `).join('')}
      </section>
    </div>
    <p class="feedback battle-feedback" role="status" aria-live="polite">${round.prompt}</p>
  `;

  app.querySelector<HTMLButtonElement>('.back-button')!.addEventListener('click', showLetters);
  app.querySelector<HTMLButtonElement>('.prompt-button')!.addEventListener('click', () => say(round.prompt));
  app.querySelectorAll<HTMLButtonElement>('.answer-card').forEach((button) => {
    button.addEventListener('click', () => handleAnswer(button.dataset.letter as LetterId, button));
  });
  say(round.prompt);
}

function handleAnswer(id: LetterId, button: HTMLButtonElement): void {
  if (!battle || battle.locked || isBattleComplete(battle.round)) return;
  const round = battleRounds[battle.round];
  if (!round) return;
  const feedback = app.querySelector<HTMLElement>('.feedback');

  if (id === round.target) {
    battle.locked = true;
    button.classList.add('correct');
    app.querySelectorAll('.answer-card').forEach((card) => card.classList.add('answered'));
    app.querySelector('.smudge')?.classList.add('cleared');
    app.querySelector('.moudzouris')?.classList.add('happy');
    const signLetter = app.querySelector<HTMLElement>('.sign-letter');
    if (signLetter) signLetter.textContent = sampleById(id).pair;
    app.querySelectorAll('.round-progress span')[battle.round]?.classList.add('cleaned');
    if (feedback) feedback.textContent = 'Μπράβο! Καθαρή φωνή!';
    say('Μπράβο!');
    later(() => {
      if (!battle) return;
      battle.round += 1;
      battle.mistakes = 0;
      battle.locked = false;
      renderBattle();
    }, 1400);
    return;
  }

  battle.mistakes += 1;
  button.classList.remove('wrong');
  void button.offsetWidth;
  button.classList.add('wrong');
  const moudzouris = app.querySelector<HTMLElement>('.moudzouris');
  if (moudzouris) {
    moudzouris.classList.remove('giggle');
    void moudzouris.offsetWidth;
    moudzouris.classList.add('giggle');
  }
  if (shouldShowHint(battle.mistakes)) {
    app.querySelector(`[data-letter="${round.target}"]`)?.classList.add('hint');
  }
  const message = `Πάμε πάλι. ${round.sound}.`;
  if (feedback) feedback.textContent = message;
  say(message);
}

function renderCompletion(): void {
  app.innerHTML = `
    <header class="battle-header">
      <h1>Καθαρές φωνές!</h1>
    </header>
    <section class="completion">
      <img class="moudzouris" src="${moudzourisImage}" alt="Ο Μουτζούρης χαμογελάει" width="360" height="260" draggable="false" />
      <h2>Μπράβο!</h2>
      <p>Καθάρισες και τις τρεις πινακίδες.</p>
      <div class="completion-actions">
        <button class="prompt-button again-button" type="button">Πάμε πάλι</button>
        <button class="back-button letters-button" type="button">Γράμματα</button>
      </div>
    </section>
    <p class="feedback" role="status" aria-live="polite">Καθάρισες όλες τις φωνές!</p>
  `;
  app.querySelector<HTMLButtonElement>('.again-button')!.addEventListener('click', startBattle);
  app.querySelector<HTMLButtonElement>('.letters-button')!.addEventListener('click', showLetters);
  say('Μπράβο! Καθάρισες όλες τις φωνές.');
}

window.addEventListener('pagehide', stop, { once: true });
showLetters();
