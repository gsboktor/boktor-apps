import { Drawer } from '@base-ui/react/drawer';
import { Button } from '@boktor-apps/shared/ui-new/primitives';
import { X } from 'lucide-react';
import { forwardRef } from 'react';
import type { ReactNode } from 'react';
import { DialogClose } from '../dialog/DialogClose';
import { DrawerBackdrop } from './DrawerBackdrop';
import { DrawerPopup } from './DrawerPopup';
import type { DrawerPopupProps } from './DrawerPopup';
import { DrawerViewport } from './DrawerViewport';

export type DrawerContentProps = DrawerPopupProps & {
  closeLabel?: string;
  closeIcon?: ReactNode;
};

const DEFAULT_CLOSE_ICON = <X aria-hidden />;
const CLOSE_BUTTON = <Button variant="ghost" size="icon" className="absolute -mt-2 -mr-2 self-end" />;

/**
 * The complete drawer with the default layout. To animate or replace one part, use the single parts instead. The focus starts on the
 * drawer itself. The close button is the first element, so that a keyboard user reaches it before a long list of links. It has no `top`
 * and no `right`, so that it stays inside the padding, which contains the safe areas of a phone.
 */
export const DrawerContent = forwardRef<HTMLDivElement, DrawerContentProps>(function DrawerContent(
  { closeLabel = 'Close', closeIcon = DEFAULT_CLOSE_ICON, children, ...props },
  ref,
) {
  return (
    <Drawer.Portal>
      <DrawerBackdrop />
      <DrawerViewport>
        <DrawerPopup ref={ref} {...props}>
          <DialogClose aria-label={closeLabel} render={CLOSE_BUTTON}>
            {closeIcon}
          </DialogClose>
          {children}
        </DrawerPopup>
      </DrawerViewport>
    </Drawer.Portal>
  );
});
