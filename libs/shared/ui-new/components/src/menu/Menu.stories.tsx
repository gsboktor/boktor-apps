import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@boktor-apps/shared/ui-new/primitives';
import { ChevronDown, Copy, Ellipsis, Pencil, Star, Trash2 } from 'lucide-react';
import { createRef } from 'react';
import { expect, fn, screen, waitFor } from 'storybook/test';
import * as Menu from './parts';

const CITIES = Array.from({ length: 40 }, (_, index) => `City ${index + 1}`);

const popupRef = createRef<HTMLDivElement>();
const itemRef = createRef<HTMLDivElement>();

const onRename = fn();
const onMove = fn();
const onFavoritesChange = fn();

const DocumentMenu = ({ open, defaultOpen, onOpenChange }: Pick<Menu.RootProps, 'open' | 'defaultOpen' | 'onOpenChange'>) => (
  <Menu.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
    <Menu.Trigger>
      Document
      <ChevronDown aria-hidden />
    </Menu.Trigger>
    <Menu.Content>
      <Menu.Item onClick={onRename}>
        <Pencil aria-hidden />
        Rename
      </Menu.Item>
      <Menu.Item>
        <Copy aria-hidden />
        Duplicate
      </Menu.Item>
      <Menu.Item disabled onClick={onMove}>
        Move to a folder
      </Menu.Item>
      <Menu.Separator />
      <Menu.Item variant="danger">
        <Trash2 aria-hidden />
        Delete
      </Menu.Item>
    </Menu.Content>
  </Menu.Root>
);

const ViewMenu = () => (
  <Menu.Root defaultOpen>
    <Menu.Trigger>View</Menu.Trigger>
    <Menu.Content>
      <Menu.Group>
        <Menu.GroupLabel>Show</Menu.GroupLabel>
        <Menu.CheckboxItem defaultChecked>Toolbar</Menu.CheckboxItem>
        <Menu.CheckboxItem>Page numbers</Menu.CheckboxItem>
      </Menu.Group>
      <Menu.Separator />
      <Menu.RadioGroup defaultValue="name">
        <Menu.GroupLabel>Sort by</Menu.GroupLabel>
        <Menu.RadioItem value="name">Name</Menu.RadioItem>
        <Menu.RadioItem value="date">Date</Menu.RadioItem>
      </Menu.RadioGroup>
    </Menu.Content>
  </Menu.Root>
);

const expectClosed = () => waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());

const meta = {
  title: 'Components/Menu',
  component: DocumentMenu,
  args: { onOpenChange: fn() },
  beforeEach: () => {
    onRename.mockClear();
    onMove.mockClear();
    onFavoritesChange.mockClear();
  },
} satisfies Meta<typeof DocumentMenu>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Closed: Story = {};

export const Open: Story = {
  args: { defaultOpen: true },
  play: async () => {
    await expect(await screen.findByRole('menu', { name: 'Document' })).toBeVisible();
  },
};

export const ClickOnItem: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Document' }));
    await userEvent.click(await screen.findByRole('menuitem', { name: 'Rename' }));
    await expect(onRename).toHaveBeenCalledOnce();
    await expectClosed();
  },
};

export const Keyboard: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Document' });
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(screen.getByRole('menuitem', { name: 'Rename' })).toHaveFocus());

    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    const disabledItem = screen.getByRole('menuitem', { name: 'Move to a folder' });
    await waitFor(() => expect(disabledItem).toHaveFocus());
    await expect(disabledItem).toHaveAttribute('aria-disabled', 'true');
    await userEvent.keyboard('{Enter}');
    await expect(onMove).not.toHaveBeenCalled();

    await userEvent.keyboard('{End}');
    await waitFor(() => expect(screen.getByRole('menuitem', { name: 'Delete' })).toHaveFocus());
    await userEvent.keyboard('{Escape}');
    await expectClosed();
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const ControlledByConsumer: Story = {
  args: { open: true },
  play: async ({ args, userEvent }) => {
    await screen.findByRole('menu');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(args.onOpenChange).toHaveBeenCalledWith(false, expect.anything()));
    await expect(screen.getByRole('menu')).toBeVisible();
  },
};

