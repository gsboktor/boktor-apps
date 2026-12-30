import { Menu } from '@base-ui/react/menu';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { Check } from 'lucide-react';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { popupListIndicatorStyles, popupListItemStyles } from '../popup-list/popup-list-styles';

export type MenuRadioItemProps = ComponentPropsWithoutRef<typeof Menu.RadioItem> & { checkedIcon?: ReactNode };

const DEFAULT_CHECKED_ICON = <Check aria-hidden />;

export const MenuRadioItem = forwardRef<HTMLDivElement, MenuRadioItemProps>(function MenuRadioItem(
  { checkedIcon = DEFAULT_CHECKED_ICON, className, children, ...props },
  ref,
) {
  return (
    <Menu.RadioItem ref={ref} className={withClassName(popupListItemStyles, className)} {...props}>
      {children}
      <Menu.RadioItemIndicator keepMounted className={popupListIndicatorStyles()}>
        {checkedIcon}
      </Menu.RadioItemIndicator>
    </Menu.RadioItem>
  );
});
