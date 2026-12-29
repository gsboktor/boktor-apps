import { AddIconComponent, ClearBoardComponent } from '@boktor-apps/shared/ui/assets/svgs';
import type { useSortable } from '@dnd-kit/sortable';
import { AnimatePresence, AnimationScope, motion } from 'motion/react';
import { ReactNode } from 'react';
import styled from 'styled-components';
import { BoardTitle } from './BoardTitle';

const BoardHeaderControlsContainer = styled(motion.div)`
  position: sticky;
  top: 0px;
  width: calc(100% - 24px);
  /* width: 100%; */
  height: fit-content;
  gap: 8px;
  cursor: move !important;

  display: flex;
  z-index: 1000;
  align-items: center;
  justify-content: space-between;
  user-select: none;
`;

const BoardHeader = styled(motion.div)<{ $theme: string }>`
  position: sticky;
  top: 0px;
  width: 100%;
  height: fit-content;
  display: flex;

  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  padding: 6px 12px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  background-color: ${({ $theme }) => $theme + `99`};
`;

const HeaderAction = ({ offset, children }: { offset: { left: number } | { right: number }; children: ReactNode }) => (
  <motion.div
    style={{
      willChange: 'opacity',
      width: 'fit-content',
      display: 'flex',
      height: 'fit-content',
      position: 'absolute',
      ...offset,
    }}
    transition={{ duration: 0.3 }}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
  >
    {children}
  </motion.div>
);

type BoardHeaderBarProps = {
  boardId: string;
  theme: string;
  taskCount: number;
  showActions: boolean;
  animationRef: AnimationScope<HTMLDivElement>;
  dragHandle: Pick<ReturnType<typeof useSortable>, 'attributes' | 'listeners'>;
};

export const BoardHeaderBar = ({ boardId, theme, taskCount, showActions, animationRef, dragHandle }: BoardHeaderBarProps) => (
  <BoardHeaderControlsContainer style={{ willChange: 'width, transform' }} ref={animationRef}>
    <AnimatePresence>
      {showActions && (
        <HeaderAction offset={{ left: -32 }}>
          <ClearBoardComponent style={{ filter: `brightness(1.2)` }} width={28} height={28} />
        </HeaderAction>
      )}
    </AnimatePresence>
    <BoardHeader $theme={theme} {...dragHandle.attributes} {...dragHandle.listeners}>
      <BoardTitle boardId={boardId} theme={theme} taskCount={taskCount} />
    </BoardHeader>
    <AnimatePresence>
      {showActions && (
        <HeaderAction offset={{ right: -32 }}>
          <AddIconComponent style={{ filter: `brightness(.5)` }} width={30} height={30} />
        </HeaderAction>
      )}
    </AnimatePresence>
  </BoardHeaderControlsContainer>
);
