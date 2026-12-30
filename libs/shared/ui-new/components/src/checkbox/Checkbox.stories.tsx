import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heart, HeartCrack } from 'lucide-react';
import { createRef } from 'react';
import { expect, fn } from 'storybook/test';
import * as Checkbox from './parts';

const LONG_LABEL = 'Send me a message when a person changes, moves or deletes one of the documents that I can read';

const checkboxRef = createRef<HTMLElement>();

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox.Content,
  args: { children: 'Send me updates', onCheckedChange: fn() },
} satisfies Meta<typeof Checkbox.Content>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Unchecked: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox', { name: 'Send me updates' })).not.toBeChecked();
  },
};

export const Checked: Story = {
  args: { defaultChecked: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox', { name: 'Send me updates' })).toBeChecked();
  },
};

export const Indeterminate: Story = {
  args: { indeterminate: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox')).toBePartiallyChecked();
  },
};

export const Disabled: Story = {
  render: (args) => (
    <>
      <Checkbox.Content {...args} disabled />
      <Checkbox.Content {...args} disabled defaultChecked>
        Send me reports
      </Checkbox.Content>
    </>
  ),
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByText('Send me updates'));
    await userEvent.tab();
    await expect(canvas.getByRole('checkbox', { name: 'Send me updates' })).not.toHaveFocus();
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

export const Invalid: Story = {
  render: (args) => (
    <>
      <Checkbox.Content {...args} aria-invalid />
      <Checkbox.Content {...args} aria-invalid defaultChecked>
        Send me reports
      </Checkbox.Content>
    </>
  ),
  play: async ({ canvas }) => {
    const unchecked = canvas.getByRole('checkbox', { name: 'Send me updates' });
    const checked = canvas.getByRole('checkbox', { name: 'Send me reports' });
    await expect(unchecked).toBeInvalid();
    await expect(getComputedStyle(checked).borderTopColor).toBe(getComputedStyle(unchecked).borderTopColor);
  },
};

export const LongLabel: Story = { args: { children: LONG_LABEL, defaultChecked: true } };

export const WithoutVisibleLabel: Story = {
  args: { children: undefined, 'aria-label': 'Select the row' },
  play: async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole('checkbox', { name: 'Select the row' });
    await userEvent.click(checkbox);
    await expect(checkbox).toBeChecked();
  },
};

export const Keyboard: Story = {
  play: async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole('checkbox');
    await userEvent.tab();
    await expect(checkbox).toHaveFocus();
    await userEvent.keyboard(' ');
    await expect(checkbox).toBeChecked();
    await userEvent.keyboard(' ');
    await expect(checkbox).not.toBeChecked();
  },
};

export const LabelClick: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByText('Send me updates'));
    await expect(canvas.getByRole('checkbox')).toBeChecked();
    await expect(args.onCheckedChange).toHaveBeenCalledTimes(1);
  },
};

export const ControlledByConsumer: Story = {
  args: { checked: false },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('checkbox'));
    await expect(args.onCheckedChange).toHaveBeenCalledWith(true, expect.anything());
    await expect(canvas.getByRole('checkbox')).not.toBeChecked();
  },
};

export const OtherIcons: Story = {
  args: { icon: <Heart data-testid="icon" />, indeterminateIcon: <HeartCrack data-testid="indeterminate-icon" /> },
  render: (args) => (
    <>
      <Checkbox.Content {...args} defaultChecked />
      <Checkbox.Content {...args} indeterminate>
        Send me some updates
      </Checkbox.Content>
    </>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox', { name: 'Send me updates' })).toContainElement(canvas.getByTestId('icon'));
    await expect(canvas.getByRole('checkbox', { name: 'Send me some updates' })).toContainElement(
      canvas.getByTestId('indeterminate-icon'),
    );
  },
};

export const ConsumerProps: Story = {
  args: { className: 'size-6 rounded-none', style: { opacity: 0.9 }, title: 'Example', defaultChecked: true },
  render: (args) => <Checkbox.Content {...args} ref={checkboxRef} />,
  play: async ({ canvas }) => {
    const checkbox = canvas.getByRole('checkbox');
    await expect(checkboxRef.current).toBe(checkbox);
    await expect(checkbox).toHaveClass('size-6', 'rounded-none');
    await expect(checkbox).not.toHaveClass('size-5');
    await expect(checkbox).toHaveStyle({ opacity: '0.9', borderTopLeftRadius: '0px' });
    await expect(checkbox).toHaveAttribute('title', 'Example');
  },
};

export const SingleParts: Story = {
  render: () => (
    <Checkbox.Label className="flex-row-reverse">
      <Checkbox.Root defaultChecked>
        <Checkbox.Indicator className="text-accent" />
      </Checkbox.Root>
      The box is after the text
    </Checkbox.Label>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox', { name: 'The box is after the text' })).toBeChecked();
  },
};
