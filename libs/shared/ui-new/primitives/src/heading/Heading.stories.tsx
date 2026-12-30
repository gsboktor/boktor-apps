import type { Meta, StoryObj } from '@storybook/react-vite';
import { createRef } from 'react';
import { expect } from 'storybook/test';
import { Heading } from './Heading';

const LEVELS = [1, 2, 3, 4, 5, 6] as const;
const SIZES = ['title', 'heading', 'body'] as const;

const headingRef = createRef<HTMLHeadingElement>();

const meta = {
  title: 'Primitives/Heading',
  component: Heading,
  args: { level: 2, children: 'Small tools that do one job well' },
  argTypes: { level: { control: 'select', options: LEVELS }, size: { control: 'select', options: SIZES } },
} satisfies Meta<typeof Heading>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-surface">
      {SIZES.map((size) => (
        <Heading key={size} {...args} size={size} />
      ))}
    </div>
  ),
};

export const LevelDoesNotChangeTheSize: Story = {
  render: () => (
    <>
      {LEVELS.map((level) => (
        <Heading key={level} level={level}>{`Level ${level}`}</Heading>
      ))}
    </>
  ),
  play: async ({ canvas }) => {
    const headings = LEVELS.map((level) => canvas.getByRole('heading', { level, name: `Level ${level}` }));
    const fontSizes = new Set(headings.map((heading) => getComputedStyle(heading).fontSize));
    await expect(fontSizes.size).toBe(1);
  },
};

export const ConsumerProps: Story = {
  args: { size: 'title', className: 'text-heading text-accent', style: { letterSpacing: '1px' }, id: 'example' },
  render: (args) => <Heading {...args} ref={headingRef} />,
  play: async ({ canvas }) => {
    const heading = canvas.getByRole('heading', { level: 2 });
    await expect(headingRef.current).toBe(heading);
    await expect(heading).toHaveClass('text-heading', 'text-accent');
    await expect(heading).not.toHaveClass('text-title');
    await expect(heading).not.toHaveClass('text-default');
    await expect(heading).toHaveStyle({ letterSpacing: '1px' });
    await expect(heading).toHaveAttribute('id', 'example');
  },
};
