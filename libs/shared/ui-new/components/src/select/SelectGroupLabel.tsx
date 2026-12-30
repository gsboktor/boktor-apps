import { Select } from '@base-ui/react/select';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { popupListGroupLabelStyles } from '../popup-list/popup-list-styles';

export type SelectGroupLabelProps = ComponentPropsWithoutRef<typeof Select.GroupLabel>;

export const SelectGroupLabel = forwardRef<HTMLDivElement, SelectGroupLabelProps>(function SelectGroupLabel({ className, ...props }, ref) {
  return <Select.GroupLabel ref={ref} className={withClassName(popupListGroupLabelStyles, className)} {...props} />;
});
