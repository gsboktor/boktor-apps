import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen, waitFor } from 'storybook/test';
import { AnimatedDialog } from '../product-example/AnimatedDialog';

const meta = {
  title: 'Examples/Product design',
  component: AnimatedDialog,
  decorators: [
    (Story) => (
      <div className="grid min-h-80 place-items-center rounded-surface bg-linear-135 from-indigo-500 via-fuchsia-500 to-amber-400 p-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AnimatedDialog>;

export default meta;

export const GlassAndMotion: StoryObj<typeof meta> = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Open the project' });
    await userEvent.click(trigger);
    const dialog = await screen.findByRole('dialog', { name: 'A product animation' });
    await expect(dialog.style.transform).toContain('translateY');
    await waitFor(() => expect(dialog).toHaveStyle({ opacity: '1' }));

    await userEvent.keyboard('{Escape}');
    await expect(dialog).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument(), { timeout: 2000 });
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};
