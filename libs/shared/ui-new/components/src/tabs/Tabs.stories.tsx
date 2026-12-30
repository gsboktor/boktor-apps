import type { Meta, StoryObj } from '@storybook/react-vite';
import { createRef } from 'react';
import { expect, fn, waitFor } from 'storybook/test';
import * as Tabs from './parts';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October'];

const rootRef = createRef<HTMLDivElement>();
const listRef = createRef<HTMLDivElement>();
const tabRef = createRef<HTMLButtonElement>();
const panelRef = createRef<HTMLDivElement>();

const ProjectTabs = (props: Tabs.RootProps) => (
  <Tabs.Root {...props}>
    <Tabs.List aria-label="Project">
      <Tabs.Tab value="overview">Overview</Tabs.Tab>
      <Tabs.Tab value="files">Files</Tabs.Tab>
      <Tabs.Tab value="billing" disabled>
        Billing
      </Tabs.Tab>
      <Tabs.Tab value="members">Members</Tabs.Tab>
    </Tabs.List>
    <Tabs.Panel value="overview">The project has 3 open tasks.</Tabs.Panel>
    <Tabs.Panel value="files">The project has 12 files.</Tabs.Panel>
    <Tabs.Panel value="billing">The project is free.</Tabs.Panel>
    <Tabs.Panel value="members">5 people work on the project.</Tabs.Panel>
  </Tabs.Root>
);

/** WebKit scrolls in whole pixels, but the width of a text has a fraction. */
const SCROLL_ROUNDING = 1;

const expectInside = (element: HTMLElement, container: HTMLElement) =>
  waitFor(async () => {
    const inner = element.getBoundingClientRect();
    const outer = container.getBoundingClientRect();
    await expect(inner.left).toBeGreaterThanOrEqual(outer.left - SCROLL_ROUNDING);
    await expect(inner.right).toBeLessThanOrEqual(outer.right + SCROLL_ROUNDING);
  });

const meta = {
  title: 'Components/Tabs',
  component: ProjectTabs,
  args: { defaultValue: 'overview', onValueChange: fn() },
} satisfies Meta<typeof ProjectTabs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByRole('tabpanel', { name: 'Overview' })).toHaveTextContent('3 open tasks');
    await userEvent.click(canvas.getByRole('tab', { name: 'Files' }));
    await expect(args.onValueChange).toHaveBeenCalledWith('files', expect.anything());
    await expect(canvas.getByRole('tab', { name: 'Files' })).toHaveAttribute('aria-selected', 'true');
    await expect(canvas.getByRole('tabpanel', { name: 'Files' })).toHaveTextContent('12 files');
  },
};

export const Keyboard: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('tab', { name: 'Overview' })).toHaveFocus();

    await userEvent.keyboard('{ArrowRight}{ArrowRight}');
    const billing = canvas.getByRole('tab', { name: 'Billing' });
    await waitFor(() => expect(billing).toHaveFocus());
    await userEvent.keyboard('{Enter}');
    await expect(billing).toHaveAttribute('aria-selected', 'false');

    await userEvent.keyboard('{End}');
    const members = canvas.getByRole('tab', { name: 'Members' });
    await waitFor(() => expect(members).toHaveFocus());
    await userEvent.keyboard('{Enter}');
    await expect(members).toHaveAttribute('aria-selected', 'true');
    await userEvent.tab();
    await expect(canvas.getByRole('tabpanel', { name: 'Members' })).toHaveFocus();
    await userEvent.tab({ shift: true });
    await expect(members).toHaveFocus();
  },
};

export const ControlledByConsumer: Story = {
  args: { value: 'overview' },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('tab', { name: 'Members' }));
    await expect(args.onValueChange).toHaveBeenCalledWith('members', expect.anything());
    await expect(canvas.getByRole('tab', { name: 'Overview' })).toHaveAttribute('aria-selected', 'true');
  },
};

/** The row of tabs scrolls, but the page does not. The row starts at the selected tab, and it follows the keyboard. */
export const ManyTabs: Story = {
  render: () => (
    <Tabs.Root defaultValue="July" className="max-w-80">
      <Tabs.List aria-label="Month">
        {MONTHS.map((month) => (
          <Tabs.Tab key={month} value={month}>
            {month}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {MONTHS.map((month) => (
        <Tabs.Panel key={month} value={month}>
          {`The report of ${month}.`}
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  ),
  play: async ({ canvas, userEvent }) => {
    const list = canvas.getByRole('tablist');
    await expect(list.scrollWidth).toBeGreaterThan(list.clientWidth);
    await expectInside(canvas.getByRole('tab', { name: 'July' }), list);

    await userEvent.tab();
    await userEvent.keyboard('{Home}');
    await expectInside(canvas.getByRole('tab', { name: 'January' }), list);
    await userEvent.keyboard('{End}');
    await expectInside(canvas.getByRole('tab', { name: 'October' }), list);
    await userEvent.keyboard('{Enter}');
    await expect(canvas.getByRole('tabpanel', { name: 'October' })).toBeVisible();
  },
};

/** The line has the position and the width of the selected tab, so the selection is clear without color. */
export const LineUnderSelectedTab: Story = {
  args: { defaultValue: 'files' },
  render: (args) => (
    <Tabs.Root {...args}>
      <Tabs.List aria-label="Project" indicator={<Tabs.Indicator data-testid="line" />}>
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab value="files">Files</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="overview">The project has 3 open tasks.</Tabs.Panel>
      <Tabs.Panel value="files">The project has 12 files.</Tabs.Panel>
    </Tabs.Root>
  ),
  play: async ({ canvas }) => {
    const tab = canvas.getByRole('tab', { name: 'Files' }).getBoundingClientRect();
    await waitFor(async () => {
      const line = canvas.getByTestId('line').getBoundingClientRect();
      await expect(line.left).toBeCloseTo(tab.left, 0);
      await expect(line.width).toBeCloseTo(tab.width, 0);
      await expect(line.height).toBe(2);
    });
  },
};

export const ConsumerProps: Story = {
  render: () => (
    <Tabs.Root ref={rootRef} defaultValue="one" className="text-accent" style={{ letterSpacing: '1px' }} data-product="example">
      <Tabs.List ref={listRef} className="border-strong" aria-label="Example">
        <Tabs.Tab ref={tabRef} value="one" className="rounded-none px-1" style={{ letterSpacing: '2px' }} title="First">
          One
        </Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel ref={panelRef} value="one" className="mt-1" title="Panel">
        Example
      </Tabs.Panel>
    </Tabs.Root>
  ),
  play: async ({ canvas }) => {
    await expect(rootRef.current).toHaveClass('text-accent');
    await expect(rootRef.current).not.toHaveClass('text-default');
    await expect(rootRef.current).toHaveStyle({ letterSpacing: '1px' });
    await expect(rootRef.current).toHaveAttribute('data-product', 'example');
    await expect(listRef.current).toBe(canvas.getByRole('tablist'));
    await expect(listRef.current).toHaveClass('border-strong');

    const tab = canvas.getByRole('tab');
    await expect(tabRef.current).toBe(tab);
    await expect(tab).toHaveClass('rounded-none', 'px-1');
    await expect(tab).not.toHaveClass('rounded-control');
    await expect(tab).toHaveStyle({ letterSpacing: '2px' });
    await expect(tab).toHaveAttribute('title', 'First');

    const panel = canvas.getByRole('tabpanel');
    await expect(panelRef.current).toBe(panel);
    await expect(panel).toHaveClass('mt-1');
    await expect(panel).not.toHaveClass('mt-surface');
    await expect(panel).toHaveAttribute('title', 'Panel');
  },
};
