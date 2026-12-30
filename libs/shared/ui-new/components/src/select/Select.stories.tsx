import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChevronsUpDown, Star } from 'lucide-react';
import { createRef } from 'react';
import { expect, fn, screen, waitFor } from 'storybook/test';
import * as Field from '../field/parts';
import * as Select from './parts';

const FRUITS = { apple: 'Apple', banana: 'Banana', blueberry: 'Blueberry', cherry: 'Cherry' };
const CITIES = Object.fromEntries(Array.from({ length: 40 }, (_, index) => [`city-${index + 1}`, `City ${index + 1}`]));
const LONG_LABEL = 'A city with a name that is much too long for one line of this list';

const triggerRef = createRef<HTMLButtonElement>();
const popupRef = createRef<HTMLDivElement>();
const itemRef = createRef<HTMLDivElement>();

const FruitOptions = () => (
  <Select.Content>
    <Select.Item value="apple">Apple</Select.Item>
    <Select.Item value="banana">Banana</Select.Item>
    <Select.Item value="blueberry" disabled>
      Blueberry
    </Select.Item>
    <Select.Item value="cherry">Cherry</Select.Item>
  </Select.Content>
);

const FruitSelect = (props: Omit<Select.RootProps<string>, 'items' | 'children'>) => (
  <Select.Root items={FRUITS} {...props}>
    <Select.Trigger aria-label="Fruit" placeholder="Choose a fruit" />
    <FruitOptions />
  </Select.Root>
);

const expectClosed = () => waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());

const findOption = (name: string) => screen.findByRole('option', { name });

const meta = {
  title: 'Components/Select',
  component: FruitSelect,
  args: { onValueChange: fn(), onOpenChange: fn() },
  decorators: (Story) => (
    <div className="flex max-w-sm flex-col gap-surface">
      <Story />
    </div>
  ),
} satisfies Meta<typeof FruitSelect>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Placeholder: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('combobox', { name: 'Fruit' })).toHaveTextContent('Choose a fruit');
  },
};

export const WithValue: Story = {
  args: { defaultValue: 'banana' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('combobox', { name: 'Fruit' })).toHaveTextContent('Banana');
  },
};

/** The selected option is also highlighted, so it keeps the selected color and shows a ring. */
export const Open: Story = {
  args: { defaultOpen: true, defaultValue: 'banana' },
  play: async () => {
    const banana = await findOption('Banana');
    await expect(banana).toHaveAttribute('aria-selected', 'true');
    await expect(await findOption('Apple')).toHaveAttribute('aria-selected', 'false');
    await expect(await findOption('Blueberry')).toHaveAttribute('aria-disabled', 'true');
  },
};

export const LooksLikeTextInput: Story = {
  render: () => (
    <>
      <Field.Control aria-label="Name" placeholder="Choose a name" />
      <FruitSelect />
      <Field.Control aria-label="Second name" defaultValue="Banana" />
      <FruitSelect defaultValue="banana" />
    </>
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Name' });
    const [trigger, triggerWithValue] = canvas.getAllByRole('combobox');
    const { height, fontSize, fontFamily, borderColor, borderRadius, backgroundColor, paddingLeft } = getComputedStyle(input);
    await expect(trigger).toHaveStyle({ height, fontSize, fontFamily, borderColor, borderRadius, backgroundColor, paddingLeft });
    await expect(getComputedStyle(triggerWithValue).color).toBe(getComputedStyle(input).color);
    await expect(getComputedStyle(trigger).color).not.toBe(getComputedStyle(input).color);
  },
};

