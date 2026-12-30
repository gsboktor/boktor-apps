import { forwardRef } from 'react';
import type { ReactNode } from 'react';
import { FieldDescription } from './FieldDescription';
import { FieldError } from './FieldError';
import { FieldLabel } from './FieldLabel';
import { FieldRoot } from './FieldRoot';
import type { FieldRootProps } from './FieldRoot';

export type FieldContentProps = FieldRootProps & {
  label?: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
};

/**
 * The complete field with the default layout. Its children are the control. The product gives the error, and an error makes the field
 * invalid. Without an error of the product, the field shows the messages of `validate` and of a Base UI form.
 */
export const FieldContent = forwardRef<HTMLDivElement, FieldContentProps>(function FieldContent(
  { label, description, error, invalid, children, ...props },
  ref,
) {
  const hasError = Boolean(error);

  return (
    <FieldRoot ref={ref} invalid={invalid || hasError} {...props}>
      {label ? <FieldLabel>{label}</FieldLabel> : null}
      {children}
      {description ? <FieldDescription>{description}</FieldDescription> : null}
      {hasError ? <FieldError match>{error}</FieldError> : <FieldError />}
    </FieldRoot>
  );
});
