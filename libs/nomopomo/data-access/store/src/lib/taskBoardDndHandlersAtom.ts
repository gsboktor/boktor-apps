import { Active, DragEndEvent, DragOverEvent, DragStartEvent, Over } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { atom } from 'jotai';
import { RESET } from 'jotai/utils';
import { RefObject } from 'react';
import { activeDragBoardId } from './activeDragBoard';
import { activeDragTaskAtom } from './activeDragTask';
import { boardEnumAtom } from './boardEnumAtom';
import { boardOperations, moveBoardTaskAtom, setBoardTasksByKey } from './kanbanAtom';
import { kanbanBoardsAtom } from './kanbanBoardsAtom';
import { toTaskMap } from './utils/toTaskMap';

type HandleDragEndEvent<T> = DragEndEvent & {
  overlayRef: RefObject<T>;
};

type TaskDrop = { taskId: string; fromBoard: string; toBoard: string };

/** A task has the key of its board in its drag data. A board has no key there. */
const readBoardKey = (item: Active | Over): string | undefined => {
  const key: unknown = item.data.current?.prevBoardKey;
  return typeof key === 'string' ? key : undefined;
};

export const handleDragStartAtom = atom<null, [DragStartEvent], void>(null, (get, set, e) => {
  const activeItemId = String(e.active.id);
  if (get(boardEnumAtom).includes(activeItemId)) {
    set(activeDragBoardId, activeItemId);
    return;
  }

  const { getBoardTasksAsArray } = get(boardOperations);

  set(
    activeDragTaskAtom,
    getBoardTasksAsArray(String(readBoardKey(e.active))).find((t) => t.id === activeItemId),
  );
});

export const handleBoardsDragOver = atom<null, [DragOverEvent], void>(null, (get, set, e) => {
  if (!e.over) return;

  const boards = get(boardEnumAtom);
  const activeItemId = String(e.active.id);
  const overItemId = String(e.over.id);
  const targetBoard = boards.includes(overItemId) ? overItemId : readBoardKey(e.over);

  if (boards.includes(activeItemId)) {
    set(boardEnumAtom, arrayMove(boards, boards.indexOf(activeItemId), boards.indexOf(String(targetBoard))));
  }

  const activeTask = get(activeDragTaskAtom);
  if (activeTask?.id && targetBoard) {
    set(activeDragTaskAtom, { ...activeTask, parentBoardKey: targetBoard });
  }
});

const dropOnBoardAtom = atom<null, [TaskDrop], void>(null, (get, set, { taskId, fromBoard, toBoard }) => {
  if (fromBoard !== toBoard) {
    set(moveBoardTaskAtom, { oldBoardKey: fromBoard, newBoardKey: toBoard, taskId });
    return;
  }

  const tasks = get(boardOperations).getBoardTasksAsArray(toBoard);
  const oldIdx = tasks.findIndex((t) => t.id === taskId);
  set(setBoardTasksByKey, { boardKey: toBoard, tasks: arrayMove(tasks, oldIdx, tasks.length - 1) });
});

const dropOnTaskAtom = atom<null, [TaskDrop & { overTaskId: string; isBelowTask: boolean }], void>(
  null,
  (get, set, { taskId, fromBoard, toBoard, overTaskId, isBelowTask }) => {
    const { getBoardTasksAsArray } = get(boardOperations);
    const newTasks = getBoardTasksAsArray(toBoard);
    const oldTasks = getBoardTasksAsArray(fromBoard);

    const newIdx = newTasks.findIndex((t) => t.id === overTaskId);
    const oldIdx = oldTasks.findIndex((t) => t.id === taskId);
    const idxNextToTask = isBelowTask ? newIdx + 1 : newIdx;
    const insertIdx = newIdx >= 0 ? idxNextToTask : newTasks.length;

    if (fromBoard === toBoard) {
      const tasks = arrayMove(newTasks, oldIdx, oldIdx < insertIdx ? insertIdx - 1 : insertIdx);
      set(setBoardTasksByKey, { boardKey: toBoard, tasks });
      return;
    }

    set(kanbanBoardsAtom, {
      ...get(kanbanBoardsAtom),
      [fromBoard]: toTaskMap(oldTasks.filter((t) => t.id !== taskId)),
      [toBoard]: toTaskMap([
        ...newTasks.slice(0, insertIdx),
        { ...oldTasks[oldIdx], parentBoardKey: toBoard },
        ...newTasks.slice(insertIdx),
      ]),
    });
  },
);

export const handleDragEndAtom = atom<null, [HandleDragEndEvent<HTMLDivElement>], void>(null, (get, set, e) => {
  set(activeDragTaskAtom, RESET);
  set(activeDragBoardId, RESET);

  const taskId = String(e.active.id);
  const overItemId = String(e.over?.id);
  if (!e.over || overItemId === taskId) return;

  const fromBoard = String(readBoardKey(e.active));

  if (get(boardEnumAtom).includes(overItemId)) {
    set(dropOnBoardAtom, { taskId, fromBoard, toBoard: overItemId });
    return;
  }

  const overlayTop = e.overlayRef.current?.getBoundingClientRect().top ?? 0;
  set(dropOnTaskAtom, {
    taskId,
    fromBoard,
    toBoard: String(readBoardKey(e.over)),
    overTaskId: overItemId,
    isBelowTask: overlayTop > e.over.rect.top,
  });
});
