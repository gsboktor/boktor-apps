import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@boktor-apps/shared/ui-new/primitives';
import { Copy, Download } from 'lucide-react';
import { createRef } from 'react';
import { expect, fn, screen, waitFor } from 'storybook/test';
import * as Tooltip from './parts';

const TEXT = 'Copy the link';

const popupRef = createRef<HTMLDivElement>();
const triggerRef = createRef<HTMLButtonElement>();

const CopyTooltip = ({ open, defaultOpen, onOpenChange }: Pick<Tooltip.RootProps, 'open' | 'defaultOpen' | 'onOpenChange'>) => (
  <Tooltip.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
    <Tooltip.Trigger aria-label={TEXT} delay={0}>
      <Copy aria-hidden />
    </Tooltip.Trigger>
    <Tooltip.Content>{TEXT}</Tooltip.Content>
  </Tooltip.Root>
);

const expectOpen = () => waitFor(() => expect(screen.getByText(TEXT)).toBeVisible());

const expectClosed = () => waitFor(() => expect(screen.queryByText(TEXT)).not.toBeInTheDocument());

const meta = {
  title: 'Components/Tooltip',
  component: CopyTooltip,
  args: { onOpenChange: fn() },
  decorators: [
    (Story) => (
      <div className="grid min-h-40 place-items-center">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CopyTooltip>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Open: Story = { args: { defaultOpen: true }, play: expectOpen };

export const Hover: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: TEXT });
    await userEvent.hover(trigger);
    await expectOpen();
    await userEvent.unhover(trigger);
    await expectClosed();
  },
};

export const Keyboard: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('button', { name: TEXT })).toHaveFocus();
    await expectOpen();
    await userEvent.keyboard('{Escape}');
    await expectClosed();
    await expect(canvas.getByRole('button', { name: TEXT })).toHaveFocus();
  },
};

export const ControlledByConsumer: Story = {
  args: { open: true },
  play: async ({ userEvent, args }) => {
    await expectOpen();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(args.onOpenChange).toHaveBeenCalledWith(false, expect.anything()));
    await expect(screen.getByText(TEXT)).toBeVisible();
  },
};

/** After the first tooltip, `Provider` opens the next one without a delay. */
export const LongTextInGroup: Story = {
  render: () => (
    <Tooltip.Provider>
      <div className="flex gap-inline">
        <Tooltip.Root>
          <Tooltip.Trigger render={<Button variant="secondary" />}>Copy</Tooltip.Trigger>
          <Tooltip.Content>{TEXT}</Tooltip.Content>
        </Tooltip.Root>
        <Tooltip.Root defaultOpen>
          <Tooltip.Trigger aria-label="Download the document">
            <Download aria-hidden />
          </Tooltip.Trigger>
          <Tooltip.Content>Download the document with all its pictures and tables, as one file</Tooltip.Content>
        </Tooltip.Root>
      </div>
    </Tooltip.Provider>
  ),
  play: async () => {
    const tooltip = await screen.findByText(/^Download the document with/);
    await waitFor(() => expect(tooltip.getBoundingClientRect().right).toBeLessThanOrEqual(window.innerWidth));
  },
};

export const ConsumerProps: Story = {
  render: () => (
    <Tooltip.Root defaultOpen>
      <Tooltip.Trigger ref={triggerRef} render={<Button variant="secondary" size="sm" />} data-product="example">
        Copy
      </Tooltip.Trigger>
      <Tooltip.Content ref={popupRef} side="bottom" className="bg-danger text-on-danger" style={{ letterSpacing: '1px' }} title="Example">
        {TEXT}
      </Tooltip.Content>
    </Tooltip.Root>
  ),
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('button', { name: 'Copy' });
    await expect(triggerRef.current).toBe(trigger);
    await expect(trigger).toHaveAttribute('data-product', 'example');

    const popup = await screen.findByText(TEXT);
    await expect(popupRef.current).toBe(popup);
    await expect(popup).toHaveClass('bg-danger', 'text-on-danger');
    await expect(popup).not.toHaveClass('bg-primary');
    await expect(popup).toHaveStyle({ letterSpacing: '1px' });
    await expect(popup).toHaveAttribute('title', 'Example');
    await waitFor(() => expect(popup).toHaveAttribute('data-side', 'bottom'));
  },
};
