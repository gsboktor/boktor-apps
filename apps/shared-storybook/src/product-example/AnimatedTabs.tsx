import { Tabs } from '@boktor-apps/shared/ui-new/components';
import { motion, MotionConfig } from 'motion/react';

const PANEL_HIDDEN = { opacity: 0, x: 24 };
const PANEL_VISIBLE = { opacity: 1, x: 0 };
const SPRING = { type: 'spring', bounce: 0.3, duration: 0.5 } as const;

const AnimatedLine = <Tabs.Indicator className="transition-none" render={<motion.span layout transition={SPRING} />} />;
const AnimatedPanel = <motion.div initial={PANEL_HIDDEN} animate={PANEL_VISIBLE} transition={SPRING} />;

/** `transition-none` turns off the default CSS transition, so that only Motion controls the line. */
export const AnimatedTabs = () => (
  <MotionConfig reducedMotion="user">
    <Tabs.Root defaultValue="design" className="overflow-x-clip">
      <Tabs.List aria-label="Phase" indicator={AnimatedLine}>
        <Tabs.Tab value="design">Design</Tabs.Tab>
        <Tabs.Tab value="build">Build</Tabs.Tab>
        <Tabs.Tab value="release">Release</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="design" render={AnimatedPanel}>
        Draw the first idea.
      </Tabs.Panel>
      <Tabs.Panel value="build" render={AnimatedPanel}>
        Write the code.
      </Tabs.Panel>
      <Tabs.Panel value="release" render={AnimatedPanel}>
        Give it to the users.
      </Tabs.Panel>
    </Tabs.Root>
  </MotionConfig>
);
