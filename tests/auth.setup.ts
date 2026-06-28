import { test as setup, expect } from '@playwright/test';
import path from 'path';

const customerAuthFile = path.join(__dirname, '../playwright/.auth/customer.json');

setup('authenticate as customer', async ({ page}) => {
    const email = process.env.CUSTOMER_EMAIL;
    const password = process.env.CUSTOMER_PASSWORD;
  
    if (!email || !password) {
        throw new Error('CUSTOMER_EMAIL / CUSTOMER_PASSWORD not set in .env');
    }
    
    await page.goto('/auth/login');
    await page.getByLabel('Email').fill(email);
    await page.getByLabel('Password *', { exact: true }).fill(password);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/.*account/);
    await expect(page.getByTestId('nav-menu')).toBeVisible();

    await page.context().storageState({ path: customerAuthFile });
})
