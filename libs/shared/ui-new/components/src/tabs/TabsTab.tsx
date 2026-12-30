import { Tabs } from '@base-ui/react/tabs';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { tabStyles } from './tabs-styles';

export type TabsTabProps = ComponentPropsWithoutRef<typeof Tabs.Tab>;

export const TabsTab = forwardRef<HTMLElement, TabsTabProps>(function TabsTab({ className, ...props }, ref) {
  return <Tabs.Tab ref={ref} className={withClassName(tabStyles, className)} {...props} />;
});
