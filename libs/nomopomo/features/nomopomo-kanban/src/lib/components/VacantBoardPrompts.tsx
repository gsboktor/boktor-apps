import { activeDragTaskAtom, boardOperations } from '@boktor-apps/nomopomo/data-access/store';
import { AddIconComponent } from '@boktor-apps/shared/ui/assets/svgs';
import { useAtomValue } from 'jotai';
import { motion } from 'motion/react';
import { RefObject } from 'react';
import { DropPlaceholder } from './DropPlaceholder';

type VacantBoardPromptProps = { boardId: string; theme: string };

const BoardName = ({ boardId, theme }: VacantBoardPromptProps) => <b style={{ color: theme, filter: `brightness(0.7)` }}>{boardId}</b>;

export const MoveTaskPrompt = ({
  boardId,
  theme,
  overlayRef,
}: VacantBoardPromptProps & { overlayRef?: RefObject<HTMLDivElement> }) => {
  const overlayTask = useAtomValue(activeDragTaskAtom);
  const { getBoardConfigByKey } = useAtomValue(boardOperations);

  return (
    <div
      style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <DropPlaceholder theme={theme} overlayRef={overlayRef} />
      <motion.p
        initial={{ opacity: 0, y: -100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        exit={{ opacity: 0, y: -100 }}
        style={{
          display: 'inline',
          margin: 0,
          color: '#4c4b4b',
          fontWeight: 400,
          fontSize: 24,
          textAlign: 'center',
          maxWidth: `90%`,
          paddingBottom: 48,
          zIndex: 100000,
          willChange: 'transform',
        }}
      >
        Move task{' '}
        <p
          style={{
            margin: 0,
            display: '-webkit-box',
            fontWeight: 600,
            color: overlayTask?.parentBoardKey && (getBoardConfigByKey(overlayTask.parentBoardKey).theme ?? '#d6d6d6'),
            filter: `brightness(0.7)`,
            WebkitLineClamp: 4,
            overflow: 'hidden',
            WebkitBoxOrient: 'vertical',
            textOverflow: 'ellipsis',
          }}
        >
          {overlayTask?.name}
        </p>{' '}
        to <BoardName boardId={boardId} theme={theme} /> ?
      </motion.p>
    </div>
  );
};

export const AddTaskPrompt = ({ boardId, theme }: VacantBoardPromptProps) => (
  <motion.div
    style={{
      width: '100%',
      height: '100%',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      display: 'flex',
      zIndex: 1000,
      gap: 12,
    }}
    layout
    initial={{ scale: 1.3, opacity: 0.75 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ duration: 0.8, type: 'spring', bounce: 0.6 }}
  >
    <motion.div whileHover={{ scale: 1.1, cursor: 'pointer' }}>
      <AddIconComponent width={72} height={72} />
    </motion.div>
    <p
      style={{
        margin: 0,
        color: '#4c4b4b',
        fontWeight: 400,
        fontSize: 24,
        textAlign: 'center',
        maxWidth: `80%`,
      }}
    >
      Add a new Task to <BoardName boardId={boardId} theme={theme} />
    </p>
  </motion.div>
);
