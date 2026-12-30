import { Checkbox } from '@base-ui/react/checkbox';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { Check, Minus } from 'lucide-react';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { indicatorStyles } from './checkbox-styles';

export type CheckboxIndicatorProps = Omit<ComponentPropsWithoutRef<typeof Checkbox.Indicator>, 'children'> & {
  icon?: ReactNode;
  indeterminateIcon?: ReactNode;
};

const DEFAULT_ICON = <Check aria-hidden />;
const DEFAULT_INDETERMINATE_ICON = <Minus aria-hidden />;

export const CheckboxIndicator = forwardRef<HTMLSpanElement, CheckboxIndicatorProps>(function CheckboxIndicator(
  { icon = DEFAULT_ICON, indeterminateIcon = DEFAULT_INDETERMINATE_ICON, className, ...props },
  ref,
) {
  return (
    <Checkbox.Indicator
      ref={ref}
      className={withClassName(indicatorStyles, className)}
      render={(elementProps, { indeterminate }) => <span {...elementProps}>{indeterminate ? indeterminateIcon : icon}</span>}
      {...props}
    />
  );
});
