import { Menu } from '@base-ui/react/menu';
import { forwardRef } from 'react';
import { MenuPopup } from './MenuPopup';
import type { MenuPopupProps } from './MenuPopup';
import { MenuPositioner } from './MenuPositioner';
import type { MenuPositionerProps } from './MenuPositioner';

export type MenuContentProps = MenuPopupProps & Pick<MenuPositionerProps, 'side' | 'align'>;

/** The complete menu window with the default position. To animate or replace one part, use the single parts instead. */
export const MenuContent = forwardRef<HTMLDivElement, MenuContentProps>(function MenuContent({ side, align, ...props }, ref) {
  return (
    <Menu.Portal>
      <MenuPositioner side={side} align={align}>
        <MenuPopup ref={ref} {...props} />
      </MenuPositioner>
    </Menu.Portal>
  );
});
