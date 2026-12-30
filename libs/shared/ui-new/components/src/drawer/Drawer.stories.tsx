import type { Meta, StoryObj } from '@storybook/react-vite';
import { createRef } from 'react';
import { expect, fn, screen, waitFor } from 'storybook/test';
import * as Drawer from './parts';

type UserEvent = Parameters<NonNullable<Story['play']>>[0]['userEvent'];

const PARAGRAPHS = Array.from(
  { length: 30 },
  (_, index) => `Paragraph ${index + 1}. This text makes the drawer higher than the screen.`,
);

const popupRef = createRef<HTMLDivElement>();
const bodyRef = createRef<HTMLDivElement>();

const FilterDrawer = ({ side, open, defaultOpen, onOpenChange }: Drawer.RootProps) => (
  <Drawer.Root side={side} open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
    <Drawer.Trigger>Show filters</Drawer.Trigger>
    <Drawer.Content>
      <Drawer.Title>Filters</Drawer.Title>
      <Drawer.Description>Choose which documents the list shows.</Drawer.Description>
      <Drawer.Body>
        <Drawer.Close>Apply</Drawer.Close>
      </Drawer.Body>
    </Drawer.Content>
  </Drawer.Root>
);

const expectClosed = () => waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());

const findOpenDrawer = async (): Promise<HTMLElement> => {
  const drawer = await screen.findByRole('dialog');
  await waitFor(() => expect(drawer.getAnimations()).toHaveLength(0));
  return drawer;
};

/** The swipe starts on the title, because a mouse selects text in the body and does not swipe there. */
const swipeTitle = (userEvent: UserEvent, distanceX: number): Promise<void> => {
  const target = screen.getByRole('heading');
  const { x, y } = target.getBoundingClientRect();
  const at = (progress: number) => ({ target, coords: { clientX: x + distanceX * progress, clientY: y } });
  return userEvent.pointer([{ keys: '[MouseLeft>]', ...at(0) }, at(0.1), at(0.5), at(1), { keys: '[/MouseLeft]', ...at(1) }]);
};

const meta = {
  title: 'Components/Drawer',
  component: FilterDrawer,
  args: { onOpenChange: fn() },
} satisfies Meta<typeof FilterDrawer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Closed: Story = {};

export const Left: Story = {
  args: { side: 'left', defaultOpen: true },
  play: async () => {
    const drawer = await findOpenDrawer();
    await expect(drawer).toHaveAccessibleName('Filters');
    await expect(drawer).toHaveAccessibleDescription('Choose which documents the list shows.');
    const { left, top, height } = drawer.getBoundingClientRect();
    await expect([left, top, height]).toEqual([0, 0, window.innerHeight]);
  },
};

export const Right: Story = {
  args: { side: 'right', defaultOpen: true },
  play: async () => {
    const { right, height } = (await findOpenDrawer()).getBoundingClientRect();
    await expect([right, height]).toEqual([document.documentElement.clientWidth, window.innerHeight]);
  },
};

export const Top: Story = {
  args: { side: 'top', defaultOpen: true },
  play: async () => {
    await expect((await findOpenDrawer()).getBoundingClientRect().top).toBe(0);
  },
};

export const Bottom: Story = {
  args: { side: 'bottom', defaultOpen: true },
  play: async () => {
    await expect((await findOpenDrawer()).getBoundingClientRect().bottom).toBe(window.innerHeight);
  },
};

export const Keyboard: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Show filters' });
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    const drawer = await findOpenDrawer();
    await waitFor(() => expect(drawer).toHaveFocus());

    await userEvent.tab();
    await expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus();
    await userEvent.tab();
    await expect(screen.getByRole('button', { name: 'Apply' })).toHaveFocus();
    await userEvent.tab();
    await waitFor(() => expect(drawer.contains(document.activeElement)).toBe(true));

    await userEvent.keyboard('{Escape}');
    await expectClosed();
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const ClickOutside: Story = {
  args: { side: 'left', defaultOpen: true },
  play: async ({ userEvent }) => {
    await findOpenDrawer();
    const target = document.elementFromPoint(window.innerWidth - 10, window.innerHeight / 2);
    await userEvent.click(target ?? document.body);
    await expectClosed();
  },
};

export const Swipe: Story = {
  args: { side: 'left', defaultOpen: true },
  play: async ({ args, userEvent }) => {
    const drawer = await findOpenDrawer();
    await swipeTitle(userEvent, 60);
    await findOpenDrawer();
    await expect(args.onOpenChange).not.toHaveBeenCalled();
    await expect(drawer.getBoundingClientRect().left).toBe(0);

    await swipeTitle(userEvent, -240);
    await expect(args.onOpenChange).toHaveBeenCalledWith(false, expect.objectContaining({ reason: 'swipe' }));
    await expectClosed();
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
    <Drawer.Root defaultOpen side="bottom">
      <Drawer.Content>
        <Drawer.Title>Terms of use</Drawer.Title>
        <Drawer.Body ref={bodyRef} tabIndex={0} aria-label="Text of the terms" role="region" className="text-label">
          {PARAGRAPHS.map((text) => (
            <p key={text} className="mb-3">
              {text}
            </p>
          ))}
        </Drawer.Body>
      </Drawer.Content>
    </Drawer.Root>
  ),
  play: async () => {
    const drawer = await findOpenDrawer();
    const closeTop = screen.getByRole('button', { name: 'Close' }).getBoundingClientRect().top;
    const lastParagraph = screen.getByText(/^Paragraph 30/);
    lastParagraph.scrollIntoView();
    await waitFor(() => expect(bodyRef.current?.scrollTop).toBeGreaterThan(0));
    await expect(lastParagraph.getBoundingClientRect().bottom).toBeLessThanOrEqual(window.innerHeight);
    await expect(screen.getByRole('button', { name: 'Close' }).getBoundingClientRect().top).toBe(closeTop);
    await expect(drawer.scrollTop).toBe(0);
    await expect(window.scrollY).toBe(0);
  },
};

export const ConsumerProps: Story = {
  render: () => (
    <Drawer.Root defaultOpen>
      <Drawer.Content
        ref={popupRef}
        className="w-64 bg-surface-muted"
        style={{ letterSpacing: '1px' }}
        data-product="example"
        closeLabel="Close the example"
      >
        <Drawer.Title>Example</Drawer.Title>
        <Drawer.Body ref={bodyRef} className="px-0" style={{ letterSpacing: '2px' }} data-product="body">
          Text
        </Drawer.Body>
      </Drawer.Content>
    </Drawer.Root>
  ),
  play: async () => {
    const drawer = await screen.findByRole('dialog');
    await expect(popupRef.current).toBe(drawer);
    await expect(drawer).toHaveClass('w-64', 'bg-surface-muted');
    await expect(drawer).not.toHaveClass('w-80');
    await expect(drawer).not.toHaveClass('bg-surface-raised');
    await expect(drawer).toHaveStyle({ letterSpacing: '1px' });
    await expect(drawer).toHaveAttribute('data-product', 'example');
    await expect(screen.getByRole('button', { name: 'Close the example' })).toBeVisible();

    await expect(bodyRef.current).toHaveTextContent('Text');
    await expect(bodyRef.current).toHaveClass('px-0');
    await expect(bodyRef.current).not.toHaveClass('px-surface');
    await expect(bodyRef.current).toHaveStyle({ letterSpacing: '2px' });
    await expect(bodyRef.current).toHaveAttribute('data-product', 'body');
  },
};
