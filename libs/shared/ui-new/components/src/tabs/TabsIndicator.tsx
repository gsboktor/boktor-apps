import { Tabs } from '@base-ui/react/tabs';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { indicatorStyles } from './tabs-styles';

export type TabsIndicatorProps = ComponentPropsWithoutRef<typeof Tabs.Indicator>;

export const TabsIndicator = forwardRef<HTMLSpanElement, TabsIndicatorProps>(function TabsIndicator({ className, ...props }, ref) {
  return <Tabs.Indicator ref={ref} className={withClassName(indicatorStyles, className)} {...props} />;
});
