import { test, expect } from '@playwright/test';

test.use({ storageState: { cookies: [], origins: [] } });

test('customer can log in with valid credentials', async ({ page }) => {
    await page.goto('/auth/login');
    await page.getByLabel('Email').fill('customer@practicesoftwaretesting.com');
    await page.getByLabel('Password *', { exact: true }).fill('welcome01');
    await page.getByLabel('Login', { exact: true }).click();
    await expect(page).toHaveURL(/.*account/);
    await expect(page.getByTestId('nav-menu')).toBeVisible();
})