export const ClickOnOption: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox');
    await userEvent.click(trigger);
    await userEvent.click(await findOption('Cherry'));
    await expect(args.onValueChange).toHaveBeenCalledWith('cherry', expect.anything());
    await expect(trigger).toHaveTextContent('Cherry');
    await expectClosed();
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const Keyboard: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox');
    await userEvent.tab();
    await expect(trigger).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(async () => expect(await findOption('Apple')).toHaveFocus());

    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    await waitFor(async () => expect(await findOption('Blueberry')).toHaveFocus());
    await userEvent.keyboard('{Enter}');
    await expect(args.onValueChange).not.toHaveBeenCalled();

    await userEvent.keyboard('{ArrowDown}{Enter}');
    await expect(trigger).toHaveTextContent('Cherry');
    await expectClosed();
    await waitFor(() => expect(trigger).toHaveFocus());

    await userEvent.keyboard('{Enter}');
    await waitFor(async () => expect(await findOption('Cherry')).toHaveFocus());
    await userEvent.keyboard('{Escape}');
    await expectClosed();
    await waitFor(() => expect(trigger).toHaveFocus());
    await expect(args.onValueChange).toHaveBeenCalledOnce();
  },
};

export const FirstLetters: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox');
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await waitFor(async () => expect(await findOption('Apple')).toHaveFocus());
    await userEvent.keyboard('ch');
    await waitFor(async () => expect(await findOption('Cherry')).toHaveFocus());
    await userEvent.keyboard('{Enter}');
    await expect(trigger).toHaveTextContent('Cherry');
    await expectClosed();
  },
};

/** As in a native select, a letter chooses an option without opening the list. */
export const FirstLettersWhileClosed: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox');
    await userEvent.click(trigger);
    await userEvent.click(await findOption('Banana'));
    await expectClosed();
    await waitFor(() => expect(trigger).toHaveFocus());
    await userEvent.keyboard('c');
    await waitFor(() => expect(trigger).toHaveTextContent('Cherry'));
    await expect(args.onValueChange).toHaveBeenLastCalledWith('cherry', expect.anything());
    await expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  },
};

export const ControlledByConsumer: Story = {
  args: { value: 'apple', open: true },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(await findOption('Cherry'));
    await expect(args.onValueChange).toHaveBeenCalledWith('cherry', expect.anything());
    await expect(args.onOpenChange).toHaveBeenCalledWith(false, expect.anything());
    await waitFor(() => expect(screen.getByRole('listbox')).toBeVisible());
    await expect(await findOption('Apple')).toHaveAttribute('aria-selected', 'true');
    await expect(canvas.getByLabelText('Fruit')).toHaveTextContent('Apple');
  },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'apple' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('combobox')).toBeDisabled();
    await expect(canvas.getByRole('combobox')).not.toHaveFocus();
  },
};

export const Invalid: Story = {
  render: () => (
    <Select.Root items={FRUITS}>
      <Select.Trigger aria-label="Fruit" aria-invalid placeholder="Choose a fruit" />
      <FruitOptions />
    </Select.Root>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('combobox', { name: 'Fruit' })).toBeInvalid();
  },
};

export const Groups: Story = {
  render: () => (
    <Select.Root defaultOpen defaultValue="carrot" items={{ apple: 'Apple', banana: 'Banana', carrot: 'Carrot', leek: 'Leek' }}>
      <Select.Trigger aria-label="Food" />
      <Select.Content>
        <Select.Group>
          <Select.GroupLabel>Fruits</Select.GroupLabel>
          <Select.Item value="apple">Apple</Select.Item>
          <Select.Item value="banana">Banana</Select.Item>
        </Select.Group>
        <Select.Separator />
        <Select.Group>
          <Select.GroupLabel>Vegetables</Select.GroupLabel>
          <Select.Item value="carrot">Carrot</Select.Item>
          <Select.Item value="leek">Leek</Select.Item>
        </Select.Group>
      </Select.Content>
    </Select.Root>
  ),
  play: async () => {
    await expect(await screen.findByRole('group', { name: 'Fruits' })).toBeVisible();
    await expect(screen.getByRole('group', { name: 'Vegetables' })).toContainElement(await findOption('Carrot'));
  },
};

