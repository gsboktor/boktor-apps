import { Dialog } from '@base-ui/react/dialog';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { titleStyles } from './dialog-styles';

export type DialogTitleProps = ComponentPropsWithoutRef<typeof Dialog.Title>;

export const DialogTitle = forwardRef<HTMLHeadingElement, DialogTitleProps>(function DialogTitle({ className, ...props }, ref) {
  return <Dialog.Title ref={ref} className={withClassName(titleStyles, className)} {...props} />;
});
