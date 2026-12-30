import { forwardRef } from 'react';
import { CheckboxIndicator } from './CheckboxIndicator';
import type { CheckboxIndicatorProps } from './CheckboxIndicator';
import { CheckboxLabel } from './CheckboxLabel';
import { CheckboxRoot } from './CheckboxRoot';
import type { CheckboxRootProps } from './CheckboxRoot';

export type CheckboxContentProps = CheckboxRootProps & Pick<CheckboxIndicatorProps, 'icon' | 'indeterminateIcon'>;

/** The complete checkbox with the default layout. Its children are the text of the label. The other props go to the box. */
export const CheckboxContent = forwardRef<HTMLElement, CheckboxContentProps>(function CheckboxContent(
  { icon, indeterminateIcon, children, ...props },
  ref,
) {
  return (
    <CheckboxLabel>
      <CheckboxRoot ref={ref} {...props}>
        <CheckboxIndicator icon={icon} indeterminateIcon={indeterminateIcon} />
      </CheckboxRoot>
      {children ? <span className="min-w-0">{children}</span> : null}
    </CheckboxLabel>
  );
});
