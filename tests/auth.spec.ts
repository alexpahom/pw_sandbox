import { test, expect } from '@playwright/test';
import { requireEnv } from './helpers/env';
import { LoginPage } from '../pages/LoginPage';
import { SignUpPage } from '../pages/SignUpPage';

test.use({ storageState: { cookies: [], origins: [] } });

test('customer can log in with valid credentials', async ({ page }) => {
    const loginPage = await new LoginPage(page).goto();

    await loginPage.login(requireEnv('CUSTOMER_EMAIL'), requireEnv('CUSTOMER_PASSWORD'));
    if (await loginPage.isErrorMessageVisible()) {
        const signUpPage = await new SignUpPage(page).goto();
        const { email, password } = await signUpPage.registerUser();
        await loginPage.login(email, password);
    }
    await expect(page).toHaveURL(/.*account/);
    await expect(page.getByTestId('nav-menu')).toBeVisible();
})
