import {
  createBattle,
  type BattleRound,
  type BattleState,
  type LetterId,
} from '../../fonouses/src/battle';

export const gramatouliaName = 'Γραμματούλια';

export function gramatouliaPrompt(prompt: string): string {
  return prompt.replace('Ποια Φωνούλα', 'Ποιο γραμματούλι');
}

export interface LetterHero {
  id: LetterId;
  upper: string;
  lower: string;
  pair: string;
  name: string;
  sound: string;
  spoken: string;
  idleImage: string;
  attackImage: string;
}

export const letterHeroes: LetterHero[] = [
  {
    id: 'alpha',
    upper: 'Α',
    lower: 'α',
    pair: 'Αα',
    name: 'Άλφα',
    sound: 'ααα',
    spoken: 'Άλφα. ααα.',
    idleImage: 'alpha-idle.webp',
    attackImage: 'alpha-attack.webp',
  },
  {
    id: 'beta',
    upper: 'Β',
    lower: 'β',
    pair: 'Ββ',
    name: 'Βήτα',
    sound: 'βββ',
    spoken: 'Βήτα. βββ.',
    idleImage: 'beta-idle.webp',
    attackImage: 'beta-attack.webp',
  },
  {
    id: 'gamma',
    upper: 'Γ',
    lower: 'γ',
    pair: 'Γγ',
    name: 'Γάμμα',
    sound: 'γγγ',
    spoken: 'Γάμμα. γγγ.',
    idleImage: 'gamma-idle.webp',
    attackImage: 'gamma-attack.webp',
  },
  {
    id: 'delta',
    upper: 'Δ',
    lower: 'δ',
    pair: 'Δδ',
    name: 'Δέλτα',
    sound: 'δδδ',
    spoken: 'Δέλτα. δδδ.',
    idleImage: 'delta-idle.webp',
    attackImage: 'delta-attack.webp',
  },
  {
    id: 'epsilon',
    upper: 'Ε',
    lower: 'ε',
    pair: 'Εε',
    name: 'Έψιλον',
    sound: 'εεε',
    spoken: 'Έψιλον. εεε.',
    idleImage: 'epsilon-idle.webp',
    attackImage: 'epsilon-attack.webp',
  },
  {
    id: 'omega',
    upper: 'Ω',
    lower: 'ω',
    pair: 'Ωω',
    name: 'Ωμέγα',
    sound: 'οοο',
    spoken: 'Ωμέγα. οοο.',
    idleImage: 'omega-idle.webp',
    attackImage: 'omega-attack.webp',
  },
];

export const letterBattleRounds: BattleRound[] = letterHeroes.map((hero) => ({
  target: hero.id,
  sound: hero.sound,
  prompt: `Ποια Φωνούλα κάνει ${hero.sound};`,
}));

export function createLetterBattle(): BattleState {
  return { ...createBattle(), smudges: letterBattleRounds.length };
}

export function heroById(id: LetterId): LetterHero {
  const hero = letterHeroes.find((item) => item.id === id);
  if (!hero) throw new Error(`Unknown letter hero: ${id}`);
  return hero;
}
