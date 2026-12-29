import { useAnimationControls } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';

const startingPositions = [
  { x: -window.innerWidth, y: 0 },
  { x: window.innerWidth, y: 0 },
  { x: -window.innerWidth / 2, y: 0 },
  { x: window.innerWidth / 2, y: 0 },
  { x: 0, y: -window.innerHeight / 2 },
  { x: 0, y: window.innerHeight / 2 },
  { x: -window.innerWidth / 2, y: -window.innerHeight / 2 },
  { x: window.innerWidth / 2, y: -window.innerHeight / 2 },
  { x: -window.innerWidth / 2, y: window.innerHeight / 2 },
  { x: window.innerWidth / 2, y: window.innerHeight / 2 },
];

export const useResumeEntrance = ({ width, height }: { width: number; height: number }) => {
  const controls = useAnimationControls();
  const isEntering = useRef<boolean>(true);
  const [showInnerPage, setShowInnerPage] = useState<boolean>(false);

  const startingPosition = useMemo(() => startingPositions[Math.floor(Math.random() * startingPositions.length)], []);

  useEffect(() => {
    if (isEntering.current) return;
    controls.start({ height: height, width: width });
  }, [controls, height, width]);

  const enter = () => {
    controls
      .start({
        opacity: 1,
        x: 0,
        y: 0,
        rotateX: 0,
        rotateY: 0,
        filter: `blur(0px)`,
        transition: { type: 'spring', duration: 0.75 },
      })
      .then(() => controls.start({ borderRadius: 12 }))
      .then(() => {
        setShowInnerPage(true);
        controls.start({ width, height, borderRadius: 12 }).then(() => controls.start({ backgroundColor: 'white' }));
        isEntering.current = false;
      });
  };

  return { controls, isEntering, showInnerPage, startingPosition, enter };
};
