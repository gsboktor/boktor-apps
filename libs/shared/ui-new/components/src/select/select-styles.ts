import { tv } from '@boktor-apps/shared/ui-new/tokens';
import { controlStyles } from '../field/control-styles';

export const triggerStyles = tv({
  extend: controlStyles,
  base: [
    'flex cursor-pointer items-center justify-between gap-inline text-left select-none data-placeholder:text-placeholder',
    '[&_svg]:size-icon [&_svg]:shrink-0 [&_svg]:stroke-icon',
  ],
});

export const valueStyles = tv({ base: 'min-w-0 truncate' });

export const iconStyles = tv({ base: 'shrink-0 text-muted' });

export const itemTextStyles = tv({ base: 'flex min-w-0 items-center gap-inline' });
