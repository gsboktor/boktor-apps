import { Tabs } from '@base-ui/react/tabs';
import { withClassName } from '@boktor-apps/shared/ui-new/tokens';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { listStyles } from './tabs-styles';
import { TabsIndicator } from './TabsIndicator';

export type TabsListProps = ComponentPropsWithoutRef<typeof Tabs.List> & { indicator?: ReactNode };

const DEFAULT_INDICATOR = <TabsIndicator />;

/** The indicator is the line under the selected tab. It shows the selection to a person who does not see the color. */
export const TabsList = forwardRef<HTMLDivElement, TabsListProps>(function TabsList(
  { indicator = DEFAULT_INDICATOR, className, children, ...props },
  ref,
) {
  return (
    <Tabs.List ref={ref} className={withClassName(listStyles, className)} {...props}>
      {children}
      {indicator}
    </Tabs.List>
  );
});
