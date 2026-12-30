import { Select } from '@base-ui/react/select';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { valueStyles } from './select-styles';

export type SelectValueProps = ComponentPropsWithoutRef<typeof Select.Value>;

export const SelectValue = forwardRef<HTMLSpanElement, SelectValueProps>(function SelectValue({ className, ...props }, ref) {
  return <Select.Value ref={ref} className={withClassName(valueStyles, className)} {...props} />;
});
