import { test, expect } from '@playwright/test';

test('home page loads with product catalog', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Practice Software Testing/);
    await expect(page.getByTestId('product-name').first()).toBeVisible();
})