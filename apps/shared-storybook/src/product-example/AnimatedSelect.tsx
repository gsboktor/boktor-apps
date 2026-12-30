import { Select } from '@boktor-apps/shared/ui-new/components';
import { motion, MotionConfig } from 'motion/react';
import { useState } from 'react';

const SIZES = { small: 'Small', medium: 'Medium', large: 'Large' };

const POPUP_HIDDEN = { opacity: 0, y: -12, scale: 0.9 };
const POPUP_VISIBLE = { opacity: 1, y: 0, scale: 1 };
const SPRING = { type: 'spring', bounce: 0.3, duration: 0.4 } as const;

const VisiblePopup = <motion.div initial={POPUP_HIDDEN} animate={POPUP_VISIBLE} transition={SPRING} />;
const HiddenPopup = <motion.div initial={POPUP_HIDDEN} animate={POPUP_HIDDEN} transition={SPRING} />;

/**
 * `Select` keeps its options on the page while it is closed, so that a letter can choose one. `AnimatePresence` would remove them.
 * `transition-none` turns off the default CSS transition, so that only Motion controls the element.
 */
export const AnimatedSelect = () => {
  const [open, setOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <Select.Root items={SIZES} open={open} onOpenChange={setOpen}>
        <Select.Trigger aria-label="Size" placeholder="Choose a size" />
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup className="transition-none" render={open ? VisiblePopup : HiddenPopup}>
              <Select.Item value="small">Small</Select.Item>
              <Select.Item value="medium">Medium</Select.Item>
              <Select.Item value="large">Large</Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </MotionConfig>
  );
};
