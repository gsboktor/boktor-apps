import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';
import { expect } from 'storybook/test';

const COLORS = ['surface', 'surface-raised', 'surface-muted', 'primary', 'accent', 'danger', 'focus'];
const DARK_SURFACE = 'oklch(0.145 0 0)';
const RADII = ['control', 'surface'];
const SHADOWS = ['control', 'control-pressed', 'raised'];
const TYPE = [
  { name: 'title', className: 'font-heading text-title font-prominent tracking-heading' },
  { name: 'heading', className: 'font-heading text-heading font-prominent tracking-heading' },
  { name: 'body', className: 'font-body text-base' },
  { name: 'control', className: 'font-control text-sm font-medium' },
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
  globals: { theme: 'tactile' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('The title text')).toHaveStyle({ fontWeight: '800' });
  },
};
