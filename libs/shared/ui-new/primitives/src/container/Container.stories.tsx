import type { Meta, StoryObj } from '@storybook/react-vite';
import { createRef } from 'react';
import { expect } from 'storybook/test';
import { Container } from './Container';

const elementRef = createRef<HTMLElement>();

const meta = {
  title: 'Primitives/Container',
  component: Container,
  args: { children: <div className="rounded-surface bg-surface-muted p-surface">The content of a page</div> },
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Container>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const PageWidth: Story = {
  args: { title: 'Page' },
  decorators: [
    (Story) => (
      <div className="overflow-hidden">
        <div className="w-[100rem]">
          <Story />
        </div>
      </div>
    ),
  ],
  play: async ({ canvas }) => {
    const page = canvas.getByTitle('Page');
    await expect(page.offsetWidth).toBe(1152);
    await expect(page.offsetLeft).toBe(224);
  },
};

export const ChildrenReactToItsWidth: Story = {
  args: {
    className: 'max-w-80',
    children: <div className="hidden @max-sm:block">Visible in a narrow container</div>,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Visible in a narrow container')).toBeVisible();
  },
};

export const ConsumerProps: Story = {
  args: { className: 'max-w-reading px-0', style: { letterSpacing: '1px' }, title: 'Example', render: <main /> },
  render: (args) => <Container {...args} ref={elementRef} />,
  play: async ({ canvas }) => {
    const element = canvas.getByRole('main');
    await expect(elementRef.current).toBe(element);
    await expect(element).toHaveClass('max-w-reading', 'px-0');
    await expect(element).not.toHaveClass('max-w-page');
    await expect(element).not.toHaveClass('px-gutter');
    await expect(element).toHaveStyle({ letterSpacing: '1px' });
    await expect(element).toHaveAttribute('title', 'Example');
  },
};
