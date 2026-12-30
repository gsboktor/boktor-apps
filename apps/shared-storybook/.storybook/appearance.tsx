import type { Decorator, Preview } from '@storybook/react-vite';
import { useLayoutEffect } from 'react';
import type { ReactNode } from 'react';
import { MODES, THEMES } from '../src/themes/themes';

const DEVICE_MODE = 'device';

const capitalize = (name: string) => name.charAt(0).toUpperCase() + name.slice(1);

const toItem = (value: string) => ({ value, title: capitalize(value) });

/** The attributes are on the root element, because dialogs render outside the element of the story. */
const useDocumentAppearance = (theme: string, mode: string): void => {
  useLayoutEffect(() => {
    const { dataset } = document.documentElement;
    dataset.theme = theme;
    if (mode === DEVICE_MODE) delete dataset.mode;
    else dataset.mode = mode;
  }, [theme, mode]);
};

interface AppearanceProps {
  theme: string;
  mode: string;
  children: ReactNode;
}

const Appearance = ({ theme, mode, children }: AppearanceProps): ReactNode => {
  useDocumentAppearance(theme, mode);
  return children;
};

export const withAppearance: Decorator = (Story, { globals }) => (
  <Appearance theme={String(globals.theme)} mode={String(globals.mode)}>
    <Story />
  </Appearance>
);

export const appearanceToolbar = {
  initialGlobals: { theme: THEMES[0], mode: DEVICE_MODE },
  globalTypes: {
    theme: { toolbar: { title: 'Theme', icon: 'paintbrush', items: THEMES.map(toItem), dynamicTitle: true } },
    mode: { toolbar: { title: 'Mode', icon: 'mirror', items: [DEVICE_MODE, ...MODES].map(toItem), dynamicTitle: true } },
  },
} satisfies Pick<Preview, 'initialGlobals' | 'globalTypes'>;
