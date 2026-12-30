import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { labelStyles } from './checkbox-styles';

export type CheckboxLabelProps = ComponentPropsWithoutRef<'label'>;

export const CheckboxLabel = forwardRef<HTMLLabelElement, CheckboxLabelProps>(function CheckboxLabel({ className, ...props }, ref) {
  return <label ref={ref} className={labelStyles({ className })} {...props} />;
});
