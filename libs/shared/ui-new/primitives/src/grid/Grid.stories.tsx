import type { Meta, StoryObj } from '@storybook/react-vite';
import { createRef } from 'react';
import { expect } from 'storybook/test';
import { Grid } from './Grid';

const MIN_COLUMN_WIDTHS = ['sm', 'md', 'lg'] as const;

const CARDS = ['One', 'Two', 'Three', 'Four', 'Five', 'Six'].map((name) => (
  <div key={name} className="rounded-surface border border-default bg-surface-raised p-surface">
    {name}
  </div>
));

const elementRef = createRef<HTMLElement>();

const countColumns = (grid: HTMLElement): number => getComputedStyle(grid).gridTemplateColumns.split(' ').length;

const meta = {
  title: 'Primitives/Grid',
  component: Grid,
  args: { children: CARDS },
  argTypes: { minColumnWidth: { control: 'select', options: MIN_COLUMN_WIDTHS } },
} satisfies Meta<typeof Grid>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const MinColumnWidths: Story = {
  render: (args) => (
    <div className="flex flex-col gap-section">
      {MIN_COLUMN_WIDTHS.map((minColumnWidth) => (
        <Grid key={minColumnWidth} {...args} minColumnWidth={minColumnWidth} />
      ))}
    </div>
  ),
};

export const ColumnsFromTheContainer: Story = {
  render: (args) => (
    <div className="flex flex-col gap-section overflow-hidden">
      <div className="w-[60rem]">
        <Grid {...args} title="Wide" />
      </div>
      <div className="w-[36rem]">
        <Grid {...args} title="Medium" />
      </div>
      <div className="w-60">
        <Grid {...args} title="Narrow" />
      </div>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(countColumns(canvas.getByTitle('Wide'))).toBe(3);
    await expect(countColumns(canvas.getByTitle('Medium'))).toBe(2);
    const narrow = canvas.getByTitle('Narrow');
    await expect(countColumns(narrow)).toBe(1);
    await expect(narrow.scrollWidth).toBe(narrow.clientWidth);
  },
};

export const ConsumerProps: Story = {
  args: {
    className: 'grid-cols-2 gap-inline',
    style: { letterSpacing: '1px' },
    title: 'Example',
    render: <ul />,
    children: [<li key="one">One</li>, <li key="two">Two</li>],
  },
  render: (args) => <Grid {...args} ref={elementRef} />,
  play: async ({ canvas }) => {
    const element = canvas.getByTitle('Example');
    await expect(elementRef.current).toBe(element);
    await expect(element.tagName).toBe('UL');
    await expect(countColumns(element)).toBe(2);
    await expect(element).toHaveClass('gap-inline');
    await expect(element).not.toHaveClass('gap-gutter');
    await expect(element).toHaveStyle({ letterSpacing: '1px' });
  },
};
