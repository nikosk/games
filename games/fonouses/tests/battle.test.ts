import { describe, expect, it } from 'vitest';
import {
  attack,
  battleRounds,
  chooseCreature,
  createBattle,
  finishAttack,
  finishEnemyTurn,
  isBattleComplete,
  shouldShowHint,
  specialReady,
  toggleSpecial,
  type BattleState,
  type LetterId,
} from '../src/battle';

function playAttack(state: BattleState, id: LetterId): BattleState {
  return attack(chooseCreature(state, id));
}

function finishRound(state: BattleState): BattleState {
  return finishEnemyTurn(finishAttack(state));
}

describe('hybrid Μουτζούρης battle', () => {
  it('uses both continuous letter sounds', () => {
    expect(new Set(battleRounds.map((round) => round.target))).toEqual(new Set(['alpha', 'omega']));
    expect(battleRounds.map((round) => round.sound)).toEqual(['ααα', 'οοο', 'ααα']);
    expect(battleRounds.every((round) => round.prompt.includes(round.sound))).toBe(true);
  });

  it('keeps the player choosing after mistakes and hints after two', () => {
    const initial = createBattle();
    const once = chooseCreature(initial, 'omega');
    const twice = chooseCreature(once, 'omega');
    expect(twice.phase).toBe('choose');
    expect(twice.smudges).toBe(3);
    expect([once.mistakes, twice.mistakes].map(shouldShowHint)).toEqual([false, true]);
  });

  it('requires a correct choice and an attack before the enemy turn', () => {
    const aimed = chooseCreature(createBattle(), 'alpha');
    expect(aimed.phase).toBe('aim');
    expect(aimed.smudges).toBe(3);
    const attacked = attack(aimed);
    expect(attacked.phase).toBe('attack');
    expect(attacked.smudges).toBe(2);
    expect(finishAttack(attacked).phase).toBe('enemy');
    expect(finishRound(attacked).phase).toBe('choose');
    expect(finishRound(attacked).round).toBe(1);
  });

  it('charges and spends the special after two consecutive hits', () => {
    let state = finishRound(playAttack(createBattle(), 'alpha'));
    state = finishRound(playAttack(state, 'omega'));
    expect(state.combo).toBe(2);
    expect(specialReady(state)).toBe(true);
    state = toggleSpecial(state);
    expect(state.specialArmed).toBe(true);
    state = playAttack(state, 'alpha');
    expect(state.lastAttackSpecial).toBe(true);
    expect(state.specialUsed).toBe(true);
    expect(state.combo).toBe(0);
    expect(state.smudges).toBe(0);
    expect(state.phase).toBe('attack');
    expect(isBattleComplete(state)).toBe(false);
    state = finishAttack(state);
    expect(isBattleComplete(state)).toBe(true);
  });

  it('can also finish with a normal third attack', () => {
    let state = finishRound(playAttack(createBattle(), 'alpha'));
    state = finishRound(playAttack(state, 'omega'));
    state = playAttack(state, 'alpha');
    expect(state.lastAttackSpecial).toBe(false);
    expect(state.smudges).toBe(0);
    expect(state.phase).toBe('attack');
    expect(isBattleComplete(state)).toBe(false);
    state = finishAttack(state);
    expect(isBattleComplete(state)).toBe(true);
  });
});
