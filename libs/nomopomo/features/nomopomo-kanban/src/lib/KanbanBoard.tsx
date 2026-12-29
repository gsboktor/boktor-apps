import { activeDragBoardId, boardOperations } from '@boktor-apps/nomopomo/data-access/store';
import { AddIconComponent } from '@boktor-apps/shared/ui/assets/svgs';
import { useSortable } from '@dnd-kit/sortable';
import { useAtomValue } from 'jotai';
import { AnimatePresence, motion } from 'motion/react';
import { memo, RefObject, useEffect, useMemo, useRef } from 'react';
import styled from 'styled-components';
import { BoardHeaderBar, BoardTaskList } from './components';
import { useHeaderAnimation } from './hooks';
import { AddTaskToBoardContainer } from './KanbanBoard.styles';

export type KanbanBoardProps = {
  boardId: string;
  theme?: string;
  overlayRef: RefObject<HTMLDivElement>;
};

const KanbanContainer = styled(motion.div)`
  position: relative;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;

  border-radius: 8px;
  gap: 8px;
  padding-left: 12px;
  padding-right: 12px;
  overflow-y: scroll;
  scrollbar-width: none;
  padding-bottom: 275px;
`;

export const KanbanBoard = memo(({ overlayRef, boardId, theme = '#d3d3d3' }: KanbanBoardProps) => {
  const containerRef = useRef<HTMLDivElement | undefined>();

  const { over, active, setNodeRef, attributes, listeners } = useSortable({
    id: boardId,
  });

  const activeBoard = useAtomValue(activeDragBoardId);
  const { getBoardTasksAsArray } = useAtomValue(boardOperations);

  const boardTasks = useMemo(() => getBoardTasksAsArray(boardId) ?? [], [getBoardTasksAsArray, boardId]);
  const { headerAnimationRef, showActions } = useHeaderAnimation({ containerRef });

  const isActive = activeBoard === boardId;

  const appliedFilterStyle = useMemo(() => {
    return {
      filter: isActive ? 'blur(4px) brightness(.95)' : 'none',
    };
  }, [isActive]);

  useEffect(() => {
    isActive && containerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [isActive]);

  return (
    <>
      <AnimatePresence>
        {!(boardTasks.length === 0) && !isActive && (
          <AddTaskToBoardContainer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            whileHover={{
              scale: 1.05,
              backgroundColor: theme,
              backdropFilter: 'none',
              transition: { duration: 0.1 },
            }}
          >
            <AddIconComponent id="test-id" width={24} height={24} style={{}}></AddIconComponent>
            <p style={{ margin: 0, display: 'flex', flex: 1, textAlign: 'center' }}>Add Task</p>
          </AddTaskToBoardContainer>
        )}
      </AnimatePresence>
      <KanbanContainer
        layout
        style={{ willChange: 'height', ...appliedFilterStyle }}
        initial={{ height: '100%' }}
        animate={{ height: 'auto' }}
        ref={(ref) => {
          setNodeRef(ref);
          containerRef.current = ref ?? undefined;
        }}
      >
        <BoardHeaderBar
          boardId={boardId}
          theme={theme}
          taskCount={boardTasks.length}
          showActions={showActions}
          animationRef={headerAnimationRef}
          dragHandle={{ attributes, listeners }}
        />
        <BoardTaskList boardId={boardId} theme={theme} tasks={boardTasks} over={over} active={active} overlayRef={overlayRef} />
      </KanbanContainer>
    </>
  );
});
