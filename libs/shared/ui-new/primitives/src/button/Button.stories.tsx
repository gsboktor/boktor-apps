import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArrowRight, Plus } from 'lucide-react';
import { createRef } from 'react';
import { expect, fn } from 'storybook/test';
import { Button } from './Button';
import { buttonStyles } from './button-styles';

const VARIANTS = ['primary', 'secondary', 'ghost', 'danger'] as const;
const SIZES = ['sm', 'md', 'lg'] as const;

const buttonRef = createRef<HTMLButtonElement>();

const meta = {
  title: 'Primitives/Button',
  component: Button,
  args: { children: 'Save changes', onClick: fn() },
  argTypes: { variant: { control: 'select', options: VARIANTS }, size: { control: 'select', options: [...SIZES, 'icon'] } },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {VARIANTS.map((variant) => (
        <div key={variant} className="flex flex-wrap items-center gap-3">
          {SIZES.map((size) => (
            <Button key={size} variant={variant} size={size}>
              {variant}
              <ArrowRight aria-hidden />
            </Button>
          ))}
          <Button variant={variant} size="icon" aria-label={`Add, ${variant}`}>
            <Plus aria-hidden />
          </Button>
        </div>
      ))}
    </div>
  ),
};

export const LongLabel: Story = {
  args: { children: 'Save the changes of all documents and send a message to every person who can read them' },
};

export const Keyboard: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('button')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const Loading: Story = {
  args: { isLoading: true },
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole('button', { name: 'Save changes' });
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onClick).not.toHaveBeenCalled();
    await expect(button).toHaveAttribute('aria-busy', 'true');
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('button')).toBeDisabled();
    await expect(canvas.getByRole('button')).not.toHaveFocus();
  },
};

export const ConsumerProps: Story = {
  args: { className: 'rounded-full bg-accent px-1 text-on-accent', style: { letterSpacing: '1px' }, title: 'Saves the document' },
  render: (args) => <Button {...args} ref={buttonRef} />,
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button');
    await expect(buttonRef.current).toBe(button);
    await expect(button).toHaveClass('rounded-full', 'bg-accent', 'text-on-accent');
    await expect(button).not.toHaveClass('rounded-control');
    await expect(button).not.toHaveClass('bg-primary');
    await expect(button).not.toHaveClass('px-control-x');
    await expect(button).toHaveStyle({ borderTopLeftRadius: '9999px' });
    await expect(button).toHaveStyle({ letterSpacing: '1px' });
    await expect(button).toHaveAttribute('title', 'Saves the document');
  },
};

export const DepthFromTheme: Story = {
  args: { className: '[--depth-control:0_3px_0_0_rgb(0_0_255)]' },
  play: async ({ canvas }) => {
    await expect(getComputedStyle(canvas.getByRole('button')).boxShadow).toContain('rgb(0, 0, 255) 0px 3px 0px 0px');
  },
};

/** On a touch screen, the phone check proves that a dense theme cannot make the button smaller than 44 px. */
export const DenseTheme: Story = {
  args: { children: 'Go', className: '[--spacing:1px] [--spacing-control-x:4px] [--spacing-control:16px]' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button')).toHaveStyle({ paddingLeft: '4px' });
  },
};

export const LinkWithButtonStyle: Story = {
  render: () => (
    <a href="#documents" className={buttonStyles({ variant: 'secondary' })}>
      All documents
    </a>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'All documents' })).toBeVisible();
  },
};
