import { Tooltip } from '@boktor-apps/shared/ui-new/components';
import { Heart } from 'lucide-react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useState } from 'react';

const POPUP_HIDDEN = { opacity: 0, y: 8, scale: 0.8 };
const POPUP_VISIBLE = { opacity: 1, y: 0, scale: 1 };
const SPRING = { type: 'spring', bounce: 0.5, duration: 0.4 } as const;

const AnimatedPopup = <motion.div initial={POPUP_HIDDEN} animate={POPUP_VISIBLE} exit={POPUP_HIDDEN} transition={SPRING} />;

/** `transition-none` turns off the default CSS transition, so that only Motion controls the element. */
export const AnimatedTooltip = () => {
  const [open, setOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <Tooltip.Root open={open} onOpenChange={setOpen}>
        <Tooltip.Trigger aria-label="Add to favorites" delay={0}>
          <Heart aria-hidden />
        </Tooltip.Trigger>
        <AnimatePresence>
          {open && (
            <Tooltip.Portal keepMounted>
              <Tooltip.Positioner>
                <Tooltip.Popup className="transition-none" render={AnimatedPopup}>
                  Add to favorites
                </Tooltip.Popup>
              </Tooltip.Positioner>
            </Tooltip.Portal>
          )}
        </AnimatePresence>
      </Tooltip.Root>
    </MotionConfig>
  );
};
