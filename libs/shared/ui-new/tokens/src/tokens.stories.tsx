import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';
import { expect } from 'storybook/test';

const COLORS = [
  'surface',
  'surface-raised',
  'surface-muted',
  'primary',
  'accent',
  'danger',
  'focus',
  'field',
  'highlight',
  'selected',
];
const DARK_SURFACE = 'oklch(0.15 0.005 262)';
const RADII = ['control', 'surface'];
const SHADOWS = ['control', 'control-pressed', 'popup', 'raised'];
const SPACES = ['press', 'icon', 'inline', 'control-x', 'gutter', 'surface', 'control', 'section'];
const SCALE_STEPS = [1, 2, 3, 4, 6, 8, 12, 16];
const TYPE = [
  { name: 'title', className: 'font-heading text-title font-prominent tracking-heading' },
  { name: 'heading', className: 'font-heading text-heading font-prominent tracking-heading' },
  { name: 'body', className: 'font-body text-body' },
  { name: 'label', className: 'font-body text-label' },
  { name: 'caption', className: 'font-body text-caption' },
  { name: 'control', className: 'font-control text-label font-medium' },
];

const Swatches = ({ label, children }: { label: string; children: ReactNode }) => (
  <section className="mt-6">
    <h2 className="font-heading text-heading font-prominent">{label}</h2>
    <ul className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-4">{children}</ul>
  </section>
);

const Swatch = ({ name, property, value }: { name: string; property: string; value: string }) => (
  <li className="text-sm">
    <div data-testid={name} className="h-16 border border-default" style={{ [property]: value }} />
    <span className="mt-1 block text-muted">{name}</span>
  </li>
);

const Space = ({ name, value }: { name: string; value: string }) => (
  <li className="flex items-center gap-3 text-sm">
    <span className="w-24 shrink-0 text-muted">{name}</span>
    <span className="h-3 shrink-0 bg-primary" style={{ width: value }} />
  </li>
);

const Spaces = () => (
  <section className="mt-6 grid gap-6 sm:grid-cols-2">
    <div>
      <h2 className="font-heading text-heading font-prominent">Spacing by purpose</h2>
      <ul className="mt-3 grid gap-2">
        {SPACES.map((name) => (
          <Space key={name} name={name} value={`var(--spacing-${name})`} />
        ))}
      </ul>
    </div>
    <div>
      <h2 className="font-heading text-heading font-prominent">Spacing scale</h2>
      <ul className="mt-3 grid gap-2">
        {SCALE_STEPS.map((step) => (
          <Space key={step} name={`Step ${step}`} value={`calc(var(--spacing) * ${step})`} />
        ))}
      </ul>
    </div>
  </section>
);

const Overview = () => (
  <main className="p-4">
    {TYPE.map(({ name, className }) => (
      <p key={name} className={className}>{`The ${name} text`}</p>
    ))}
    <Swatches label="Colors">
      {COLORS.map((name) => (
        <Swatch key={name} name={name} property="backgroundColor" value={`var(--color-${name})`} />
      ))}
    </Swatches>
    <Spaces />
    <Swatches label="Corners">
      {RADII.map((name) => (
        <Swatch key={name} name={`${name} corner`} property="borderRadius" value={`var(--radius-${name})`} />
      ))}
    </Swatches>
    <Swatches label="Shadows">
      {SHADOWS.map((name) => (
        <Swatch key={name} name={`${name} shadow`} property="boxShadow" value={`var(--depth-${name})`} />
      ))}
    </Swatches>
  </main>
);

const meta = { title: 'Tokens/Overview', component: Overview } satisfies Meta<typeof Overview>;

export default meta;

type Story = StoryObj<typeof meta>;

export const CurrentTheme: Story = {};

export const DarkMode: Story = {
  globals: { theme: 'default', mode: 'dark' },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('surface')).toHaveStyle({ backgroundColor: DARK_SURFACE });
  },
};

export const ProminentHeading: Story = {
  globals: { theme: 'default' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('The title text')).toHaveStyle({ fontWeight: '500' });
  },
};
