import { Drawer } from '@base-ui/react/drawer';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { bodyStyles } from './drawer-styles';

export type DrawerBodyProps = ComponentPropsWithoutRef<typeof Drawer.Content>;

/** The part that scrolls. The title and the close button stay in their position. */
export const DrawerBody = forwardRef<HTMLDivElement, DrawerBodyProps>(function DrawerBody({ className, ...props }, ref) {
  return <Drawer.Content ref={ref} className={withClassName(bodyStyles, className)} {...props} />;
});
