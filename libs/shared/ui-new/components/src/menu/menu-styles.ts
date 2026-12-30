import { tv } from '@boktor-apps/shared/ui-new/tokens';
import { popupListItemStyles } from '../popup-list/popup-list-styles';

export const itemStyles = tv({
  extend: popupListItemStyles,
  variants: { variant: { default: '', danger: 'text-danger' } },
  defaultVariants: { variant: 'default' },
});
