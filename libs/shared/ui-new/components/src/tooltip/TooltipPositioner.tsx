import { Tooltip } from '@base-ui/react/tooltip';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { positionerStyles } from './tooltip-styles';

export type TooltipPositionerProps = ComponentPropsWithoutRef<typeof Tooltip.Positioner>;

export const TooltipPositioner = forwardRef<HTMLDivElement, TooltipPositionerProps>(function TooltipPositioner(
  { sideOffset = 6, collisionPadding = 8, className, ...props },
  ref,
) {
  return (
    <Tooltip.Positioner
      ref={ref}
      sideOffset={sideOffset}
      collisionPadding={collisionPadding}
      className={withClassName(positionerStyles, className)}
      {...props}
    />
  );
});
