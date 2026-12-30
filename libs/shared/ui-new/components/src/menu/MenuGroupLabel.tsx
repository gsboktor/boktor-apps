import { Menu } from '@base-ui/react/menu';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { popupListGroupLabelStyles } from '../popup-list/popup-list-styles';

export type MenuGroupLabelProps = ComponentPropsWithoutRef<typeof Menu.GroupLabel>;

export const MenuGroupLabel = forwardRef<HTMLDivElement, MenuGroupLabelProps>(function MenuGroupLabel({ className, ...props }, ref) {
  return <Menu.GroupLabel ref={ref} className={withClassName(popupListGroupLabelStyles, className)} {...props} />;
});
