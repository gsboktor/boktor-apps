import type { Meta, StoryObj } from '@storybook/react-vite';
import { MODES, THEMES } from '../themes/themes';

const SURFACES = ['bg-surface', 'bg-surface-raised', 'bg-surface-muted'];
const TEXTS = ['text-default', 'text-muted', 'text-accent', 'text-danger'];
const FILLS = [
  'bg-primary text-on-primary',
  'bg-primary/90 text-on-primary',
  'bg-accent text-on-accent',
  'bg-danger text-on-danger',
  'bg-danger/90 text-on-danger',
];
const PAIRS = [...SURFACES.flatMap((surface) => TEXTS.map((text) => `${surface} ${text}`)), ...FILLS];

const Pairs = ({ theme, mode }: { theme: string; mode: string }) => (
  <section data-theme={theme} data-mode={mode} className="p-4">
    <h2 className="font-heading text-heading font-prominent">{`${theme}, ${mode}`}</h2>
    <ul className="mt-2 grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-4">
      {PAIRS.map((pair) => (
        <li key={pair} className={`p-2 text-sm ${pair}`}>
          {pair}
        </li>
      ))}
    </ul>
  </section>
);

const meta = {
  title: 'Tokens/Contrast',
  render: () => (
    <main>{THEMES.flatMap((theme) => MODES.map((mode) => <Pairs key={`${theme}-${mode}`} theme={theme} mode={mode} />))}</main>
  ),
} satisfies Meta;

export default meta;

/** The accessibility check of Storybook tests the contrast of every pair of text and surface, in all themes and modes. */
export const AllThemes: StoryObj<typeof meta> = {};
