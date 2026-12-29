import { boardEnumAtom } from '../boardEnumAtom';
import { store } from '../defaultStore';
import { AccessibleTaskMap, DefaultKanbanBoards } from '../types';

const default_id = crypto.randomUUID();

const DEFAULT: Record<keyof DefaultKanbanBoards, AccessibleTaskMap> = {
  Backlog: {
    [default_id]: {
      id: default_id,
      name: 'Welcome to Nomopomo!',
      desc: 'Open this task to learn the ropes of Nomopomo!',
      createdAt: Date.now(),
      parentBoardKey: 'Backlog',
      completedCycles: 0,
      index: 0,
      tags: [],
    },
  },
  Active: {},
  Done: {},
};

export const getKanbanDefaults = () => {
  return store.get(boardEnumAtom).reduce<DefaultKanbanBoards>((acc, curr) => {
    return { ...acc, [curr]: DEFAULT[curr] ?? {} };
  }, {});
};
