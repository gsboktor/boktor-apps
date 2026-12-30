import { Menu } from '@base-ui/react/menu';
import { Button } from '@boktor-apps/shared/ui-new/primitives';
import { forwardRef } from 'react';

export type MenuTriggerProps = Menu.Trigger.Props;

const DEFAULT_BUTTON = <Button variant="secondary" className="data-popup-open:bg-surface-muted" />;

export const MenuTrigger = forwardRef<HTMLButtonElement, MenuTriggerProps>(function MenuTrigger(
  { render = DEFAULT_BUTTON, ...props },
  ref,
) {
  return <Menu.Trigger {...props} ref={ref} render={render} />;
});
