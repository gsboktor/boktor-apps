import { Checkbox } from '@base-ui/react/checkbox';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { rootStyles } from './checkbox-styles';

export type CheckboxRootProps = ComponentPropsWithoutRef<typeof Checkbox.Root>;

export const CheckboxRoot = forwardRef<HTMLElement, CheckboxRootProps>(function CheckboxRoot({ className, ...props }, ref) {
  return <Checkbox.Root ref={ref} className={withClassName(rootStyles, className)} {...props} />;
});
