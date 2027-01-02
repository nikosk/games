import { describe, expect, it } from 'vitest';
import { attack, chooseCreature, finishAttack, finishEnemyTurn } from '../../fonouses/src/battle';
import {
  createLetterBattle,
  gramatouliaName,
  gramatouliaPrompt,
  heroById,
  letterBattleRounds,
  letterHeroes,
} from '../src/letters';

describe('Gramatoulia letter heroes', () => {
  it('pairs accurate live Greek letterforms with Nano Banana sprites', () => {
    expect(gramatouliaName).toBe('Γραμματούλια');
    expect(letterHeroes.map((hero) => hero.pair)).toEqual(['Αα', 'Ββ', 'Γγ', 'Δδ', 'Εε', 'Ωω']);
    for (const hero of letterHeroes) {
      expect(hero.pair).toBe(hero.upper + hero.lower);
      expect(hero.idleImage).toBe(`${hero.id}-idle.webp`);
      expect(hero.attackImage).toBe(`${hero.id}-attack.webp`);
    }
  });

  it('matches every battle sound to its letter hero and includes every letter once', () => {
    expect(letterBattleRounds).toHaveLength(letterHeroes.length);
    expect(new Set(letterBattleRounds.map((round) => round.target))).toEqual(new Set(letterHeroes.map((hero) => hero.id)));
    for (const round of letterBattleRounds) {
      expect(heroById(round.target).sound).toBe(round.sound);
      expect(round.prompt).toContain(round.sound);
      expect(gramatouliaPrompt(round.prompt)).toContain('γραμματούλι');
    }
  });

  it('plays a six-smudge battle through all six letters', () => {
    let state = createLetterBattle();
    expect(state.smudges).toBe(letterBattleRounds.length);
    for (const [index, round] of letterBattleRounds.entries()) {
      expect(state.round).toBe(index);
      state = chooseCreature(state, round.target, letterBattleRounds);
      expect(state.phase).toBe('aim');
      state = finishAttack(attack(state));
      expect(state.smudges).toBe(letterBattleRounds.length - index - 1);
      if (index < letterBattleRounds.length - 1) {
        expect(state.phase).toBe('enemy');
        state = finishEnemyTurn(state, letterBattleRounds);
        expect(state.phase).toBe('choose');
      }
    }
    expect(state.phase).toBe('complete');
  });
});
