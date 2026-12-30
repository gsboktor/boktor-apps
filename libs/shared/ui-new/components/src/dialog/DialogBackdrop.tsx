import { Dialog } from '@base-ui/react/dialog';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { backdropStyles } from './dialog-styles';

export type DialogBackdropProps = ComponentPropsWithoutRef<typeof Dialog.Backdrop>;

export const DialogBackdrop = forwardRef<HTMLDivElement, DialogBackdropProps>(function DialogBackdrop({ className, ...props }, ref) {
  return <Dialog.Backdrop ref={ref} className={withClassName(backdropStyles, className)} {...props} />;
});
