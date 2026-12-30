import { Menu } from '@base-ui/react/menu';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { Check } from 'lucide-react';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { popupListIndicatorStyles, popupListItemStyles } from '../popup-list/popup-list-styles';

export type MenuCheckboxItemProps = ComponentPropsWithoutRef<typeof Menu.CheckboxItem> & { checkedIcon?: ReactNode };

const DEFAULT_CHECKED_ICON = <Check aria-hidden />;

export const MenuCheckboxItem = forwardRef<HTMLDivElement, MenuCheckboxItemProps>(function MenuCheckboxItem(
  { checkedIcon = DEFAULT_CHECKED_ICON, className, children, ...props },
  ref,
) {
  return (
    <Menu.CheckboxItem ref={ref} className={withClassName(popupListItemStyles, className)} {...props}>
      {children}
      <Menu.CheckboxItemIndicator keepMounted className={popupListIndicatorStyles()}>
        {checkedIcon}
      </Menu.CheckboxItemIndicator>
    </Menu.CheckboxItem>
  );
});
