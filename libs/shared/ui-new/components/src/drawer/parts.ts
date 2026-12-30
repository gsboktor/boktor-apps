/** Base UI uses the same trigger, title, description and close button for a dialog and a drawer, so our parts are the same too. */
import { Drawer } from '@base-ui/react/drawer';

export const { Portal } = Drawer;
export { DialogClose as Close } from '../dialog/DialogClose';
export { DialogDescription as Description } from '../dialog/DialogDescription';
export { DialogTitle as Title } from '../dialog/DialogTitle';
export { DialogTrigger as Trigger } from '../dialog/DialogTrigger';
export { DrawerBackdrop as Backdrop } from './DrawerBackdrop';
export { DrawerBody as Body } from './DrawerBody';
export { DrawerContent as Content } from './DrawerContent';
export { DrawerPopup as Popup } from './DrawerPopup';
export { DrawerRoot as Root } from './DrawerRoot';
export { DrawerViewport as Viewport } from './DrawerViewport';
export type { DrawerRootProps as RootProps, DrawerSide as Side } from './DrawerRoot';
