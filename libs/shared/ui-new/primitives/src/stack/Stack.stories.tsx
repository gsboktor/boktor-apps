import type { Meta, StoryObj } from '@storybook/react-vite';
import { createRef } from 'react';
import { expect } from 'storybook/test';
import { Stack } from './Stack';

const DIRECTIONS = ['column', 'row'] as const;
const GAPS = ['inline', 'surface', 'gutter', 'section'] as const;

const ITEMS = ['One', 'Two', 'Three'].map((name) => (
  <div key={name} className="rounded-control bg-surface-muted px-control-x py-2">
    {name}
  </div>
));

const elementRef = createRef<HTMLElement>();

const meta = {
  title: 'Primitives/Stack',
  component: Stack,
  args: { children: ITEMS },
  argTypes: { direction: { control: 'select', options: DIRECTIONS }, gap: { control: 'select', options: GAPS } },
} satisfies Meta<typeof Stack>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Column: Story = {};

export const Row: Story = { args: { direction: 'row' } };

export const Gaps: Story = {
  render: (args) => (
    <Stack gap="section">
      {GAPS.map((gap) => (
        <Stack key={gap} {...args} direction="row" gap={gap} />
      ))}
    </Stack>
  ),
};

export const RowWrapsInANarrowSpace: Story = {
  args: { direction: 'row', title: 'Row', className: 'w-40' },
  play: async ({ canvas }) => {
    const row = canvas.getByTitle('Row');
    await expect(row.scrollWidth).toBe(row.clientWidth);
    await expect(canvas.getByText('Three').offsetTop).toBeGreaterThan(canvas.getByText('One').offsetTop);
  },
};

export const ConsumerProps: Story = {
  args: {
    className: 'gap-4',
    style: { letterSpacing: '1px' },
    'aria-label': 'Example',
    render: <ul />,
    children: [<li key="one">One</li>, <li key="two">Two</li>],
  },
  render: (args) => <Stack {...args} ref={elementRef} />,
  play: async ({ canvas }) => {
    const element = canvas.getByRole('list', { name: 'Example' });
    await expect(elementRef.current).toBe(element);
    await expect(element).toHaveClass('gap-4');
    await expect(element).not.toHaveClass('gap-inline');
    await expect(element).toHaveStyle({ letterSpacing: '1px' });
  },
};
