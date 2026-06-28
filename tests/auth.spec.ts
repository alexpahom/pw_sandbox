import { test, expect } from '@playwright/test';

test.use({ storageState: { cookies: [], origins: [] } });

test('customer can log in with valid credentials', async ({ page }) => {
    const email = process.env.CUSTOMER_EMAIL;
    const password = process.env.CUSTOMER_PASSWORD;
  
    if (!email || !password) {
        throw new Error('CUSTOMER_EMAIL / CUSTOMER_PASSWORD not set in .env');
    }

    await page.goto('/auth/login');
    await page.getByLabel('Email').fill(email);
    await page.getByLabel('Password *', { exact: true }).fill(password);
    await page.getByLabel('Login', { exact: true }).click();
    await expect(page).toHaveURL(/.*account/);
    await expect(page.getByTestId('nav-menu')).toBeVisible();
})
