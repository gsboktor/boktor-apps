import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen, waitFor } from 'storybook/test';
import { AnimatedSelect } from '../product-example/AnimatedSelect';

const meta = { title: 'Examples/Animated select', component: AnimatedSelect } satisfies Meta<typeof AnimatedSelect>;

export default meta;

export const WithMotion: StoryObj<typeof meta> = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: 'Size' });
    await userEvent.click(trigger);
    const list = await screen.findByRole('listbox');
    await expect(list.style.transform).toContain('translateY');
    await waitFor(() => expect(list).toHaveStyle({ opacity: '1' }));

    await userEvent.click(screen.getByRole('option', { name: 'Medium' }));
    await expect(list).toBeVisible();
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    await expect(trigger).toHaveTextContent('Medium');
    await waitFor(() => expect(trigger).toHaveFocus());

    await userEvent.keyboard('l');
    await waitFor(() => expect(trigger).toHaveTextContent('Large'));
  },
};
