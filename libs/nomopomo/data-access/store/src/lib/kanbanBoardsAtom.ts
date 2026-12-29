import { atomWithStorage } from 'jotai/utils';
import { parseSavedBoards } from './savedData/parseSavedData';
import { DefaultKanbanBoards } from './types';
import { generateKey } from './utils/generateKey';
import { storage } from './utils/storage';

const default_id = crypto.randomUUID();

export const kanbanBoardsAtom = atomWithStorage<DefaultKanbanBoards>(
  generateKey('boards'),
  {
    Backlog: {
      [default_id]: {
        id: default_id,
        name: 'Welcome to Nomopomo!',
        desc: 'Open this task to learn the ropes of Nomopomo!',
        createdAt: Date.now(),
        parentBoardKey: 'Backlog',
        completedCycles: 0,
        estimatedCycles: 0,
        index: 0,
        tags: [],
      },
    },
    Active: {},
    Done: {},
  },
  storage(parseSavedBoards),
  { getOnInit: true },
);
