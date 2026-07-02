import { test as setup, expect } from '@playwright/test';
import path from 'path';
import { LoginPage } from '../pages/LoginPage';
import { requireEnv } from './helpers/env';
import { SignUpPage } from '../pages/SignUpPage';

const customerAuthFile = path.join(__dirname, '../playwright/.auth/customer.json');

setup('authenticate as customer', async ({ page}) => {
    const loginPage = await new LoginPage(page).goto();

    await loginPage.login(requireEnv('CUSTOMER_EMAIL'), requireEnv('CUSTOMER_PASSWORD'));

    if (await loginPage.isErrorMessageVisible()) {
        const signUpPage = await new SignUpPage(page).goto();
        const { email, password } = await signUpPage.registerUser();
        await loginPage.login(email, password);
    }
    await expect(page).toHaveURL(/.*account/);
    await expect(page.getByTestId('nav-menu')).toBeVisible();

    await page.context().storageState({ path: customerAuthFile });
})
