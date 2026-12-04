import type { PuzzleKind } from './types';
import { findAll } from './find-all/view';
import { nextInLine } from './next-in-line/view';
import { sequenceSearch } from './sequence-search/view';

export const puzzleKinds: readonly PuzzleKind[] = [sequenceSearch, findAll, nextInLine];
