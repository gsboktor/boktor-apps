import { Field } from '@base-ui/react/field';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { rootStyles } from './field-styles';

export type FieldRootProps = ComponentPropsWithoutRef<typeof Field.Root>;

export const FieldRoot = forwardRef<HTMLDivElement, FieldRootProps>(function FieldRoot({ className, ...props }, ref) {
  return <Field.Root ref={ref} className={withClassName(rootStyles, className)} {...props} />;
});
