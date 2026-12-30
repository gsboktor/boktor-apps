import { Select } from '@base-ui/react/select';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { Check } from 'lucide-react';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { popupListIndicatorStyles, popupListItemStyles } from '../popup-list/popup-list-styles';
import { itemTextStyles } from './select-styles';

export type SelectItemProps = ComponentPropsWithoutRef<typeof Select.Item> & { selectedIcon?: ReactNode };

const DEFAULT_SELECTED_ICON = <Check aria-hidden />;

export const SelectItem = forwardRef<HTMLDivElement, SelectItemProps>(function SelectItem(
  { selectedIcon = DEFAULT_SELECTED_ICON, className, children, ...props },
  ref,
) {
  return (
    <Select.Item ref={ref} className={withClassName(popupListItemStyles, className)} {...props}>
      <Select.ItemText className={itemTextStyles()}>{children}</Select.ItemText>
      <Select.ItemIndicator keepMounted className={popupListIndicatorStyles()}>
        {selectedIcon}
      </Select.ItemIndicator>
    </Select.Item>
  );
});
