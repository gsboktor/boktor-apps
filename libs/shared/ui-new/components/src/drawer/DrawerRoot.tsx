import { Drawer } from '@base-ui/react/drawer';

export type DrawerSide = 'left' | 'right' | 'top' | 'bottom';

type SnapPointProp = 'snapPoints' | 'snapPoint' | 'defaultSnapPoint' | 'onSnapPointChange' | 'snapToSequentialPoints';

export type DrawerRootProps = Omit<Drawer.Root.Props, 'swipeDirection' | SnapPointProp> & {
  side?: DrawerSide;
};

const SWIPE_DIRECTIONS = { left: 'left', right: 'right', top: 'up', bottom: 'down' } as const;

/** The drawer opens from `side`, and a swipe back to that side closes it. */
export const DrawerRoot = ({ side = 'left', ...props }: DrawerRootProps) => (
  <Drawer.Root {...props} swipeDirection={SWIPE_DIRECTIONS[side]} />
);
