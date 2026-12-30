import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen, waitFor } from 'storybook/test';
import { AnimatedMenu } from '../product-example/AnimatedMenu';

const meta = { title: 'Examples/Animated menu', component: AnimatedMenu } satisfies Meta<typeof AnimatedMenu>;

export default meta;

export const WithMotion: StoryObj<typeof meta> = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Share' });
    await userEvent.click(trigger);
    const menu = await screen.findByRole('menu', { name: 'Share' });
    await expect(menu.style.transform).toContain('translateY');
    await waitFor(() => expect(menu).toHaveStyle({ opacity: '1' }));

    await userEvent.keyboard('{Escape}');
    await expect(menu).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};
