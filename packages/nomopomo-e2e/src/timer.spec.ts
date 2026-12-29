import { expect, Page, test } from '@playwright/test';
import { openDashboard } from './dashboard';

const INSTALL_TIME = new Date('2026-01-05T09:00:00');
const PAUSE_TIME = new Date('2026-01-05T09:01:00');

// The timer controls have no role or name. The start and pause icons contain a title.
const startControl = (page: Page) => page.locator('svg', { hasText: 'Start Nomopomo Timer' });
const pauseControl = (page: Page) => page.locator('svg', { hasText: 'pause' });
/** The reset icon has no title. It is the icon before the start or pause icon. */
const resetControl = (page: Page) => startControl(page).or(pauseControl(page)).locator('xpath=preceding::*[name()="svg"][1]');

const timer = (page: Page, time: string) => page.getByText(time, { exact: true });

test.beforeEach(async ({ page }) => {
  // Pause the clock before the page loads. If the clock already runs in the page, Playwright can move the time back after the pause.
  await page.clock.install({ time: INSTALL_TIME });
  await page.clock.pauseAt(PAUSE_TIME);
  await openDashboard(page);
});

// fastForward fires one timer tick with the full elapsed time. runFor fires a tick for each second without waiting for the app to
// render, and the app then loses ticks.

test('starts, pauses and resets', async ({ page }) => {
  await expect(timer(page, '25:00')).toBeVisible();
  await expect(page).toHaveTitle(/Paused/);

  await startControl(page).click();
  await expect(page).toHaveTitle('⏱️ 25:00 • Nomopomo.io');
  await page.clock.fastForward('00:10');
  await expect(timer(page, '24:50')).toBeVisible();

  await pauseControl(page).click();
  await expect(page).toHaveTitle(/Paused/);
  await page.clock.fastForward('00:10');
  await startControl(page).click();
  await expect(page).toHaveTitle('⏱️ 24:50 • Nomopomo.io');

  await resetControl(page).click();
  await expect(timer(page, '25:00')).toBeVisible();
  await expect(page).toHaveTitle(/Paused/);
});

test('changes from work mode to break mode when the time ends', async ({ page }) => {
  await startControl(page).click();
  await expect(page).toHaveTitle('⏱️ 25:00 • Nomopomo.io');
  await page.clock.fastForward('24:59');
  await expect(page).toHaveTitle('⏱️ 00:01 • Nomopomo.io');

  await page.clock.fastForward('00:02');

  await expect(page).toHaveTitle('🏖️ 01:00 • Nomopomo.io');
  await expect(timer(page, '01:00')).toBeVisible();
});
