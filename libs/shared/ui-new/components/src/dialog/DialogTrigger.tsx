import { Dialog } from '@base-ui/react/dialog';
import { Button } from '@boktor-apps/shared/ui-new/primitives';
import { forwardRef } from 'react';

export type DialogTriggerProps = Dialog.Trigger.Props;

const DEFAULT_BUTTON = <Button />;

export const DialogTrigger = forwardRef<HTMLButtonElement, DialogTriggerProps>(function DialogTrigger(
  { render = DEFAULT_BUTTON, ...props },
  ref,
) {
  return <Dialog.Trigger {...props} ref={ref} render={render} />;
});
