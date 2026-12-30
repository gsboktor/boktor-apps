import type { Preview } from '@storybook/react-vite';
import { configure } from 'storybook/test';
import { MINIMAL_VIEWPORTS } from 'storybook/viewport';
import '../src/styles.css';
import { appearanceToolbar, withAppearance } from './appearance';
import { FOCUS_GUARD } from './focus-guard';
import { checkMobileRules, initialViewport, viewportOptions } from './mobile-rules';

/** The CI computer has no graphics card. WebKit needs up to 5 seconds there for one frame with a blur. */
const SLOWEST_FRAME_MS = 10_000;

configure({ asyncUtilTimeout: SLOWEST_FRAME_MS });

const WCAG_2_2_AA = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

const preview: Preview = {
  ...appearanceToolbar,
  initialGlobals: { ...appearanceToolbar.initialGlobals, ...initialViewport },
  decorators: [withAppearance],
  afterEach: checkMobileRules,
  parameters: {
    a11y: { test: 'error', context: { exclude: [FOCUS_GUARD] }, options: { runOnly: WCAG_2_2_AA } },
    viewport: { options: { ...viewportOptions, ...MINIMAL_VIEWPORTS } },
  },
};

export default preview;
