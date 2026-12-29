import { AnimatePresence, motion, useAnimate } from 'motion/react';
import { RefObject, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { AddTaskPrompt, MoveTaskPrompt } from './VacantBoardPrompts';

const VacantBoardContainer = styled(motion.div)<{ $theme: string }>`
  position: absolute;
  top: 52px;
  margin: auto;
  width: 95%;
  overflow: hidden;
  height: 85%;
  border-radius: 36px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 12px;
  background-color: ${({ $theme }) => $theme + `88`};
`;

const animate = keyframes`
    0% {
		background-position: 0 0;
	}
	50% {
		background-position: 300% 0;
	}
	100% {
		background-position: 0 0;
	}
`;

const VacantGradient = styled.div`
  position: absolute;
  display: flex;
  width: calc(70%);
  height: calc(70%);
  border-radius: 36px;
  filter: blur(64px);
  -webkit-filter: blur(64px);
  background: var(--gradient-shadow);
  background-size: 400%;
  animation: ${animate} 20s linear infinite;
  -webkit-animation: ${animate} 20s linear infinite;
  transition: filter ease-in-out 200ms;
`;

export const VacantBoard = ({
  expand,
  overlayRef,
  theme,
  boardId,
  reduceMotion = false,
}: {
  expand: boolean;
  overlayRef?: RefObject<HTMLDivElement>;
  theme: string;
  boardId: string;
  reduceMotion?: boolean;
}) => {
  const [scope, animate] = useAnimate<HTMLDivElement>();

  useEffect(() => {
    if (expand && !reduceMotion) {
      animate(scope.current, { transform: `scale(1)`, borderRadius: `26px`, width: `100%` });
    } else {
      animate(scope.current, { transform: `scale(1)`, borderRadius: `36px`, width: `95%`, height: '85%' });
    }
  }, [expand, animate, reduceMotion, scope]);

  return (
    <VacantBoardContainer
      style={{ willChange: 'opacity' }}
      initial={{ transform: 'scale(1)', opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        height: overlayRef?.current?.getBoundingClientRect().height,
        transition: {
          duration: 0.2,
        },
      }}
      ref={scope}
      $theme={theme}
    >
      <VacantGradient />
      <AnimatePresence>
        {expand ? (
          <MoveTaskPrompt boardId={boardId} theme={theme} overlayRef={overlayRef} />
        ) : (
          <AddTaskPrompt boardId={boardId} theme={theme} />
        )}
      </AnimatePresence>
    </VacantBoardContainer>
  );
};
