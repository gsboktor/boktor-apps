import { Drawer } from '@base-ui/react/drawer';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { backdropStyles } from './drawer-styles';

export type DrawerBackdropProps = ComponentPropsWithoutRef<typeof Drawer.Backdrop>;

export const DrawerBackdrop = forwardRef<HTMLDivElement, DrawerBackdropProps>(function DrawerBackdrop({ className, ...props }, ref) {
  return <Drawer.Backdrop ref={ref} className={withClassName(backdropStyles, className)} {...props} />;
});
