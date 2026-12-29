import { expect, Page, test } from '@playwright/test';
import { blockExternalRequests } from './block-external-requests';

/** Replaces the clipboard, so that the test does not change the clipboard of the computer that runs it. */
const installFakeClipboard = async (page: Page): Promise<string[]> => {
  const copiedTexts: string[] = [];
  await page.exposeFunction('recordCopiedText', (text: string) => {
    copiedTexts.push(text);
  });
  await page.addInitScript(() => {
    Object.defineProperty(navigator.clipboard, 'writeText', { value: Reflect.get(window, 'recordCopiedText') });
  });
  return copiedTexts;
};

/** The copy control has no role or name. It is the icon next to the contact detail. */
const copyControl = (page: Page, detail: string) =>
  page
    .locator('div')
    .filter({ hasText: detail })
    .filter({ has: page.locator('svg') })
    .last()
    .locator('svg');

test('copies a contact detail and shows a toast that disappears', async ({ page }) => {
  await blockExternalRequests(page);
  const copiedTexts = await installFakeClipboard(page);
  await page.goto('/contact');

  await page.getByRole('button', { name: 'email address' }).hover();
  await expect(page.getByText('send me an email')).toBeVisible();
  await copyControl(page, 'gsboktor@gmail.com').click();

  const toast = page.getByText("Copied: ' gsboktor@gmail.com '");
  await expect(toast).toBeVisible();
  expect(copiedTexts).toEqual(['gsboktor@gmail.com']);

  await expect(toast).toBeHidden({ timeout: 10_000 });
});
