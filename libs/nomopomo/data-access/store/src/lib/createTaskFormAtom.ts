import { atom } from 'jotai';
import { atomWithReset, RESET } from 'jotai/utils';
import { ZodError } from 'zod';
import { activeModalAtom } from './activeModalAtom';
import { addBoardTaskAtom, boardOperations } from './kanbanAtom';
import { kanbanConfigAtom } from './kanbanConfigAtom';
import { createTaskSchema } from './schema';
import { FieldError, getFieldErrors } from './schema/getFieldErrors';
import { Task } from './types';

export type RequiredTaskKeys = Pick<Task, 'name' | 'desc' | 'parentBoardKey' | 'tags' | 'estimatedCycles'>;

type TaskFormValues = Partial<RequiredTaskKeys>;

type TaskFormRequiredFieldsErrors = Partial<Record<keyof RequiredTaskKeys, FieldError>>;

const _taskForm = atomWithReset<TaskFormValues>({});
const _taskFieldErrors = atomWithReset<TaskFormRequiredFieldsErrors>({});
const _taskFormComplete = atom<boolean>(false);

export const setTaskFormValues = atom<TaskFormValues, [TaskFormValues], void>(
  (get) => get(_taskForm),
  (get, set, update) => {
    if (update) {
      set(_taskForm, { ...get(_taskForm), ...update });
    }
  },
);

export const taskFieldErrors = atom<TaskFormRequiredFieldsErrors, [TaskFormRequiredFieldsErrors], void>(
  (get) => get(_taskFieldErrors),
  (_, set, update: TaskFormRequiredFieldsErrors) => {
    if (update) {
      set(_taskFieldErrors, update);
      Object.values(update).forEach((curr) => {
        !curr.valid && set(_taskFormComplete, false);
      });
    }
  },
);

export const validateFormAtom = atom<null, [undefined], void>(null, (get, set, _) => {
  const formValues = get(_taskForm);
  try {
    const { name, desc, parentBoardKey } = createTaskSchema.parse(formValues);
    set(addBoardTaskAtom, {
      boardKey: parentBoardKey,
      newTask: {
        id: crypto.randomUUID(),
        index: get(boardOperations).getBoardConfigByKey(parentBoardKey).taskCount + 1,
        name,
        desc,
        createdAt: Date.now(),
        tags: formValues.tags ?? [],
        completedCycles: 0,
        estimatedCycles: formValues.estimatedCycles ?? 0,
        parentBoardKey,
        checklist: [],
      },
    });

    const oldConfig = get(kanbanConfigAtom)[parentBoardKey];
    set(kanbanConfigAtom, {
      ...get(kanbanConfigAtom),
      [parentBoardKey]: { ...oldConfig, taskCount: oldConfig.taskCount + 1 },
    });

    set(_taskForm, RESET);
    set(_taskFieldErrors, RESET);
    set(activeModalAtom, { show: false });
  } catch (e) {
    if (e instanceof ZodError) {
      set(taskFieldErrors, getFieldErrors(e));
    }
  }
});
