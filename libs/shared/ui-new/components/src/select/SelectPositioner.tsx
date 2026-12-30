import { Select } from '@base-ui/react/select';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { popupListPositionerStyles } from '../popup-list/popup-list-styles';

export type SelectPositionerProps = ComponentPropsWithoutRef<typeof Select.Positioner>;

/** The list opens below the trigger, as in `Menu`. Base UI can put it over the trigger, but never does this on a touch screen. */
export const SelectPositioner = forwardRef<HTMLDivElement, SelectPositionerProps>(function SelectPositioner(
  { alignItemWithTrigger = false, align = 'start', sideOffset = 6, collisionPadding = 8, className, ...props },
  ref,
) {
  return (
    <Select.Positioner
      ref={ref}
      alignItemWithTrigger={alignItemWithTrigger}
      align={align}
      sideOffset={sideOffset}
      collisionPadding={collisionPadding}
      className={withClassName(popupListPositionerStyles, className)}
      {...props}
    />
  );
});
