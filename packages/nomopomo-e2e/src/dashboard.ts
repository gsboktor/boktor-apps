import { expect, Page } from '@playwright/test';

/** The accessible name of a board header is the board name and its number of tasks. */
export const boardHeader = (page: Page, board: string, taskCount?: number) =>
  page.getByRole('button', { name: new RegExp(`^${board} ${taskCount ?? '\\d+'}$`) });

const anyBoardHeader = (page: Page) => page.getByRole('button', { name: /^.+ \d+$/ });

const otherBoardHeader = (page: Page, board: string) => page.getByRole('button', { name: new RegExp(`^(?!${board} \\d+$).+ \\d+$`) });

// Boards, tasks and modals have no role or name. Each locator below finds the largest element that contains
// the known content of one of them, but not the content of its neighbors.

export const boardColumn = (page: Page, board: string) =>
  page
    .locator('div')
    .filter({ has: boardHeader(page, board) })
    .filter({ hasNot: otherBoardHeader(page, board) })
    .first();

export const taskCard = (page: Page, taskName: string) =>
  page
    .locator('div')
    .filter({ has: page.getByText(taskName, { exact: true }) })
    .filter({ hasNot: anyBoardHeader(page) })
    .first();

const taskForm = (page: Page) =>
  page
    .locator('div')
    .filter({ has: page.getByPlaceholder('Enter a task name') })
    .filter({ hasNot: anyBoardHeader(page) })
    .first();

/** The header icons have no role. Each icon is next to its visible label. */
const headerIcon = (page: Page, label: string) => page.getByText(label, { exact: true }).locator('xpath=..').locator('svg');

export const openDashboard = async (page: Page) => {
  // The footer loads an image from another website, which must not affect the tests.
  await page.route(
    (url) => url.hostname !== 'localhost',
    (route) => route.abort(),
  );
  await page.goto('/');
  await expect(boardHeader(page, 'Backlog')).toBeVisible();
};

/** The app opens the task form from the icon with the label "Add Board". */
export const createTask = async (page: Page, { name, board }: { name: string; board: string }) => {
  await headerIcon(page, 'Add Board').click();
  const form = taskForm(page);
  await form.getByPlaceholder('Enter a task name').fill(name);
  await form.getByPlaceholder('Enter a task description').fill('Created by an e2e test');
  await form.getByText('Select a board').click();
  await form.getByText(board, { exact: true }).click();
  await form.getByRole('button', { name: 'Get started' }).click();
  await expect(form).toBeHidden();
};

/** The app opens the board form from the icon with the label "Get Help". */
export const createBoard = async (page: Page, name: string) => {
  await headerIcon(page, 'Get Help').click();
  const nameField = page.getByPlaceholder('New board name');
  await nameField.fill(name);
  await page.getByRole('button', { name: 'Add board' }).click();
  await expect(nameField).toBeHidden();
};

export const dragTask = async (page: Page, { name, toBoard }: { name: string; toBoard: string }) => {
  const target = await boardHeader(page, toBoard).boundingBox();
  if (!target) throw new Error(`The board "${toBoard}" is not visible`);

  // The drag handle has no name. The drag library gives it this description for screen readers.
  await taskCard(page, name).locator('[aria-roledescription="sortable"]').hover();
  await page.mouse.down();
  await page.mouse.move(target.x + target.width / 2, target.y + 150, { steps: 20 });
  await page.mouse.up();
};
