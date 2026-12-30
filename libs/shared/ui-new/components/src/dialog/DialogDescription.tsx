import { Dialog } from '@base-ui/react/dialog';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { descriptionStyles } from './dialog-styles';

export type DialogDescriptionProps = ComponentPropsWithoutRef<typeof Dialog.Description>;

export const DialogDescription = forwardRef<HTMLParagraphElement, DialogDescriptionProps>(function DialogDescription(
  { className, ...props },
  ref,
) {
  return <Dialog.Description ref={ref} className={withClassName(descriptionStyles, className)} {...props} />;
});
