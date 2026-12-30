import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor } from 'storybook/test';
import { AnimatedTabs } from '../product-example/AnimatedTabs';

const meta = { title: 'Examples/Animated tabs', component: AnimatedTabs } satisfies Meta<typeof AnimatedTabs>;

export default meta;

export const WithMotion: StoryObj<typeof meta> = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('tab', { name: 'Release' }));
    const panel = canvas.getByRole('tabpanel', { name: 'Release' });
    await expect(panel.style.transform).toContain('translateX');
    await waitFor(() => expect(panel).toHaveStyle({ opacity: '1' }));
  },
};
