import { Field } from '@base-ui/react/field';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { textAreaStyles } from './field-styles';

type ControlProps = Pick<Field.Control.Props, 'className' | 'style' | 'defaultValue' | 'onValueChange'>;

export type FieldTextAreaProps = Omit<ComponentPropsWithoutRef<'textarea'>, keyof ControlProps> & ControlProps;

/** Base UI must get the props that it reads or combines, such as the value. The other props belong to the native element. */
export const FieldTextArea = forwardRef<HTMLTextAreaElement, FieldTextAreaProps>(function FieldTextArea(
  {
    id,
    name,
    value,
    defaultValue,
    onValueChange,
    disabled,
    autoFocus,
    className,
    style,
    'aria-describedby': describedBy,
    rows = 4,
    ...props
  },
  ref,
) {
  return (
    <Field.Control
      ref={ref}
      id={id}
      name={name}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      disabled={disabled}
      autoFocus={autoFocus}
      aria-describedby={describedBy}
      className={withClassName(textAreaStyles, className)}
      style={style}
      render={<textarea rows={rows} {...props} />}
    />
  );
});
