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
    const start = performance.now();
    let frames = 0;
    let longest = 0;
    let last = start;
    let running = true;
    const count = () => {
      const now = performance.now();
      longest = Math.max(longest, now - last);
      last = now;
      frames += 1;
      if (running) requestAnimationFrame(count);
    };
    requestAnimationFrame(count);
    await waitFor(() => expect(dialog).toHaveStyle({ opacity: '1' }), { timeout: 12000 });
    running = false;
    console.log(`TIMING opened=${Math.round(performance.now() - start)}ms frames=${frames} longest=${Math.round(longest)}ms visibility=${document.visibilityState}`);

    await userEvent.keyboard('{Escape}');
    await expect(dialog).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument(), { timeout: 2000 });
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};
