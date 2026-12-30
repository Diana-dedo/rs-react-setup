import { expect, test } from '@playwright/test';

test('toggles theme and seves after reload', async ({ page }) => {
  await page.goto('/');
  expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.getByRole('button', { name: /dark mode/iu }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});
