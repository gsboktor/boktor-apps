import { Dialog } from '@base-ui/react/dialog';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { popupStyles } from './dialog-styles';

export type DialogPopupProps = ComponentPropsWithoutRef<typeof Dialog.Popup>;

export const DialogPopup = forwardRef<HTMLDivElement, DialogPopupProps>(function DialogPopup({ className, ...props }, ref) {
  return <Dialog.Popup ref={ref} className={withClassName(popupStyles, className)} {...props} />;
});
