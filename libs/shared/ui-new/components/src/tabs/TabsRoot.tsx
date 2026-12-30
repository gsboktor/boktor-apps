import { Tabs } from '@base-ui/react/tabs';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { rootStyles } from './tabs-styles';

export type TabsRootProps = Omit<ComponentPropsWithoutRef<typeof Tabs.Root>, 'orientation'>;

/** It does not accept `orientation`, because the design has no vertical tabs. */
export const TabsRoot = forwardRef<HTMLDivElement, TabsRootProps>(function TabsRoot({ className, ...props }, ref) {
  return <Tabs.Root ref={ref} className={withClassName(rootStyles, className)} {...props} />;
});
