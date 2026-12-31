import type { LetterId } from '../../fonouses/src/battle';

export interface LetterHero {
  id: LetterId;
  upper: string;
  lower: string;
  pair: string;
  name: string;
  sound: string;
  spoken: string;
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
  },
  {
    id: 'omega',
    upper: 'Ω',
    lower: 'ω',
    pair: 'Ωω',
    name: 'Ωμέγα',
    sound: 'οοο',
    spoken: 'Ωμέγα. οοο.',
  },
];

export function heroById(id: LetterId): LetterHero {
  const hero = letterHeroes.find((item) => item.id === id);
  if (!hero) throw new Error(`Unknown letter hero: ${id}`);
  return hero;
}
