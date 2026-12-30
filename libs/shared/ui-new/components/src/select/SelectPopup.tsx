import { Select } from '@base-ui/react/select';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { popupListStyles } from '../popup-list/popup-list-styles';

export type SelectPopupProps = ComponentPropsWithoutRef<typeof Select.Popup>;

export const SelectPopup = forwardRef<HTMLDivElement, SelectPopupProps>(function SelectPopup({ className, ...props }, ref) {
  return <Select.Popup ref={ref} className={withClassName(popupListStyles, className)} {...props} />;
});
