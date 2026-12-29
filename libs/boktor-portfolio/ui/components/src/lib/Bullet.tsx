import { AnimatePresence, motion } from 'motion/react';
import styled from 'styled-components';
import { Size, StyledText } from './StyledText';
import { useBulletAnimation } from './useBulletAnimation';

const BulletPoint = styled(motion.button)`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: white;
  border: none;
  outline: none;
  cursor: pointer;
  overflow: hidden;
`;

export const Ball = styled(motion.div)`
  position: absolute;
  width: 16px;
  height: 16px;
  background-color: var(--color-accent);
  z-index: 100;
`;

type BulletContentProps = { cta: string; direction: 'left' | 'right' };

const BulletContent = ({ cta, direction }: BulletContentProps) => {
  return (
    <>
      <motion.div
        style={{ display: 'flex', flexDirection: 'row', gap: '8px', alignItems: 'center' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.3 } }}
      >
        <StyledText color="black" size={Size.SM}>
          {cta}
        </StyledText>
      </motion.div>
      <Ball
        initial={{
          right: direction === 'right' ? 8 : undefined,
          left: direction === 'left' ? 8 : undefined,
          x: direction === 'right' ? 16 : -16,
          borderRadius: 50,
        }}
        animate={{
          x: 0,
        }}
        exit={{
          borderRadius: 2,
          width: 100,
          height: 8,
          x: direction === 'right' ? -100 : 100,
          transition: {
            delay: 0.1,
            duration: 0.45,
          },
        }}
      />
    </>
  );
};

export const Bullet = ({
  cta,
  direction = 'right',
  handleClick,
}: {
  cta: string;
  direction?: 'left' | 'right';
  handleClick?: React.HTMLAttributes<HTMLButtonElement>['onClick'];
}) => {
  const { controls, showContent, onHoverStart, onHoverEnd } = useBulletAnimation();

  return (
    <BulletPoint
      onClick={(e) => handleClick?.(e)}
      style={{ willChange: 'transform, height, width' }}
      initial={{
        borderRadius: '50%',
        width: 16,
        height: 16,
      }}
      animate={controls}
      onHoverStart={onHoverStart}
      onHoverEnd={onHoverEnd}
    >
      <AnimatePresence>{showContent && <BulletContent cta={cta} direction={direction} />}</AnimatePresence>
    </BulletPoint>
  );
};
