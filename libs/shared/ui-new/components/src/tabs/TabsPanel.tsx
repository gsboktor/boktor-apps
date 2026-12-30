import { Tabs } from '@base-ui/react/tabs';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { panelStyles } from './tabs-styles';

export type TabsPanelProps = ComponentPropsWithoutRef<typeof Tabs.Panel>;

export const TabsPanel = forwardRef<HTMLDivElement, TabsPanelProps>(function TabsPanel({ className, ...props }, ref) {
  return <Tabs.Panel ref={ref} className={withClassName(panelStyles, className)} {...props} />;
});
