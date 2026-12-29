import { Task, updateBoardTaskAtom } from '@boktor-apps/nomopomo/data-access/store';
import { useSetAtom } from 'jotai';
import { MouseEvent, useCallback } from 'react';

export const useToggleQueued = (task: Task) => {
  const updateTask = useSetAtom(updateBoardTaskAtom);

  return useCallback(
    (e?: MouseEvent<HTMLDivElement>) => {
      e?.preventDefault();
      updateTask({ boardKey: task.parentBoardKey, updateTask: { ...task, queued: !task.queued } });
    },
    [updateTask, task],
  );
};
