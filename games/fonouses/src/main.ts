import './style.css';
import alphaImage from '../assets/alpha.svg';
import omegaImage from '../assets/omega.svg';

interface LetterSample {
  id: string;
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
    spoken: 'Άλφα. α, α, α.',
  },
  {
    id: 'omega',
    pair: 'Ωω',
    name: 'Η Ωμέγα',
    image: omegaImage,
    alt: 'Μεγάλο Ωω με μια μικρή χελώνα από κάτω',
    spoken: 'Ωμέγα. ο, ο, ο.',
  },
];

const app = document.querySelector<HTMLElement>('#app')!;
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
  <p class="feedback" role="status" aria-live="polite">Τα γράμματα πρώτα.</p>
`;

const feedback = app.querySelector<HTMLElement>('.feedback')!;
let speakingButton: HTMLButtonElement | undefined;
let animationTimer: number | undefined;

function finishSpeaking(): void {
  speakingButton?.classList.remove('is-speaking');
  speakingButton = undefined;
  if (animationTimer !== undefined) window.clearTimeout(animationTimer);
  animationTimer = undefined;
}

function speak(sample: LetterSample, button: HTMLButtonElement): void {
  finishSpeaking();
  window.speechSynthesis?.cancel();
  speakingButton = button;
  button.classList.add('is-speaking');
  feedback.textContent = `${sample.name}: ${sample.spoken}`;
  animationTimer = window.setTimeout(finishSpeaking, 1800);

  const synthesis = window.speechSynthesis;
  if (!synthesis || typeof SpeechSynthesisUtterance === 'undefined') {
    feedback.textContent = 'Η φωνή δεν είναι διαθέσιμη σε αυτόν τον browser.';
    return;
  }

  const utterance = new SpeechSynthesisUtterance(sample.spoken);
  utterance.lang = 'el-GR';
  utterance.rate = 0.72;
  utterance.pitch = 1.05;
  const greekVoice = synthesis.getVoices().find((voice) => voice.lang.toLowerCase().startsWith('el'));
  if (greekVoice) utterance.voice = greekVoice;
  utterance.onend = finishSpeaking;
  utterance.onerror = finishSpeaking;
  synthesis.speak(utterance);
}

app.querySelectorAll<HTMLButtonElement>('.letter-card').forEach((button) => {
  button.addEventListener('click', () => {
    const sample = samples.find((item) => item.id === button.dataset.letter);
    if (sample) speak(sample, button);
  });
});

window.addEventListener('pagehide', () => {
  finishSpeaking();
  window.speechSynthesis?.cancel();
}, { once: true });
