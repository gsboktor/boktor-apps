import { Menu } from '@base-ui/react/menu';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { popupListPositionerStyles } from '../popup-list/popup-list-styles';

export type MenuPositionerProps = ComponentPropsWithoutRef<typeof Menu.Positioner>;

export const MenuPositioner = forwardRef<HTMLDivElement, MenuPositionerProps>(function MenuPositioner(
  { align = 'start', sideOffset = 6, collisionPadding = 8, className, ...props },
  ref,
) {
  return (
    <Menu.Positioner
      ref={ref}
      align={align}
      sideOffset={sideOffset}
      collisionPadding={collisionPadding}
      className={withClassName(popupListPositionerStyles, className)}
      {...props}
    />
  );
});
