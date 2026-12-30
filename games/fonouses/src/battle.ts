export type LetterId = 'alpha' | 'omega';

export interface BattleRound {
  target: LetterId;
  sound: string;
  prompt: string;
}

export const battleRounds: BattleRound[] = [
  { target: 'alpha', sound: 'ααα', prompt: 'Ποια Φωνούλα κάνει ααα;' },
  { target: 'omega', sound: 'οοο', prompt: 'Ποια Φωνούλα κάνει οοο;' },
  { target: 'alpha', sound: 'ααα', prompt: 'Ποια Φωνούλα κάνει ααα;' },
];

export function shouldShowHint(mistakes: number): boolean {
  return mistakes >= 2;
}

export function isBattleComplete(round: number): boolean {
  return round >= battleRounds.length;
}
