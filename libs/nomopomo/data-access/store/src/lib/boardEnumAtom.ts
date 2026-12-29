import { atomWithStorage } from 'jotai/utils';
import { generateKey } from './utils/generateKey';
import { storage } from './utils/storage';

export const boardEnumAtom = atomWithStorage<string[]>(
  generateKey('board-keys'),
  ['Backlog', 'Active', 'Done'],
  storage<string[]>(),
  { getOnInit: true },
);
