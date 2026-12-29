import { AnimationControls, useAnimationControls } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

const expand = async (controls: AnimationControls, onExpanded: () => void) => {
  await controls.start({ scale: 1, width: 200, borderRadius: '18px', transition: { duration: 0.25 } });
  await controls.start({ height: 32, transition: { duration: 0.15 } });
  onExpanded();
};

const collapse = async (controls: AnimationControls, onCollapsed: () => void) => {
  await controls.start({ scale: 1, height: 16, transition: { duration: 0.25 } });
  await controls.start({ width: 16, height: 16, transition: { duration: 0.25 } });
  onCollapsed();
};

const pulse = (controls: AnimationControls) =>
  controls.start({
    scale: [1, 1.3, 1],
    width: 16,
    height: 16,
    transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
  });

export const useBulletAnimation = () => {
  const controls = useAnimationControls();
  const [isHovered, setIsHovered] = useState(false);
  const [content, setShowContent] = useState(false);
  // A hover that starts while the bullet collapses is ignored.
  const suspendHover = useRef<boolean>(false);

  useEffect(() => {
    if (isHovered) {
      controls.stop();
      expand(controls, () => !content && setShowContent(true));
    } else {
      setShowContent(false);
      suspendHover.current = true;
      collapse(controls, () => {
        suspendHover.current = false;
        pulse(controls);
      });
    }

    return () => {
      controls.stop();
    };
  }, [isHovered, controls, content]);

  return {
    controls,
    showContent: content && !suspendHover.current,
    onHoverStart: () => !suspendHover.current && setIsHovered(true),
    onHoverEnd: () => setIsHovered(false),
  };
};
