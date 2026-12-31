import { describe, expect, it } from 'vitest';
import { battleRounds } from '../../fonouses/src/battle';
import { heroById, letterHeroes } from '../src/letters';

describe('letter-first prototype', () => {
  it('uses the Greek letterforms as the hero identities', () => {
    expect(letterHeroes.map((hero) => hero.pair)).toEqual(['Αα', 'Ωω']);
    for (const hero of letterHeroes) {
      expect(hero.pair).toBe(hero.upper + hero.lower);
      expect(hero).not.toHaveProperty('image');
    }
  });

  it('matches every battle sound to its letter hero', () => {
    for (const round of battleRounds) {
      expect(heroById(round.target).sound).toBe(round.sound);
      expect(round.prompt).toContain(round.sound);
    }
  });
});
