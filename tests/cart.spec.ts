import { test, expect } from '@playwright/test';

test('user can add product to cart and see updated count', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('product-name').first().click();
    await page.getByRole('button', { name: 'Add to cart' }).click();
    await expect(page.getByTestId('cart-quantity')).toHaveText('1');
})
