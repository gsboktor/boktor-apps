import * as z from 'zod';
import { boardConfigSchema } from '../schema/boardConfigSchema';
import { timerModeSchema, timerSchema } from '../schema/timerSchema';
import { BoardConfig, DefaultKanbanBoards, PomoTimer, Task } from '../types';
import { ParseSaved } from '../utils/storage';
import { parseSavedTask } from './parseSavedTask';
import { isRecord, repairFields } from './repairFields';

const parseEntries = <T>(saved: unknown, parseEntry: (value: unknown, key: string) => T | undefined): Record<string, T> => {
  if (!isRecord(saved)) return {};
  return Object.fromEntries(
    Object.entries(saved).flatMap(([key, value]) => {
      const entry = parseEntry(value, key);
      return entry === undefined ? [] : [[key, entry] as const];
    }),
  );
};

const acceptOrReset =
  <T>(schema: z.ZodType<T>): ParseSaved<T> =>
  (saved, initialValue) => {
    const result = schema.safeParse(saved);
    return result.success ? result.data : initialValue;
  };

export const parseSavedBoards: ParseSaved<DefaultKanbanBoards> = (saved, initialValue) =>
  isRecord(saved)
    ? parseEntries(saved, (tasks, boardKey) => parseEntries(tasks, (task, id) => parseSavedTask(task, id, boardKey)))
    : initialValue;

export const parseSavedBoardConfigs: ParseSaved<BoardConfig> = (saved, initialValue) =>
  isRecord(saved)
    ? parseEntries(saved, (config) =>
        repairFields(boardConfigSchema.passthrough(), isRecord(config) ? config : {}, () => ({ taskCount: 0 })),
      )
    : initialValue;

export const parseSavedBoardKeys: ParseSaved<string[]> = (saved, initialValue) =>
  Array.isArray(saved) ? saved.filter((key: unknown) => typeof key === 'string') : initialValue;

/** The tracked task is a copy of a task on a board. Without its id and board it matches no task, so it is not used. */
export const parseSavedTrackedTask: ParseSaved<Task | undefined> = (saved, initialValue) =>
  isRecord(saved) && typeof saved.id === 'string' && typeof saved.parentBoardKey === 'string'
    ? parseSavedTask(saved, saved.id, saved.parentBoardKey)
    : initialValue;

export const parseSavedTimer: ParseSaved<PomoTimer> = (saved, initialValue) =>
  isRecord(saved) ? repairFields(timerSchema, saved, () => initialValue) : initialValue;

export const parseSavedTimerMode = acceptOrReset(timerModeSchema);

export const parseSavedTimerActive = acceptOrReset(z.boolean());
