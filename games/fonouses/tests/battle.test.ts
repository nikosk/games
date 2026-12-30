import { describe, expect, it } from 'vitest';
import { battleRounds, isBattleComplete, shouldShowHint } from '../src/battle';

describe('Μουτζούρης prototype', () => {
  it('uses both continuous letter sounds across three rounds', () => {
    expect(battleRounds).toHaveLength(3);
    expect(new Set(battleRounds.map((round) => round.target))).toEqual(new Set(['alpha', 'omega']));
    expect(battleRounds.map((round) => round.sound)).toEqual(['ααα', 'οοο', 'ααα']);
    expect(battleRounds.every((round) => round.prompt.includes(round.sound))).toBe(true);
  });

  it('shows a hint only after two mistakes', () => {
    expect([0, 1, 2, 3].map(shouldShowHint)).toEqual([false, false, true, true]);
  });

  it('completes only after the final round', () => {
    expect(isBattleComplete(2)).toBe(false);
    expect(isBattleComplete(3)).toBe(true);
  });
});
