import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@boktor-apps/shared/ui-new/primitives';
import { createRef } from 'react';
import { expect, fn, screen, waitFor } from 'storybook/test';
import * as Dialog from './parts';

const PARAGRAPHS = Array.from(
  { length: 12 },
  (_, index) => `Paragraph ${index + 1}. This text makes the dialog higher than the screen.`,
);

const popupRef = createRef<HTMLDivElement>();

const DeleteDialog = ({ open, defaultOpen, onOpenChange }: Dialog.RootProps) => (
  <Dialog.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
    <Dialog.Trigger>Delete document</Dialog.Trigger>
    <Dialog.Content>
      <Dialog.Title>Delete this document?</Dialog.Title>
      <Dialog.Description>You cannot undo this step.</Dialog.Description>
      <Dialog.Actions>
        <Dialog.Close>Cancel</Dialog.Close>
        <Dialog.Close render={<Button variant="danger" />}>Delete</Dialog.Close>
      </Dialog.Actions>
    </Dialog.Content>
  </Dialog.Root>
);

const expectClosed = () => waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());

const meta = {
  title: 'Components/Dialog',
  component: DeleteDialog,
  args: { onOpenChange: fn() },
} satisfies Meta<typeof DeleteDialog>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Closed: Story = {};

export const Open: Story = {
  args: { defaultOpen: true },
  play: async () => {
    const dialog = await screen.findByRole('dialog', { name: 'Delete this document?' });
    await expect(dialog).toHaveAccessibleDescription('You cannot undo this step.');
  },
};

export const Keyboard: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Delete document' });
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    const start = performance.now();
    await waitFor(() => expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus(), { timeout: 12000 });
    console.log(`TIMING focus=${Math.round(performance.now() - start)}ms`);

    await userEvent.tab();
    await expect(screen.getByRole('button', { name: 'Delete' })).toHaveFocus();
    await userEvent.tab();
    await expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus();
    await userEvent.tab();
    await waitFor(() => expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus());

    await userEvent.keyboard('{Escape}');
    await expectClosed();
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const ControlledByConsumer: Story = {
  args: { open: true },
  play: async ({ args, userEvent }) => {
    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));
    await expect(args.onOpenChange).toHaveBeenCalledWith(false, expect.anything());
    await expect(screen.getByRole('dialog')).toBeVisible();
  },
};

export const LongContent: Story = {
  render: () => (
    <Dialog.Root defaultOpen>
      <Dialog.Content>
        <Dialog.Title>Terms of use</Dialog.Title>
        {PARAGRAPHS.map((text) => (
          <p key={text} className="mt-3 text-sm">
            {text}
          </p>
        ))}
        <Dialog.Actions>
          <Dialog.Close render={<Button />}>Accept</Dialog.Close>
        </Dialog.Actions>
      </Dialog.Content>
    </Dialog.Root>
  ),
  play: async () => {
    const accept = await screen.findByRole('button', { name: 'Accept' });
    accept.scrollIntoView();
    const { bottom } = accept.getBoundingClientRect();
    await expect(bottom).toBeLessThanOrEqual(window.innerHeight);
  },
};

export const ConsumerProps: Story = {
  render: () => (
    <Dialog.Root defaultOpen>
      <Dialog.Content
        ref={popupRef}
        className="max-w-sm rounded-none"
        style={{ letterSpacing: '1px' }}
        data-product="example"
        closeLabel="Close the example"
      >
        <Dialog.Title>Example</Dialog.Title>
      </Dialog.Content>
    </Dialog.Root>
  ),
  play: async () => {
    const dialog = await screen.findByRole('dialog');
    await expect(popupRef.current).toBe(dialog);
    await expect(dialog).toHaveClass('max-w-sm', 'rounded-none');
    await expect(dialog).not.toHaveClass('rounded-surface');
    await expect(dialog).not.toHaveClass('max-w-md');
    await expect(dialog).toHaveStyle({ letterSpacing: '1px' });
    await expect(dialog).toHaveAttribute('data-product', 'example');
    await expect(screen.getByRole('button', { name: 'Close the example' })).toBeVisible();
  },
};
