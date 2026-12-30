import { Tooltip } from '@base-ui/react/tooltip';
import { forwardRef } from 'react';
import { TooltipPopup } from './TooltipPopup';
import type { TooltipPopupProps } from './TooltipPopup';
import { TooltipPositioner } from './TooltipPositioner';
import type { TooltipPositionerProps } from './TooltipPositioner';

export type TooltipContentProps = TooltipPopupProps & Pick<TooltipPositionerProps, 'side' | 'align'>;

/** The complete tooltip with the default position. To animate or replace one part, use the single parts instead. */
export const TooltipContent = forwardRef<HTMLDivElement, TooltipContentProps>(function TooltipContent({ side, align, ...props }, ref) {
  return (
    <Tooltip.Portal>
      <TooltipPositioner side={side} align={align}>
        <TooltipPopup ref={ref} {...props} />
      </TooltipPositioner>
    </Tooltip.Portal>
  );
});
