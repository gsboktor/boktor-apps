import { Dialog } from '@boktor-apps/shared/ui-new/components';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useState } from 'react';
import { GlassButton } from './GlassButton';

const HIDDEN = { opacity: 0 };
const VISIBLE = { opacity: 1 };
const POPUP_HIDDEN = { opacity: 0, y: 48, rotate: -3 };
const POPUP_VISIBLE = { opacity: 1, y: 0, rotate: 0 };
const SPRING = { type: 'spring', bounce: 0.35, duration: 0.5 } as const;

const AnimatedBackdrop = <motion.div initial={HIDDEN} animate={VISIBLE} exit={HIDDEN} />;
const AnimatedPopup = <motion.div initial={POPUP_HIDDEN} animate={POPUP_VISIBLE} exit={POPUP_HIDDEN} transition={SPRING} />;

/** `transition-none` turns off the default CSS transition, so that only Motion controls the element. */
export const AnimatedDialog = () => {
  const [open, setOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Trigger render={<GlassButton size="lg" />}>Open the project</Dialog.Trigger>
        <AnimatePresence>
          {open && (
            <Dialog.Portal keepMounted>
              <Dialog.Backdrop className="transition-none" render={AnimatedBackdrop} />
              <Dialog.Viewport>
                <Dialog.Popup className="transition-none" render={AnimatedPopup}>
                  <Dialog.Title>A product animation</Dialog.Title>
                  <Dialog.Description>The shared modules do not know this animation or the glass button.</Dialog.Description>
                  <Dialog.Actions>
                    <Dialog.Close>Close</Dialog.Close>
                  </Dialog.Actions>
                </Dialog.Popup>
              </Dialog.Viewport>
            </Dialog.Portal>
          )}
        </AnimatePresence>
      </Dialog.Root>
    </MotionConfig>
  );
};
