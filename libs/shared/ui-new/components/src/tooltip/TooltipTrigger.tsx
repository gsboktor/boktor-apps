import { Tooltip } from '@base-ui/react/tooltip';
import { Button } from '@boktor-apps/shared/ui-new/primitives';
import { forwardRef } from 'react';

export type TooltipTriggerProps = Tooltip.Trigger.Props;

const DEFAULT_BUTTON = <Button variant="ghost" size="icon" />;

/** By default, it is a button with only an icon, so give it an `aria-label`. A screen reader does not read the tooltip. */
export const TooltipTrigger = forwardRef<HTMLButtonElement, TooltipTriggerProps>(function TooltipTrigger(
  { render = DEFAULT_BUTTON, ...props },
  ref,
) {
  return <Tooltip.Trigger {...props} ref={ref} render={render} />;
});
