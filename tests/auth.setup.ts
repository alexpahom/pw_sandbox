import { test as setup, expect } from '@playwright/test';
import path from 'path';

const customerAuthFile = path.join(__dirname, '../playwright/.auth/customer.json');

setup('authenticate as customer', async ({ page}) => {
    await page.goto('/auth/login');
    await page.getByLabel('Email').fill('customer@practicesoftwaretesting.com');
    await page.getByLabel('Password *', { exact: true }).fill('welcome01');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/.*account/);
    await expect(page.getByTestId('nav-menu')).toBeVisible();

    await page.context().storageState({ path: customerAuthFile });
})
