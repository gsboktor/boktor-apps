import { Drawer } from '@base-ui/react/drawer';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { viewportStyles } from './drawer-styles';

export type DrawerViewportProps = ComponentPropsWithoutRef<typeof Drawer.Viewport>;

export const DrawerViewport = forwardRef<HTMLDivElement, DrawerViewportProps>(function DrawerViewport({ className, ...props }, ref) {
  return <Drawer.Viewport ref={ref} className={withClassName(viewportStyles, className)} {...props} />;
});
