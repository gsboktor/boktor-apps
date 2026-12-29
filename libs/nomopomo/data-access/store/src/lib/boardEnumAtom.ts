import { atomWithStorage } from 'jotai/utils';
import { parseSavedBoardKeys } from './savedData/parseSavedData';
import { generateKey } from './utils/generateKey';
import { storage } from './utils/storage';

export const boardEnumAtom = atomWithStorage<string[]>(
  generateKey('board-keys'),
  ['Backlog', 'Active', 'Done'],
  storage(parseSavedBoardKeys),
  { getOnInit: true },
);
