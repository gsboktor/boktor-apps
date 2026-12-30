import { Drawer } from '@base-ui/react/drawer';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { popupStyles } from './drawer-styles';

export type DrawerPopupProps = ComponentPropsWithoutRef<typeof Drawer.Popup>;

export const DrawerPopup = forwardRef<HTMLDivElement, DrawerPopupProps>(function DrawerPopup({ className, ...props }, ref) {
  return (
    <Drawer.Popup
      ref={ref}
      className={(state) =>
        popupStyles({
          swipeDirection: state.swipeDirection,
          className: typeof className === 'function' ? className(state) : className,
        })
      }
      {...props}
    />
  );
});
