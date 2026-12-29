import { atomWithStorage } from 'jotai/utils';
import { parseSavedBoardConfigs } from './savedData/parseSavedData';
import { BoardConfig } from './types';
import { storage } from './utils/storage';

export const kanbanConfigAtom = atomWithStorage<BoardConfig>(
  'nomo-board-configs',
  {
    Backlog: {
      theme: '#a6d6c9',
      taskCount: 0,
    },
    Done: {
      theme: '#e0c7bf',
      taskCount: 0,
    },
    Active: {
      taskCount: 0,
    },
  },
  storage(parseSavedBoardConfigs),
  {
    getOnInit: true,
  },
);
