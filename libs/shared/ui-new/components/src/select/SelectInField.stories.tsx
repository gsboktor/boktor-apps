import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@boktor-apps/shared/ui-new/primitives';
import type { FormEvent } from 'react';
import { expect, fn, screen, waitFor } from 'storybook/test';
import * as Field from '../field/parts';
import * as Select from './parts';

const SIZES = { small: 'Small', large: 'Large' };
const DESCRIPTION = 'You can change it later.';
const ERROR = 'Choose a size to continue.';

const onSubmitValues = fn();

const submitValues = (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  onSubmitValues(Object.fromEntries(new FormData(event.currentTarget)));
};

const chooseSizeError = (value: unknown) => (value === null ? ERROR : null);

const SizeSelect = ({ label, ...props }: Pick<Select.RootProps<string>, 'name' | 'defaultValue'> & { label?: string }) => (
  <Select.Root items={SIZES} {...props}>
    <Select.Trigger aria-label={label} placeholder="Choose a size" />
    <Select.Content>
      <Select.Item value="small">Small</Select.Item>
      <Select.Item value="large">Large</Select.Item>
    </Select.Content>
  </Select.Root>
);

const expectClosed = () => waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());

const meta = {
  title: 'Components/Select/In a field',
  component: Field.Content,
  args: { label: 'Size', description: DESCRIPTION, children: <SizeSelect name="size" /> },
  beforeEach: () => {
    onSubmitValues.mockClear();
  },
  decorators: (Story) => (
    <div className="max-w-sm">
      <Story />
    </div>
  ),
} satisfies Meta<typeof Field.Content>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A click on the label also opens the list, because Base UI connects a native label to the button. */
export const WithLabel: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: 'Size' });
    await expect(trigger).toHaveAccessibleDescription(DESCRIPTION);
    await expect(trigger).toBeValid();
    await userEvent.click(canvas.getByText('Size'));
    await waitFor(() => expect(screen.getByRole('listbox')).toBeVisible());
    await userEvent.keyboard('{Escape}');
    await expectClosed();
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const WithError: Story = {
  args: { error: ERROR },
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('combobox', { name: 'Size' });
    await expect(trigger).toBeInvalid();
    await expect(trigger).toHaveAccessibleDescription(`${DESCRIPTION} ${ERROR}`);
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('combobox')).toBeDisabled();
  },
};

export const MessageFromValidate: Story = {
  args: { validate: chooseSizeError, validationMode: 'onBlur' },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox');
    await userEvent.tab();
    await expect(trigger).toHaveFocus();
    await userEvent.tab();
    await waitFor(() => expect(trigger).toHaveAccessibleDescription(`${DESCRIPTION} ${ERROR}`));
    await expect(trigger).toBeInvalid();
  },
};

export const NativeForm: Story = {
  render: (args) => (
    <form onSubmit={submitValues} className="flex flex-col gap-surface">
      <Field.Content {...args} />
      <SizeSelect label="Second size" name="second" defaultValue="small" />
      <Button type="submit">Send</Button>
    </form>
  ),
  play: async ({ canvas, userEvent }) => {
    const send = canvas.getByRole('button', { name: 'Send' });
    await userEvent.click(send);
    await expect(onSubmitValues).toHaveBeenLastCalledWith({ size: '', second: 'small' });

    await userEvent.click(canvas.getByRole('combobox', { name: 'Size' }));
    await userEvent.click(await screen.findByRole('option', { name: 'Large' }));
    await expectClosed();
    await userEvent.click(send);
    await expect(onSubmitValues).toHaveBeenLastCalledWith({ size: 'large', second: 'small' });
  },
};
