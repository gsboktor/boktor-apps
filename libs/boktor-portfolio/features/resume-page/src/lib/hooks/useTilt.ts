import { useMotionValue, useSpring, useTransform } from 'motion/react';
import { RefObject } from 'react';

/** Tilts an element, and moves its shadow, toward the position of the mouse. */
export const useTilt = (elementRef: RefObject<HTMLElement>) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const mouseXspring = useSpring(mouseX, { bounce: 0.25 });
  const mouseYSpring = useSpring(mouseY, { bounce: 0.25 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [22, -22]);
  const rotateY = useTransform(mouseXspring, [-0.5, 0.5], [-22, 22]);

  const shadowX = useTransform(mouseXspring, [-0.5, 0.5], [-22, 22]);
  const shadowY = useTransform(mouseYSpring, [-0.5, 0.5], [22, -22]);

  const boxShadow = useTransform([shadowX, shadowY], ([x, y]: number[]) => {
    return `${-x * 5}px ${y * 5}px 64px 4px black`;
  });

  const followMouse = (event: React.MouseEvent<HTMLElement>) => {
    if (!elementRef.current) return;

    const rect = elementRef.current.getBoundingClientRect();

    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetTilt = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return { tiltStyle: { rotateX, rotateY, boxShadow }, followMouse, resetTilt };
};
