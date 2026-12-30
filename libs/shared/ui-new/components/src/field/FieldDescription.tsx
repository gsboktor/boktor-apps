import { Field } from '@base-ui/react/field';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { descriptionStyles } from './field-styles';

export type FieldDescriptionProps = ComponentPropsWithoutRef<typeof Field.Description>;

export const FieldDescription = forwardRef<HTMLParagraphElement, FieldDescriptionProps>(function FieldDescription(
  { className, ...props },
  ref,
) {
  return <Field.Description ref={ref} className={withClassName(descriptionStyles, className)} {...props} />;
});
