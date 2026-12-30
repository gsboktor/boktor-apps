import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@boktor-apps/shared/ui-new/primitives';
import { createRef } from 'react';
import type { FormEvent } from 'react';
import { expect, fn, waitFor } from 'storybook/test';
import * as Checkbox from '../checkbox/parts';
import * as Field from './parts';

const DESCRIPTION = 'We use it only to answer you.';
const ERROR = 'Enter a complete email address.';

const inputRef = createRef<HTMLInputElement>();
const textAreaRef = createRef<HTMLTextAreaElement>();
const fieldRef = createRef<HTMLDivElement>();

const onValueChange = fn();
const onSubmitValues = fn();

const submitValues = (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  onSubmitValues(Object.fromEntries(new FormData(event.currentTarget)));
};

const checkNotEmpty = (value: unknown) => (value === '' ? 'Enter your name.' : null);

const meta = {
  title: 'Components/Field',
  component: Field.Content,
  args: { label: 'Email', description: DESCRIPTION, children: <Field.Control type="email" placeholder="name@example.com" /> },
  decorators: (Story) => (
    <div className="max-w-sm">
      <Story />
    </div>
  ),
} satisfies Meta<typeof Field.Content>;

export default meta;

type Story = StoryObj<typeof meta>;

export const TextInput: Story = {
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Email' });
    await expect(input).toHaveAccessibleDescription(DESCRIPTION);
    await expect(input).toBeValid();
  },
};

export const WithError: Story = {
  args: { error: ERROR },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Email' });
    await expect(input).toBeInvalid();
    await expect(input).toHaveAccessibleDescription(`${DESCRIPTION} ${ERROR}`);
    await expect(canvas.getByText(ERROR).parentElement?.querySelector('svg')).toBeVisible();
  },
};

export const MultiLine: Story = {
  args: { label: 'Message', children: <Field.TextArea placeholder="How can we help?" />, error: 'Write a message.' },
  play: async ({ canvas, userEvent }) => {
    const textArea = canvas.getByRole('textbox', { name: 'Message' });
    await expect(textArea).toHaveAccessibleDescription(`${DESCRIPTION} Write a message.`);
    await userEvent.type(textArea, 'One{Enter}Two');
    await expect(textArea).toHaveValue('One\nTwo');
  },
};

export const Disabled: Story = {
  args: { disabled: true, children: <Field.Control defaultValue="name@example.com" /> },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('textbox')).toBeDisabled();
    await expect(canvas.getByRole('textbox')).not.toHaveFocus();
  },
};

export const LongTexts: Story = {
  args: {
    label: 'The email address of the person who can approve the changes of all documents in this folder',
    description: 'We send one message to this person, and a second message after three days when we get no answer.',
    error: 'This address belongs to a person who left the team. Enter the address of a person who can read this folder.',
  },
};

export const WithCheckbox: Story = {
  args: {
    label: undefined,
    error: 'Accept the terms to continue.',
    children: <Checkbox.Content>I accept the terms</Checkbox.Content>,
  },
  play: async ({ canvas, userEvent }) => {
    const checkbox = canvas.getByRole('checkbox', { name: 'I accept the terms' });
    await expect(checkbox).toHaveAccessibleDescription(`${DESCRIPTION} Accept the terms to continue.`);
    await expect(checkbox).toBeInvalid();
    await userEvent.click(canvas.getByText('I accept the terms'));
    await expect(checkbox).toBeChecked();
  },
};

export const KeyboardAndLabelClick: Story = {
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox');
    await userEvent.tab();
    await expect(input).toHaveFocus();
    await userEvent.tab();
    await expect(input).not.toHaveFocus();
    await userEvent.click(canvas.getByText('Email'));
    await expect(input).toHaveFocus();
  },
};

export const Uncontrolled: Story = {
  args: { children: <Field.Control defaultValue="name" onValueChange={onValueChange} /> },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox'), 's');
    await expect(canvas.getByRole('textbox')).toHaveValue('names');
    await expect(onValueChange).toHaveBeenLastCalledWith('names', expect.anything());
  },
};

