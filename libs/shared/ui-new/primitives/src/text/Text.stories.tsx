import type { Meta, StoryObj } from '@storybook/react-vite';
import { createRef } from 'react';
import { expect } from 'storybook/test';
import { Text } from './Text';

const SIZES = ['body', 'label', 'caption'] as const;
const TONES = ['default', 'muted'] as const;
const LONG_TEXT =
  'A line with more than about 75 characters is hard to read, because the eye loses the start of the next line. ' +
  'The reading width keeps each line short on a large screen. On a small screen, it changes nothing.';

const elementRef = createRef<HTMLElement>();

const meta = {
  title: 'Primitives/Text',
  component: Text,
  args: { children: 'Each tool does one job well.' },
  argTypes: {
    size: { control: 'select', options: SIZES },
    tone: { control: 'select', options: TONES },
    width: { control: 'select', options: ['full', 'reading'] },
  },
} satisfies Meta<typeof Text>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SizesAndTones: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {SIZES.flatMap((size) =>
        TONES.map((tone) => (
          <Text key={`${size}-${tone}`} size={size} tone={tone}>
            {`The size ${size} in the tone ${tone}`}
          </Text>
        )),
      )}
    </div>
  ),
};

export const ReadingWidth: Story = {
  args: { width: 'reading', children: LONG_TEXT },
  play: async ({ canvas }) => {
    const { maxWidth } = getComputedStyle(canvas.getByText(LONG_TEXT));
    await expect(parseFloat(maxWidth)).toBeGreaterThan(450);
    await expect(parseFloat(maxWidth)).toBeLessThan(750);
  },
};

export const LongWord: Story = {
  args: { children: 'https://example.com/a-very-long-address-without-a-space/that-does-not-fit-on-the-screen-of-a-small-phone' },
};

export const ConsumerProps: Story = {
  args: {
    className: 'text-danger',
    style: { letterSpacing: '1px' },
    title: 'Example',
    render: <strong />,
  },
  render: (args) => <Text {...args} ref={elementRef} />,
  play: async ({ canvas }) => {
    const element = canvas.getByRole('strong');
    await expect(elementRef.current).toBe(element);
    await expect(element).toHaveClass('text-danger', 'text-body');
    await expect(element).not.toHaveClass('text-default');
    await expect(element).toHaveStyle({ letterSpacing: '1px' });
    await expect(element).toHaveAttribute('title', 'Example');
  },
};
