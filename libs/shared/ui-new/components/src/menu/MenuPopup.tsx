import { Menu } from '@base-ui/react/menu';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { popupListStyles } from '../popup-list/popup-list-styles';

export type MenuPopupProps = ComponentPropsWithoutRef<typeof Menu.Popup>;

export const MenuPopup = forwardRef<HTMLDivElement, MenuPopupProps>(function MenuPopup({ className, ...props }, ref) {
  return <Menu.Popup ref={ref} className={withClassName(popupListStyles, className)} {...props} />;
});
