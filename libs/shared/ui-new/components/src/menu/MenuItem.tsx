import { Menu } from '@base-ui/react/menu';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import type { VariantProps } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { itemStyles } from './menu-styles';

export type MenuItemProps = ComponentPropsWithoutRef<typeof Menu.Item> & VariantProps<typeof itemStyles>;

export const MenuItem = forwardRef<HTMLDivElement, MenuItemProps>(function MenuItem({ variant, className, ...props }, ref) {
  return <Menu.Item ref={ref} className={withClassName((options) => itemStyles({ variant, ...options }), className)} {...props} />;
});
