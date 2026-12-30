import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen, waitFor } from 'storybook/test';
import { AnimatedDrawer } from '../product-example/AnimatedDrawer';

const meta = {
  title: 'Examples/Animated drawer',
  component: AnimatedDrawer,
  decorators: [
    (Story) => (
      <div className="grid min-h-80 place-items-center rounded-surface bg-linear-135 from-indigo-500 via-fuchsia-500 to-amber-400 p-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AnimatedDrawer>;

export default meta;

type Story = StoryObj<typeof meta>;

const expectClosed = () => waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());

export const OpenAndClose: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Open the menu' });
    await userEvent.click(trigger);
    const drawer = await screen.findByRole('dialog', { name: 'A product animation' });
    await expect(drawer.parentElement?.style.transform).toContain('translateX');
    await waitFor(() => expect(drawer.getBoundingClientRect().left).toBe(0));

    await userEvent.keyboard('{Escape}');
    await expect(drawer).toBeVisible();
    await expectClosed();
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const SwipeToClose: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open the menu' }));
    const drawer = await screen.findByRole('dialog');
    await waitFor(() => expect(drawer.getBoundingClientRect().left).toBe(0));

    const target = screen.getByRole('heading');
    const { x, y } = target.getBoundingClientRect();
    await userEvent.pointer([
      { keys: '[MouseLeft>]', target, coords: { clientX: x, clientY: y } },
      { target, coords: { clientX: x - 20, clientY: y } },
      { target, coords: { clientX: x - 220, clientY: y } },
      { keys: '[/MouseLeft]', target, coords: { clientX: x - 220, clientY: y } },
    ]);
    await expect(drawer).toBeVisible();
    await expect(drawer.getBoundingClientRect().left).toBeLessThan(-100);
    await expectClosed();
  },
};
