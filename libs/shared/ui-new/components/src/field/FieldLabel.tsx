import { Field } from '@base-ui/react/field';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { labelStyles } from './field-styles';

export type FieldLabelProps = ComponentPropsWithoutRef<typeof Field.Label>;

export const FieldLabel = forwardRef<HTMLLabelElement, FieldLabelProps>(function FieldLabel({ className, ...props }, ref) {
  return <Field.Label ref={ref} className={withClassName(labelStyles, className)} {...props} />;
});
