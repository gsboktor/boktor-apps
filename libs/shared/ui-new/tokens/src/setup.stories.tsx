import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

const MESSAGE = 'The design system is ready.';

const meta = {
  title: 'Setup/Tailwind',
  render: () => <p className="p-6 text-2xl">{MESSAGE}</p>,
} satisfies Meta;

export default meta;

export const UtilityClasses: StoryObj<typeof meta> = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText(MESSAGE)).toHaveStyle({ padding: '24px', fontSize: '24px' });
  },
};
