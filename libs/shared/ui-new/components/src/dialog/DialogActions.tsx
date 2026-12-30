import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { actionsStyles } from './dialog-styles';

export type DialogActionsProps = ComponentPropsWithoutRef<'div'>;

export const DialogActions = forwardRef<HTMLDivElement, DialogActionsProps>(function DialogActions({ className, ...props }, ref) {
  return <div ref={ref} className={actionsStyles({ className })} {...props} />;
});
