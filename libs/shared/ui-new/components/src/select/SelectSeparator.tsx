import { Select } from '@base-ui/react/select';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { popupListSeparatorStyles } from '../popup-list/popup-list-styles';

export type SelectSeparatorProps = ComponentPropsWithoutRef<typeof Select.Separator>;

export const SelectSeparator = forwardRef<HTMLDivElement, SelectSeparatorProps>(function SelectSeparator({ className, ...props }, ref) {
  return <Select.Separator ref={ref} className={withClassName(popupListSeparatorStyles, className)} {...props} />;
});
