import { test, expect } from '@playwright/test';

test('user can search for products', async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Search').fill('Pliers');
    await page.getByRole('button', { name: 'Search'}).click();

    const products = page.getByTestId('product-name');
    await expect(products.first()).toBeVisible();  
})