export const LongList: Story = {
  render: () => (
    <Select.Root items={{ ...CITIES, long: LONG_LABEL }} defaultValue="long">
      <Select.Trigger aria-label="City" />
      <Select.Content>
        {Object.entries(CITIES).map(([value, label]) => (
          <Select.Item key={value} value={value}>
            {label}
          </Select.Item>
        ))}
        <Select.Item value="long">{LONG_LABEL}</Select.Item>
      </Select.Content>
    </Select.Root>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox');
    const { height } = trigger.getBoundingClientRect();
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    const lastOption = await findOption(LONG_LABEL);
    await waitFor(() => expect(lastOption).toHaveFocus());
    await waitFor(() => expect(lastOption.getBoundingClientRect().bottom).toBeLessThanOrEqual(window.innerHeight));

    await userEvent.keyboard('{Home}');
    const firstOption = await findOption('City 1');
    await waitFor(() => expect(firstOption).toHaveFocus());
    await waitFor(() => expect(firstOption.getBoundingClientRect().top).toBeGreaterThanOrEqual(0));
    await userEvent.keyboard('{Enter}');
    await expect(trigger).toHaveTextContent('City 1');
    await expectClosed();
    await expect(trigger.getBoundingClientRect().height).toBe(height);
  },
};

export const SeveralValues: Story = {
  render: () => (
    <Select.Root multiple items={FRUITS} defaultValue={['apple']}>
      <Select.Trigger aria-label="Fruits" placeholder="Choose fruits" />
      <FruitOptions />
    </Select.Root>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: 'Fruits' });
    await userEvent.click(trigger);
    await userEvent.click(await findOption('Cherry'));
    await expect(trigger).toHaveTextContent('Apple, Cherry');
    await waitFor(() => expect(screen.getByRole('listbox')).toBeVisible());
  },
};

/** The list needs space at the sides, because it ignores `align` at the edge of the screen. */
export const ConsumerProps: Story = {
  decorators: [
    (Story) => (
      <div className="px-4">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <Select.Root defaultOpen defaultValue="a">
      <Select.Trigger
        ref={triggerRef}
        aria-label="Grade"
        className="rounded-none"
        style={{ letterSpacing: '1px' }}
        title="Trigger"
        icon={<ChevronsUpDown aria-hidden data-testid="trigger-icon" />}
      >
        <Select.Value>{(value) => `Grade ${value}`}</Select.Value>
      </Select.Trigger>
      <Select.Content ref={popupRef} align="end" className="rounded-none" style={{ letterSpacing: '1px' }} data-product="example">
        <Select.Item
          ref={itemRef}
          value="a"
          className="rounded-none"
          style={{ letterSpacing: '2px' }}
          title="Item"
          selectedIcon={<Star aria-hidden data-testid="selected-icon" />}
        >
          A
        </Select.Item>
      </Select.Content>
    </Select.Root>
  ),
  play: async ({ canvas }) => {
    const listbox = await screen.findByRole('listbox');
    await expect(popupRef.current).toBe(listbox);
    await expect(listbox).toHaveClass('rounded-none');
    await expect(listbox).not.toHaveClass('rounded-surface');
    await expect(listbox).toHaveStyle({ letterSpacing: '1px' });
    await expect(listbox).toHaveAttribute('data-product', 'example');
    await waitFor(() => expect(listbox).toHaveAttribute('data-align', 'end'));

    const trigger = canvas.getByLabelText('Grade');
    await expect(triggerRef.current).toBe(trigger);
    await expect(trigger).toHaveTextContent('Grade a');
    await expect(trigger).toHaveStyle({ letterSpacing: '1px', borderTopLeftRadius: '0px' });
    await expect(trigger).toHaveAttribute('title', 'Trigger');
    await expect(screen.getByTestId('trigger-icon')).toBeVisible();

    const option = await findOption('A');
    await expect(itemRef.current).toBe(option);
    await expect(option).toHaveStyle({ letterSpacing: '2px', borderTopLeftRadius: '0px' });
    await expect(option).toHaveAttribute('title', 'Item');
    await expect(screen.getByTestId('selected-icon')).toBeVisible();
  },
};
