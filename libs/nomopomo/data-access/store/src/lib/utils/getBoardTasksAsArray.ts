import { Getter } from 'jotai/vanilla';
import { kanbanBoardsAtom } from '../kanbanBoardsAtom';

export const getBoardTasksAsArray = (key: string, get: Getter) => Object.values(get(kanbanBoardsAtom)[key] ?? {}) ?? [];
