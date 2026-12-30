import { Tooltip } from '@base-ui/react/tooltip';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { popupStyles } from './tooltip-styles';

export type TooltipPopupProps = ComponentPropsWithoutRef<typeof Tooltip.Popup>;

export const TooltipPopup = forwardRef<HTMLDivElement, TooltipPopupProps>(function TooltipPopup({ className, ...props }, ref) {
  return <Tooltip.Popup ref={ref} className={withClassName(popupStyles, className)} {...props} />;
});
