import type { PuzzleKind } from './types';
import { sequenceSearch } from './sequence-search/view';

export const puzzleKinds: readonly PuzzleKind[] = [sequenceSearch];
