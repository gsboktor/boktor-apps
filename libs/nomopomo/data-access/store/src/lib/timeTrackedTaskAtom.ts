import { atomWithStorage } from 'jotai/utils';
import { parseSavedTrackedTask } from './savedData/parseSavedData';
import { Task } from './types';
import { generateKey, storage } from './utils';

export const timeTrackedTaskAtom = atomWithStorage<Task | undefined>(
  generateKey('tracking-task'),
  undefined,
  storage(parseSavedTrackedTask),
  {
    getOnInit: true,
  },
);
