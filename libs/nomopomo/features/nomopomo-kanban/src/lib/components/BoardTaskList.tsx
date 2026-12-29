import { activeDragTaskAtom, boardEnumAtom, Task } from '@boktor-apps/nomopomo/data-access/store';
import { TaskCard } from '@boktor-apps/nomopomo/features/nomopomo-task-card';
import type { Active, Over } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useAtomValue } from 'jotai';
import { AnimatePresence } from 'motion/react';
import { RefObject } from 'react';
import { useTaskPlaceholderPosition } from '../hooks';
import { DropPlaceholder } from './DropPlaceholder';
import { VacantBoard } from './VacantBoard';

type BoardTaskListProps = {
  boardId: string;
  theme: string;
  tasks: Task[];
  over: Over | null;
  active: Active | null;
  overlayRef: RefObject<HTMLDivElement>;
};

export const BoardTaskList = ({ boardId, theme, tasks, over, active, overlayRef }: BoardTaskListProps) => {
  const activeTask = useAtomValue(activeDragTaskAtom);
  const boards = useAtomValue(boardEnumAtom);
  const { placeholderPosition } = useTaskPlaceholderPosition({ overlayRef, over });

  return (
    <SortableContext strategy={verticalListSortingStrategy} items={tasks.map((task) => task.id)}>
      <AnimatePresence>
        {tasks.length === 0 && (
          <VacantBoard
            expand={over?.id === boardId && !boards.includes(String(active?.id))}
            theme={theme}
            overlayRef={overlayRef}
            boardId={boardId}
          />
        )}
        {tasks.map((task) => {
          return (
            <div key={task.id} style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%', position: 'relative' }}>
              <AnimatePresence>
                {activeTask && placeholderPosition?.taskId === task.id && placeholderPosition.position === 'above' && (
                  <DropPlaceholder theme={theme + `88`} overlayRef={overlayRef} />
                )}
              </AnimatePresence>
              <TaskCard id={task.id} task={task} key={task.id} />
            </div>
          );
        })}
      </AnimatePresence>
    </SortableContext>
  );
};
