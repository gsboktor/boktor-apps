import { Menu } from '@base-ui/react/menu';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { popupListSeparatorStyles } from '../popup-list/popup-list-styles';

export type MenuSeparatorProps = ComponentPropsWithoutRef<typeof Menu.Separator>;

export const MenuSeparator = forwardRef<HTMLDivElement, MenuSeparatorProps>(function MenuSeparator({ className, ...props }, ref) {
  return <Menu.Separator ref={ref} className={withClassName(popupListSeparatorStyles, className)} {...props} />;
});
