import { Dialog } from '@base-ui/react/dialog';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { viewportStyles } from './dialog-styles';

export type DialogViewportProps = ComponentPropsWithoutRef<typeof Dialog.Viewport>;

export const DialogViewport = forwardRef<HTMLDivElement, DialogViewportProps>(function DialogViewport({ className, ...props }, ref) {
  return <Dialog.Viewport ref={ref} className={withClassName(viewportStyles, className)} {...props} />;
});
