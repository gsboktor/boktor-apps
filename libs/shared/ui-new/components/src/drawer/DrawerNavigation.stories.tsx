import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@boktor-apps/shared/ui-new/primitives';
import { tv } from '@boktor-apps/shared/ui-new/tokens';
import { ChevronRight, Menu } from 'lucide-react';
import { useCallback, useState } from 'react';
import type { MouseEvent } from 'react';
import { expect, screen, waitFor } from 'storybook/test';
import * as Drawer from './parts';

const PAGES = [
  'Introduction',
  'Installation',
  'Project structure',
  'Configuration',
  'Themes',
  'Tokens',
  'Buttons',
  'Dialogs',
  'Drawers',
  'Forms',
  'Lists',
  'Tables',
  'Accessibility',
  'Tests',
  'Releases',
];

const MENU_BUTTON = <Button variant="ghost" size="icon" />;

const linkStyles = tv({
  base: [
    'flex min-h-control items-center justify-between rounded-control px-3 text-label hover:bg-highlight pointer-coarse:min-h-[44px]',
    'focus-visible:focus-ring aria-[current=page]:bg-selected aria-[current=page]:font-medium aria-[current=page]:text-on-selected',
    '[&_svg]:size-icon [&_svg]:shrink-0 [&_svg]:stroke-icon',
  ],
});

type NavigationDrawer = {
  isOpen: boolean;
  currentPage: string;
  changeOpen: (isOpen: boolean) => void;
  selectPage: (event: MouseEvent<HTMLAnchorElement>) => void;
};

const useNavigationDrawer = (): NavigationDrawer => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('Installation');

  const selectPage = useCallback((event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setCurrentPage(event.currentTarget.textContent ?? '');
    setIsOpen(false);
  }, []);

  return { isOpen, currentPage, changeOpen: setIsOpen, selectPage };
};

const DocumentationPage = () => {
  const { isOpen, currentPage, changeOpen, selectPage } = useNavigationDrawer();

  return (
    <>
      <header className="flex items-center gap-inline border-b border-default pb-2">
        <Drawer.Root side="left" open={isOpen} onOpenChange={changeOpen}>
          <Drawer.Trigger render={MENU_BUTTON} aria-label="Open the menu">
            <Menu aria-hidden />
          </Drawer.Trigger>
          <Drawer.Content closeLabel="Close the menu">
            <Drawer.Title>Documentation</Drawer.Title>
            <Drawer.Body render={<nav aria-label="Pages" />}>
              <ul className="-mx-3 grid gap-1">
                {PAGES.map((page) => (
                  <li key={page}>
                    <a
                      href="#page"
                      className={linkStyles()}
                      aria-current={page === currentPage ? 'page' : undefined}
                      onClick={selectPage}
                    >
                      {page}
                      {page === currentPage && <ChevronRight aria-hidden />}
                    </a>
                  </li>
                ))}
              </ul>
            </Drawer.Body>
          </Drawer.Content>
        </Drawer.Root>
        <span className="text-label font-medium">Documentation</span>
      </header>
      <main className="mt-6">
        <h1 className="font-heading text-heading font-prominent tracking-heading">{currentPage}</h1>
        <p className="mt-inline min-h-dvh text-body text-muted">
          The page behind the drawer does not move when the list of pages scrolls.
        </p>
      </main>
    </>
  );
};

const meta = {
  title: 'Components/Drawer/Navigation',
  component: DocumentationPage,
  globals: { viewport: { value: 'smallPhone', isRotated: false } },
} satisfies Meta<typeof DocumentationPage>;

export default meta;

export const Navigation: StoryObj<typeof meta> = {
  play: async ({ canvas, userEvent }) => {
    const menuButton = canvas.getByRole('button', { name: 'Open the menu' });
    await userEvent.click(menuButton);
    const drawer = await screen.findByRole('dialog', { name: 'Documentation' });
    await waitFor(() => expect(drawer).toHaveFocus());
    await expect(screen.getByRole('link', { name: 'Installation' })).toHaveAttribute('aria-current', 'page');

    screen.getByRole('link', { name: 'Releases' }).scrollIntoView();
    await expect(window.scrollY).toBe(0);
    await userEvent.click(screen.getByRole('link', { name: 'Themes' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await waitFor(() => expect(menuButton).toHaveFocus());
    await expect(canvas.getByRole('heading', { name: 'Themes' })).toBeVisible();
  },
};
