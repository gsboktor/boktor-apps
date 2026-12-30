import { Select } from '@base-ui/react/select';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { ChevronDown } from 'lucide-react';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { iconStyles, triggerStyles } from './select-styles';
import { SelectValue } from './SelectValue';

export type SelectTriggerProps = Omit<ComponentPropsWithoutRef<typeof Select.Trigger>, 'placeholder'> & {
  placeholder?: ReactNode;
  icon?: ReactNode;
};

const DEFAULT_ICON = <ChevronDown aria-hidden />;

/** It shows the text of the chosen option. Children replace this text, for example with a `Select.Value` that formats it. */
export const SelectTrigger = forwardRef<HTMLButtonElement, SelectTriggerProps>(function SelectTrigger(
  { placeholder, icon = DEFAULT_ICON, className, children, ...props },
  ref,
) {
  return (
    <Select.Trigger ref={ref} className={withClassName(triggerStyles, className)} {...props}>
      {children ?? <SelectValue placeholder={placeholder} />}
      <Select.Icon className={iconStyles()}>{icon}</Select.Icon>
    </Select.Trigger>
  );
});
