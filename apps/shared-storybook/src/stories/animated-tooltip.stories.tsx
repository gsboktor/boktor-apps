import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen, waitFor } from 'storybook/test';
import { AnimatedTooltip } from '../product-example/AnimatedTooltip';

const meta = {
  title: 'Examples/Animated tooltip',
  component: AnimatedTooltip,
  decorators: [
    (Story) => (
      <div className="grid min-h-40 place-items-center">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AnimatedTooltip>;

export default meta;

export const WithMotion: StoryObj<typeof meta> = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Add to favorites' });
    await userEvent.hover(trigger);
    const popup = await screen.findByText('Add to favorites');
    await expect(popup.style.transform).toContain('translateY');
    await waitFor(() => expect(popup).toHaveStyle({ opacity: '1' }));

    await userEvent.unhover(trigger);
    await expect(popup).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByText('Add to favorites')).not.toBeInTheDocument());
  },
};
