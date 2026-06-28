import { test, expect } from '@playwright/test';

test('customer can complete checkout flow', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('product-name').first().click();
    await expect(page).toHaveURL(/.*product/);

    await page.getByRole('button', { name: 'Add to cart' }).click();
    await expect(page.getByTestId('cart-quantity')).toHaveText('1');

    await page.getByTestId('nav-cart').click();
    await expect(page).toHaveURL(/.*checkout/);

    await expect(page.getByTestId('product-title')).toBeVisible();
// ассершены на price и кол-вл

    await page.getByTestId('proceed-1').click();
    await expect(page.getByText('you are already logged in')).toBeVisible();

    await page.getByTestId('proceed-2').click();
    await expect(page.getByRole('heading', { name: 'Billing Address' })).toBeVisible();
    await expect(page.getByTestId('country')).toBeEnabled();

    await page.getByTestId('country').selectOption('US');
    await page.getByLabel('Postal code').fill('31905');
    await page.getByLabel('House number').fill('12')
    await page.getByLabel('Street').fill('Zulauf Forest');
    await page.getByLabel('City').fill('South Roadchester');
    await page.getByLabel('State').fill('Alabama');
    await page.getByTestId('proceed-3').click();
    await expect(page.getByText('Payment Method', { exact: true })).toBeVisible();

    await page.getByTestId('payment-method').selectOption('cash-on-delivery');
    
    await page.getByTestId('finish').click();

    await expect(page.getByTestId('payment-success-message')).toBeVisible();

})
