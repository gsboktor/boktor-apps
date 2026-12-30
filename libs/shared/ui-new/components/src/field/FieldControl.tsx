import { Field } from '@base-ui/react/field';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { controlStyles } from './control-styles';

export type FieldControlProps = ComponentPropsWithoutRef<typeof Field.Control>;

export const FieldControl = forwardRef<HTMLInputElement, FieldControlProps>(function FieldControl({ className, ...props }, ref) {
  return <Field.Control ref={ref} className={withClassName(controlStyles, className)} {...props} />;
});
