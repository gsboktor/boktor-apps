import { expect, test } from '@playwright/test';
import { boardColumn, boardHeader, createBoard, createTask, dragTask, openDashboard, taskCard } from './dashboard';

test.beforeEach(async ({ page }) => {
  await openDashboard(page);
});

test('keeps a new task on the board that the user moved it to', async ({ page }) => {
  const name = 'Write the release notes';

  await createTask(page, { name, board: 'Active' });
  await expect(boardColumn(page, 'Active').getByText(name)).toBeVisible();
  await expect(boardHeader(page, 'Active', 1)).toBeVisible();

  await dragTask(page, { name, toBoard: 'Done' });
  await expect(boardColumn(page, 'Done').getByText(name)).toBeVisible();
  await expect(boardHeader(page, 'Done', 1)).toBeVisible();
  await expect(boardHeader(page, 'Active', 0)).toBeVisible();

  await page.reload();
  await expect(boardColumn(page, 'Done').getByText(name)).toBeVisible();
  await expect(boardHeader(page, 'Active', 0)).toBeVisible();
});

test('creates a board that can hold tasks', async ({ page }) => {
  await createBoard(page, 'Review');
  await expect(boardHeader(page, 'Review', 0)).toBeVisible();

  await createTask(page, { name: 'Read the pull request', board: 'Review' });
  await expect(boardColumn(page, 'Review').getByText('Read the pull request')).toBeVisible();

  await page.reload();
  await expect(boardHeader(page, 'Review', 1)).toBeVisible();
});

test('deletes a task and keeps the other tasks', async ({ page }) => {
  await createTask(page, { name: 'Keep this task', board: 'Active' });
  await createTask(page, { name: 'Delete this task', board: 'Active' });
  await expect(boardHeader(page, 'Active', 2)).toBeVisible();

  // The delete control is the first button on the card. It has no name, but it shows a tooltip.
  const card = taskCard(page, 'Delete this task');
  const deleteButton = card.getByRole('button').first();
  await deleteButton.hover();
  await expect(card.getByText('Remove task')).toBeVisible();
  await deleteButton.click();

  await expect(page.getByText('Delete this task')).toBeHidden();
  await expect(boardHeader(page, 'Active', 1)).toBeVisible();

  await page.reload();
  await expect(boardColumn(page, 'Active').getByText('Keep this task')).toBeVisible();
  await expect(page.getByText('Delete this task')).toBeHidden();
});
