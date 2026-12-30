import { Menu } from '@boktor-apps/shared/ui-new/components';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useState } from 'react';

const POPUP_HIDDEN = { opacity: 0, y: -12, scale: 0.9 };
const POPUP_VISIBLE = { opacity: 1, y: 0, scale: 1 };
const SPRING = { type: 'spring', bounce: 0.3, duration: 0.4 } as const;

const AnimatedPopup = <motion.div initial={POPUP_HIDDEN} animate={POPUP_VISIBLE} exit={POPUP_HIDDEN} transition={SPRING} />;

/** `transition-none` turns off the default CSS transition, so that only Motion controls the element. */
export const AnimatedMenu = () => {
  const [open, setOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <Menu.Root open={open} onOpenChange={setOpen}>
        <Menu.Trigger>Share</Menu.Trigger>
        <AnimatePresence>
          {open && (
            <Menu.Portal keepMounted>
              <Menu.Positioner>
                <Menu.Popup className="transition-none" render={AnimatedPopup}>
                  <Menu.Item>Copy the link</Menu.Item>
                  <Menu.Item>Send by email</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          )}
        </AnimatePresence>
      </Menu.Root>
    </MotionConfig>
  );
};
