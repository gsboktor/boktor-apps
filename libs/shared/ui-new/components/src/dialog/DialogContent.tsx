import { Dialog } from '@base-ui/react/dialog';
import { Button } from '@boktor-apps/shared/ui-new/primitives';
import { X } from 'lucide-react';
import { forwardRef } from 'react';
import type { ReactNode } from 'react';
import { DialogBackdrop } from './DialogBackdrop';
import { DialogClose } from './DialogClose';
import { DialogPopup } from './DialogPopup';
import type { DialogPopupProps } from './DialogPopup';
import { DialogViewport } from './DialogViewport';

export type DialogContentProps = DialogPopupProps & {
  closeLabel?: string;
  closeIcon?: ReactNode;
};

const DEFAULT_CLOSE_ICON = <X aria-hidden />;
const CLOSE_BUTTON = <Button variant="ghost" size="icon" className="absolute top-2 right-2" />;

/**
 * The complete dialog window with the default layout. To animate or replace one part, use the single parts instead. The close button is
 * the last element, so that the focus starts in the content.
 */
export const DialogContent = forwardRef<HTMLDivElement, DialogContentProps>(function DialogContent(
  { closeLabel = 'Close', closeIcon = DEFAULT_CLOSE_ICON, children, ...props },
  ref,
) {
  return (
    <Dialog.Portal>
      <DialogBackdrop />
      <DialogViewport>
        <DialogPopup ref={ref} {...props}>
          {children}
          <DialogClose aria-label={closeLabel} render={CLOSE_BUTTON}>
            {closeIcon}
          </DialogClose>
        </DialogPopup>
      </DialogViewport>
    </Dialog.Portal>
  );
});
