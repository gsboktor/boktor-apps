import { Field } from '@base-ui/react/field';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { CircleAlert } from 'lucide-react';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { errorStyles } from './field-styles';

export type FieldErrorProps = ComponentPropsWithoutRef<typeof Field.Error> & {
  icon?: ReactNode;
};

const DEFAULT_ICON = <CircleAlert aria-hidden />;

/** The icon is in `render`, because Base UI supplies the message when the consumer gives no children. */
export const FieldError = forwardRef<HTMLDivElement, FieldErrorProps>(function FieldError(
  { icon = DEFAULT_ICON, className, ...props },
  ref,
) {
  return (
    <Field.Error
      ref={ref}
      className={withClassName(errorStyles, className)}
      render={({ children, ...elementProps }) => (
        <div {...elementProps}>
          {icon}
          <div className="min-w-0">{children}</div>
        </div>
      )}
      {...props}
    />
  );
});
