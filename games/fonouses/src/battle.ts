export type LetterId = 'alpha' | 'beta' | 'gamma' | 'delta' | 'epsilon' | 'omega';
export type BattlePhase = 'choose' | 'aim' | 'attack' | 'enemy' | 'complete';

export interface BattleRound {
  target: LetterId;
  sound: string;
  prompt: string;
}

export interface BattleState {
  round: number;
  smudges: number;
  combo: number;
  mistakes: number;
  phase: BattlePhase;
  selected: LetterId | null;
  specialArmed: boolean;
  specialUsed: boolean;
  lastAttackSpecial: boolean;
}

export const smudgeGoal = 3;
export const comboGoal = 2;

export const battleRounds: BattleRound[] = [
  { target: 'alpha', sound: 'ααα', prompt: 'Ποια Φωνούλα κάνει ααα;' },
  { target: 'omega', sound: 'οοο', prompt: 'Ποια Φωνούλα κάνει οοο;' },
  { target: 'alpha', sound: 'ααα', prompt: 'Ποια Φωνούλα κάνει ααα;' },
];

export function createBattle(): BattleState {
  return {
    round: 0,
    smudges: smudgeGoal,
    combo: 0,
    mistakes: 0,
    phase: 'choose',
    selected: null,
    specialArmed: false,
    specialUsed: false,
    lastAttackSpecial: false,
  };
}

export function currentRound(state: BattleState, rounds: BattleRound[] = battleRounds): BattleRound | undefined {
  return rounds[state.round];
}

export function shouldShowHint(mistakes: number): boolean {
  return mistakes >= 2;
}

export function specialReady(state: BattleState): boolean {
  return state.phase === 'choose' && state.combo >= comboGoal && !state.specialUsed;
}

export function isBattleComplete(state: BattleState): boolean {
  return state.phase === 'complete';
}

export function chooseCreature(state: BattleState, id: LetterId, rounds: BattleRound[] = battleRounds): BattleState {
  const round = currentRound(state, rounds);
  if (state.phase !== 'choose' || !round) return state;
  if (id !== round.target) return { ...state, mistakes: state.mistakes + 1 };
  return { ...state, phase: 'aim', selected: id };
}

export function toggleSpecial(state: BattleState): BattleState {
  if (!specialReady(state)) return state;
  return { ...state, specialArmed: !state.specialArmed };
}

export function attack(state: BattleState): BattleState {
  if (state.phase !== 'aim') return state;
  const special = state.specialArmed;
  const smudges = Math.max(0, state.smudges - (special ? 2 : 1));
  return {
    ...state,
    smudges,
    combo: special ? 0 : state.combo + 1,
    specialArmed: false,
    specialUsed: state.specialUsed || special,
    lastAttackSpecial: special,
    phase: 'attack',
  };
}

export function finishAttack(state: BattleState): BattleState {
  if (state.phase !== 'attack') return state;
  return { ...state, phase: state.smudges === 0 ? 'complete' : 'enemy' };
}

export function finishEnemyTurn(state: BattleState, rounds: BattleRound[] = battleRounds): BattleState {
  if (state.phase !== 'enemy') return state;
  return {
    ...state,
    round: (state.round + 1) % rounds.length,
    phase: 'choose',
    selected: null,
    mistakes: 0,
    specialArmed: false,
    lastAttackSpecial: false,
  };
}
