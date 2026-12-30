import { Drawer } from '@boktor-apps/shared/ui-new/components';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useCallback, useRef, useState } from 'react';
import type { ComponentProps, RefObject } from 'react';
import { GlassButton } from './GlassButton';

type RootProps = ComponentProps<typeof Drawer.Root>;
type OpenChangeHandler = NonNullable<RootProps['onOpenChange']>;
type DrawerActions = NonNullable<NonNullable<RootProps['actionsRef']>['current']>;

type AnimatedDrawerState = {
  isOpen: boolean;
  actionsRef: RefObject<DrawerActions>;
  changeOpen: OpenChangeHandler;
  finishClosing: () => void;
};

const OUTSIDE = { x: -384 };
const INSIDE = { x: 0 };
const SPRING = { type: 'spring', bounce: 0, duration: 0.5 } as const;
const AnimatedViewport = <motion.div initial={OUTSIDE} animate={INSIDE} exit={OUTSIDE} transition={SPRING} />;

/** Base UI waits only for an animation of the popup. Motion moves the viewport, so this hook tells Base UI when the drawer is gone. */
const useAnimatedDrawer = (): AnimatedDrawerState => {
  const [isOpen, setIsOpen] = useState(false);
  const actionsRef = useRef<DrawerActions>(null);

  const changeOpen = useCallback<OpenChangeHandler>((nextOpen, details) => {
    if (!nextOpen) details.preventUnmountOnClose();
    setIsOpen(nextOpen);
  }, []);
  const finishClosing = useCallback(() => actionsRef.current?.unmount(), []);

  return { isOpen, actionsRef, changeOpen, finishClosing };
};

/**
 * A swipe and Motion cannot move the same element, because both write its `transform`: after a swipe, the drawer jumps back to its open
 * position before it closes. Here, the swipe moves the popup and Motion moves the viewport around it. The classes of the popup remove
 * its own slide, and keep it at the position of the finger while it closes.
 */
export const AnimatedDrawer = () => {
  const { isOpen, actionsRef, changeOpen, finishClosing } = useAnimatedDrawer();

  return (
    <MotionConfig reducedMotion="user">
      <Drawer.Root side="left" open={isOpen} onOpenChange={changeOpen} actionsRef={actionsRef}>
        <Drawer.Trigger render={<GlassButton size="lg" />}>Open the menu</Drawer.Trigger>
        <AnimatePresence onExitComplete={finishClosing}>
          {isOpen && (
            <Drawer.Portal keepMounted>
              <Drawer.Backdrop />
              <Drawer.Viewport render={AnimatedViewport}>
                <Drawer.Popup className="data-ending-style:[transform:translateX(var(--drawer-swipe-movement-x))] data-starting-style:[transform:none]">
                  <Drawer.Title>A product animation</Drawer.Title>
                  <Drawer.Description>Motion opens and closes this drawer. A swipe closes it too.</Drawer.Description>
                  <Drawer.Body>
                    <Drawer.Close>Close</Drawer.Close>
                  </Drawer.Body>
                </Drawer.Popup>
              </Drawer.Viewport>
            </Drawer.Portal>
          )}
        </AnimatePresence>
      </Drawer.Root>
    </MotionConfig>
  );
};