export const ControlledByConsumer: Story = {
  render: () => (
    <>
      <Field.Content label="Name">
        <Field.Control value="name" onValueChange={onValueChange} />
      </Field.Content>
      <Field.Content label="Message">
        <Field.TextArea value="text" onValueChange={onValueChange} />
      </Field.Content>
    </>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox', { name: 'Name' }), 's');
    await expect(onValueChange).toHaveBeenLastCalledWith('names', expect.anything());
    await expect(canvas.getByRole('textbox', { name: 'Name' })).toHaveValue('name');

    await userEvent.type(canvas.getByRole('textbox', { name: 'Message' }), 's');
    await expect(onValueChange).toHaveBeenLastCalledWith('texts', expect.anything());
    await expect(canvas.getByRole('textbox', { name: 'Message' })).toHaveValue('text');
  },
};

export const NativeForm: Story = {
  render: () => (
    <form onSubmit={submitValues} className="flex flex-col gap-surface">
      <Field.Content label="Name">
        <Field.Control name="name" />
      </Field.Content>
      <Field.Content label="Message">
        <Field.TextArea name="message" />
      </Field.Content>
      <Field.Content>
        <Checkbox.Content name="terms" value="accepted">
          I accept the terms
        </Checkbox.Content>
      </Field.Content>
      <Checkbox.Content name="news">Send me updates</Checkbox.Content>
      <Button type="submit">Send</Button>
    </form>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox', { name: 'Name' }), 'George');
    await userEvent.type(canvas.getByRole('textbox', { name: 'Message' }), 'Hello');
    await userEvent.click(canvas.getByRole('checkbox', { name: 'I accept the terms' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Send' }));
    await expect(onSubmitValues).toHaveBeenLastCalledWith({ name: 'George', message: 'Hello', terms: 'accepted' });
  },
};

export const MessageFromValidate: Story = {
  args: { label: 'Name', validate: checkNotEmpty, validationMode: 'onBlur', children: <Field.Control defaultValue="A" /> },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox');
    await userEvent.clear(input);
    await userEvent.tab();
    await waitFor(() => expect(input).toHaveAccessibleDescription(`${DESCRIPTION} Enter your name.`));
    await expect(input).toBeInvalid();
  },
};

export const ConsumerProps: Story = {
  render: () => (
    <>
      <Field.Content ref={fieldRef} label="Name" className="gap-4" data-product="example">
        <Field.Control ref={inputRef} className="rounded-none" style={{ letterSpacing: '1px' }} maxLength={5} />
      </Field.Content>
      <Field.Content label="Message" description={DESCRIPTION}>
        <Field.TextArea ref={textAreaRef} className="rounded-none" style={{ letterSpacing: '1px' }} rows={2} aria-describedby="hint" />
      </Field.Content>
      <p id="hint">Use short sentences.</p>
    </>
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Name' });
    await expect(inputRef.current).toBe(input);
    await expect(input).toHaveStyle({ letterSpacing: '1px', borderTopLeftRadius: '0px' });
    await expect(input).toHaveAttribute('maxlength', '5');

    const textArea = canvas.getByRole('textbox', { name: 'Message' });
    await expect(textAreaRef.current).toBe(textArea);
    await expect(textArea).toHaveAccessibleDescription(`Use short sentences. ${DESCRIPTION}`);
    await expect(textArea).toHaveStyle({ letterSpacing: '1px', borderTopLeftRadius: '0px' });
    await expect(textArea).toHaveAttribute('rows', '2');

    await expect(fieldRef.current).toHaveClass('gap-4');
    await expect(fieldRef.current).not.toHaveClass('gap-inline');
    await expect(fieldRef.current).toHaveAttribute('data-product', 'example');
  },
};

export const SingleParts: Story = {
  render: () => (
    <Field.Root invalid>
      <div className="flex justify-between gap-inline">
        <Field.Label>Name</Field.Label>
        <Field.Description>Optional</Field.Description>
      </div>
      <Field.Control />
      <Field.Error match icon={null}>
        Enter your name.
      </Field.Error>
    </Field.Root>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox', { name: 'Name' })).toHaveAccessibleDescription('Optional Enter your name.');
  },
};
