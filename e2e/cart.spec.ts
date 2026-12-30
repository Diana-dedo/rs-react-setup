import { expect, test } from '@playwright/test';

test('adds item and keeps cart across navigation and reload', async ({ page }) => {
  await page.goto('/');
  await page
    .getByRole('button', { name: /add to cart/iu })
    .first()
    .click();
  await expect(page.getByRole('heading', { name: 'Cart (1)' })).toBeVisible();
  await page.getByRole('button', { name: 'About' }).click();
  await expect(page.getByRole('heading', { name: 'Cart (1)' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Cart (1)' })).toBeVisible();
});

test('updates item quantity and removes item', async ({ page }) => {
  await page.goto('/');
  await page
    .getByRole('button', { name: /add to cart/iu })
    .first()
    .click();
  await page.getByRole('button', { name: /increase quantity/iu }).click();
  await expect(page.getByRole('heading', { name: 'Cart (2)' })).toBeVisible();
  await page.getByRole('button', { name: /decrease quantity/iu }).click();
  await expect(page.getByRole('heading', { name: 'Cart (1)' })).toBeVisible();
  await page.getByRole('button', { name: /remove/iu }).click();
  await expect(page.getByText('Your cart is empty')).toBeVisible();
});
