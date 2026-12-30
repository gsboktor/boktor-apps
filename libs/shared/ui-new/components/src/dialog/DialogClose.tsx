import { Dialog } from '@base-ui/react/dialog';
import { Button } from '@boktor-apps/shared/ui-new/primitives';
import { forwardRef } from 'react';

export type DialogCloseProps = Dialog.Close.Props;

const DEFAULT_BUTTON = <Button variant="secondary" />;

export const DialogClose = forwardRef<HTMLButtonElement, DialogCloseProps>(function DialogClose(
  { render = DEFAULT_BUTTON, ...props },
  ref,
) {
  return <Dialog.Close {...props} ref={ref} render={render} />;
});
