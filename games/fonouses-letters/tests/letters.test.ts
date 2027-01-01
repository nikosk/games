import { describe, expect, it } from 'vitest';
import { battleRounds } from '../../fonouses/src/battle';
import { gramatouliaName, gramatouliaPrompt, heroById, letterHeroes } from '../src/letters';

describe('Gramatoulia letter heroes', () => {
  it('pairs accurate live Greek letterforms with Nano Banana sprites', () => {
    expect(gramatouliaName).toBe('Γραμματούλια');
    expect(letterHeroes.map((hero) => hero.pair)).toEqual(['Αα', 'Ωω']);
    for (const hero of letterHeroes) {
      expect(hero.pair).toBe(hero.upper + hero.lower);
      expect(hero.idleImage).toBe(`${hero.id}-idle.webp`);
      expect(hero.attackImage).toBe(`${hero.id}-attack.webp`);
    }
  });

  it('matches every battle sound to its letter hero', () => {
    for (const round of battleRounds) {
      expect(heroById(round.target).sound).toBe(round.sound);
      expect(round.prompt).toContain(round.sound);
      expect(gramatouliaPrompt(round.prompt)).toContain('γραμματούλι');
    }
  });
});
