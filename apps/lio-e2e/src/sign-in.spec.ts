import { expect, Page, test } from '@playwright/test';

const emailField = (page: Page) => page.getByLabel('Email Address');
const passwordField = (page: Page) => page.getByLabel('Password', { exact: true });
const confirmPasswordField = (page: Page) => page.getByLabel('Confirm Password');
const submitButton = (page: Page) => page.getByRole('button', { name: 'Create Account' });
const errorMessages = (page: Page) => page.getByRole('alert');

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Create Account' }).click();
  await expect(emailField(page)).toBeVisible();
});

test('shows an error for each empty field', async ({ page }) => {
  await emailField(page).focus();
  await passwordField(page).focus();
  await confirmPasswordField(page).focus();
  await confirmPasswordField(page).blur();

  await expect(errorMessages(page)).toHaveText([
    'Email is required',
    'Password must be at least 8 characters',
    'Please confirm your password',
  ]);
  await expect(submitButton(page)).toBeDisabled();
});

test('shows an error next to each field with invalid data', async ({ page }) => {
  await emailField(page).fill('not-an-email');
  await passwordField(page).fill('onlylowercase');
  await confirmPasswordField(page).fill('something-else');
  await confirmPasswordField(page).blur();

  await expect(emailField(page)).toHaveAccessibleDescription('Please enter a valid email address');
  await expect(passwordField(page)).toHaveAccessibleDescription(
    'Password must contain uppercase, lowercase, number, and special character',
  );
  await expect(confirmPasswordField(page)).toHaveAccessibleDescription('Passwords do not match');
  await expect(errorMessages(page)).toHaveCount(3);
  await expect(submitButton(page)).toBeDisabled();
});

test('removes the errors and enables the button when the data becomes valid', async ({ page }) => {
  await emailField(page).fill('not-an-email');
  await passwordField(page).fill('short');
  await confirmPasswordField(page).fill('different');
  await confirmPasswordField(page).blur();
  await expect(errorMessages(page)).toHaveCount(3);

  await emailField(page).fill('user@example.com');
  await passwordField(page).fill('Valid-pass1!');
  await confirmPasswordField(page).fill('Valid-pass1!');

  await expect(errorMessages(page)).toHaveCount(0);
  await expect(submitButton(page)).toBeEnabled();
});
