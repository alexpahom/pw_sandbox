import { test } from '../fixtures/tests';
import { requireEnv } from './helpers/env';

test.use({ storageState: { cookies: [], origins: [] } });

test('customer can log in with valid credentials', async ({ loginPage, signUpPage, accountPage }) => {

    await loginPage.goto();
    await loginPage.login(requireEnv('CUSTOMER_EMAIL'), requireEnv('CUSTOMER_PASSWORD'));
    if (await loginPage.isErrorMessageVisible()) {
        await signUpPage.goto();
        const { email, password } = await signUpPage.registerUser();
        await loginPage.login(email, password);
    }
    await accountPage.assertReady();
})
