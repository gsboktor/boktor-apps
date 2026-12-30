import type { Preview } from '@storybook/react-vite';
import '../src/styles.css';
import { appearanceToolbar, withAppearance } from './appearance';

const WCAG_2_2_AA = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

const preview: Preview = {
  ...appearanceToolbar,
  decorators: [withAppearance],
  parameters: {
    a11y: { test: 'error', options: { runOnly: WCAG_2_2_AA } },
  },
};

export default preview;