/** The last step leaves an item that is chosen and highlighted: it keeps the selected color and shows a ring. */
export const CheckboxAndRadioItems: Story = {
  render: () => <ViewMenu />,
  play: async ({ userEvent }) => {
    await expect(await screen.findByRole('group', { name: 'Sort by' })).toBeVisible();
    const pageNumbers = screen.getByRole('menuitemcheckbox', { name: 'Page numbers' });
    await userEvent.click(pageNumbers);
    await expect(pageNumbers).toBeChecked();
    const toolbar = screen.getByRole('menuitemcheckbox', { name: 'Toolbar' });
    await expect(toolbar).toBeChecked();

    const date = screen.getByRole('menuitemradio', { name: 'Date' });
    await userEvent.click(date);
    await expect(date).toBeChecked();
    await expect(screen.getByRole('menuitemradio', { name: 'Name' })).not.toBeChecked();
    await waitFor(() => expect(date).toHaveStyle({ outlineStyle: 'solid', outlineOffset: '-2px' }));
    const { backgroundColor, color, outlineColor } = getComputedStyle(date);
    await expect(backgroundColor).toBe(getComputedStyle(toolbar).backgroundColor);
    await expect(outlineColor).toBe(color);
  },
};

export const ControlledItems: Story = {
  render: () => (
    <Menu.Root defaultOpen>
      <Menu.Trigger>View</Menu.Trigger>
      <Menu.Content>
        <Menu.CheckboxItem checked onCheckedChange={onFavoritesChange} checkedIcon={<Star aria-hidden data-testid="star" />}>
          Favorites
        </Menu.CheckboxItem>
      </Menu.Content>
    </Menu.Root>
  ),
  play: async ({ userEvent }) => {
    const favorites = await screen.findByRole('menuitemcheckbox', { name: 'Favorites' });
    await userEvent.click(favorites);
    await expect(onFavoritesChange).toHaveBeenCalledWith(false, expect.anything());
    await expect(favorites).toBeChecked();
    await expect(screen.getByTestId('star')).toBeVisible();
  },
};

export const LongList: Story = {
  render: () => (
    <Menu.Root>
      <Menu.Trigger>City</Menu.Trigger>
      <Menu.Content>
        <Menu.Item>A city with a name that is much too long for one line of this menu</Menu.Item>
        {CITIES.map((city) => (
          <Menu.Item key={city}>{city}</Menu.Item>
        ))}
      </Menu.Content>
    </Menu.Root>
  ),
  play: async ({ userEvent }) => {
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    const menu = await screen.findByRole('menu');
    await waitFor(() => expect(screen.getByRole('menuitem', { name: /^A city/ })).toHaveFocus());
    await waitFor(() => expect(menu.getBoundingClientRect().bottom).toBeLessThanOrEqual(window.innerHeight));
    await userEvent.keyboard('{End}');
    const lastItem = screen.getByRole('menuitem', { name: 'City 40' });
    await waitFor(() => expect(lastItem).toHaveFocus());
    await waitFor(() => expect(lastItem.getBoundingClientRect().bottom).toBeLessThanOrEqual(window.innerHeight));
  },
};

/** The trigger is on the right side, because the menu ignores `align` when there is no space. */
export const ConsumerProps: Story = {
  decorators: [
    (Story) => (
      <div className="flex justify-end">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <Menu.Root defaultOpen>
      <Menu.Trigger render={<Button variant="ghost" size="icon" aria-label="More actions" />}>
        <Ellipsis aria-hidden />
      </Menu.Trigger>
      <Menu.Content ref={popupRef} align="end" className="rounded-none" style={{ letterSpacing: '1px' }} data-product="example">
        <Menu.Item ref={itemRef} className="text-accent" style={{ letterSpacing: '2px' }} title="Example">
          Archive
        </Menu.Item>
      </Menu.Content>
    </Menu.Root>
  ),
  play: async () => {
    const menu = await screen.findByRole('menu', { name: 'More actions' });
    await expect(popupRef.current).toBe(menu);
    await expect(menu).toHaveClass('rounded-none');
    await expect(menu).not.toHaveClass('rounded-surface');
    await expect(menu).toHaveStyle({ letterSpacing: '1px' });
    await expect(menu).toHaveAttribute('data-product', 'example');
    await expect(menu).toHaveAttribute('data-align', 'end');

    const item = screen.getByRole('menuitem', { name: 'Archive' });
    await expect(itemRef.current).toBe(item);
    await expect(item).toHaveClass('text-accent');
    await expect(item).toHaveStyle({ letterSpacing: '2px' });
    await expect(item).toHaveAttribute('title', 'Example');
  },
};
