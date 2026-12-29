import { expect, Page, test } from '@playwright/test';
import { blockExternalRequests } from './block-external-requests';

const homeContent = (page: Page) => page.getByText('george boktor', { exact: true });
const menuItem = (page: Page, name: string) => page.getByRole('button', { name, exact: true });

const pages = [
  { path: '/', title: 'George Boktor • Home', content: homeContent },
  {
    path: '/contact',
    title: 'George Boktor • Contact me',
    content: (page: Page) => page.getByRole('button', { name: 'email address' }),
  },
  { path: '/projects', title: 'George Boktor • Projects', content: (page: Page) => page.getByRole('button', { name: 'nomopomo.io' }) },
  // The page draws the resume PDF on a canvas, which has no role or name.
  { path: '/resume', title: 'George Boktor • Resume', content: (page: Page) => page.locator('canvas') },
];

test.beforeEach(async ({ page }) => {
  await blockExternalRequests(page);
});

for (const { path, title, content } of pages) {
  test(`opens ${path} directly`, async ({ page }) => {
    await page.goto(path);

    await expect(page).toHaveTitle(title);
    await expect(content(page)).toBeVisible();
  });
}

test('goes to a page from the menu and closes the menu', async ({ page }) => {
  await page.goto('/');
  await expect(homeContent(page)).toBeVisible();

  await page.keyboard.press('ControlOrMeta+g');
  await expect(menuItem(page, 'home')).toBeVisible();
  await menuItem(page, 'projects').click();

  await expect(page).toHaveURL('/projects');
  await expect(page).toHaveTitle('George Boktor • Projects');
  await expect(page.getByText('my projects', { exact: true })).toBeVisible();
  await expect(menuItem(page, 'home')).toBeHidden();
  await expect(menuItem(page, 'projects')).toBeHidden();
});

test('shows the fallback page for an unknown address and goes back to the home page', async ({ page }) => {
  await page.goto('/no-such-page');

  await expect(page).toHaveTitle('George Boktor • Whoopsie');
  await expect(page.getByText("you've taken a WRONG turn")).toBeVisible();

  await page.getByText('click here to giddy on home').click();

  await expect(page).toHaveURL('/');
  await expect(page).toHaveTitle('George Boktor • Home');
  await expect(homeContent(page)).toBeVisible();
});
