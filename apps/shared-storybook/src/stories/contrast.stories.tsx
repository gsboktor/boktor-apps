import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { MODES, THEMES } from '../themes/themes';
import { contrastRatio } from './contrast-ratio';

const SURFACES = ['bg-surface', 'bg-surface-raised', 'bg-surface-muted'];
const TEXTS = ['text-default', 'text-muted', 'text-accent', 'text-danger'];
const FIELD_BORDER_MINIMUM = 3;
const FIELD_BORDERS = ['border-field', 'border-danger'];
const FILLS = [
  'bg-primary text-on-primary',
  'bg-primary/90 text-on-primary',
  'bg-accent text-on-accent',
  'bg-danger text-on-danger',
  'bg-danger/90 text-on-danger',
  'bg-field text-default',
  'bg-field text-placeholder',
  'bg-highlight text-default',
  'bg-highlight text-muted',
  'bg-highlight text-danger',
  'bg-selected text-on-selected',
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
      {SURFACES.flatMap((surface) =>
        FIELD_BORDERS.map((border) => (
          <li key={`${surface} ${border}`} data-testid="field" className={`p-2 text-sm ${surface}`}>
            <span className={`block border bg-field p-2 text-default ${border}`}>{`${surface} ${border}`}</span>
          </li>
        )),
      )}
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

/** The accessibility check tests every pair of text and surface, in all themes and modes. It ignores borders, so `play` tests those. */
export const AllThemes: StoryObj<typeof meta> = {
  play: async ({ canvas }) => {
    for (const surface of canvas.getAllByTestId('field')) {
      const field = surface.firstElementChild;
      if (!field) throw new Error('The example has no field.');
      const { borderTopColor, backgroundColor } = getComputedStyle(field);
      const surfaceColor = getComputedStyle(surface).backgroundColor;
      await expect(contrastRatio(borderTopColor, surfaceColor)).toBeGreaterThanOrEqual(FIELD_BORDER_MINIMUM);
      await expect(contrastRatio(borderTopColor, backgroundColor)).toBeGreaterThanOrEqual(FIELD_BORDER_MINIMUM);
    }
  },
};
