import type { LetterId } from '../../fonouses/src/battle';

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

export function heroById(id: LetterId): LetterHero {
  const hero = letterHeroes.find((item) => item.id === id);
  if (!hero) throw new Error(`Unknown letter hero: ${id}`);
  return hero;
}
