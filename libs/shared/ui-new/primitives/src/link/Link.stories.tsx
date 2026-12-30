import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { createRef, forwardRef } from 'react';
import type { ComponentPropsWithoutRef, MouseEvent } from 'react';
import { expect, fn } from 'storybook/test';
import { Text } from '../text/Text';
import { Link } from './Link';

type RouterLinkProps = Omit<ComponentPropsWithoutRef<'a'>, 'href'> & { to: string };

/** Has the same props as the link of a router: `to` in place of `href`. */
const RouterLink = forwardRef<HTMLAnchorElement, RouterLinkProps>(function RouterLink({ to, children, ...props }, ref) {
  return (
    <a ref={ref} {...props} href={`#${to}`}>
      {children}
    </a>
  );
});

/** A click must not leave the story, because the test runs in the same page. */
const stayOnPage = (event: MouseEvent): void => event.preventDefault();

const linkRef = createRef<HTMLAnchorElement>();

const meta = {
  title: 'Primitives/Link',
  component: Link,
  args: { href: '#guide', children: 'Read the guide', onClick: fn(stayOnPage) },
} satisfies Meta<typeof Link>;

export default meta;

type Story = StoryObj<typeof meta>;

export const InASentence: Story = {
  render: (args) => (
    <Text width="reading">
      Are you new here? <Link {...args} />. It shows each step, and it explains the words that{' '}
      <Link href="#words">
        the other pages use <ExternalLink aria-hidden />
      </Link>
      .
    </Text>
  ),
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'Read the guide' });
    await expect(getComputedStyle(link).textDecorationLine).toBe('underline');
    await expect(getComputedStyle(link).display).toBe('inline');
  },
};

export const Standalone: Story = {
  args: { isStandalone: true, children: ['Read the guide', <ArrowRight key="icon" aria-hidden />] },
};

export const ShortStandalone: Story = { args: { isStandalone: true, children: 'Go' } };

export const Keyboard: Story = {
  args: { isStandalone: true },
  play: async ({ canvas, userEvent, args }) => {
    const link = canvas.getByRole('link');
    await userEvent.tab();
    await expect(link).toHaveFocus();
    await expect(link).toHaveStyle({ outlineStyle: 'solid' });
    await userEvent.keyboard('{Enter}');
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

export const LinkOfARouter: Story = {
  args: { href: undefined, isStandalone: true, render: <RouterLink to="/guide" /> },
  render: (args) => <Link {...args} ref={linkRef} />,
  play: async ({ canvas, userEvent, args }) => {
    const link = canvas.getByRole('link', { name: 'Read the guide' });
    await expect(linkRef.current).toBe(link);
    await expect(link).toHaveAttribute('href', '#/guide');
    await expect(link).toHaveClass('underline');
    await userEvent.click(link);
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

export const ConsumerProps: Story = {
  args: { isStandalone: true, className: 'text-default no-underline', style: { letterSpacing: '1px' }, 'aria-current': 'page' },
  render: (args) => <Link {...args} ref={linkRef} />,
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { current: 'page' });
    await expect(linkRef.current).toBe(link);
    await expect(link).toHaveClass('text-default', 'no-underline');
    await expect(link).not.toHaveClass('text-accent');
    await expect(link).not.toHaveClass('underline');
    await expect(link).toHaveStyle({ letterSpacing: '1px' });
  },
};
