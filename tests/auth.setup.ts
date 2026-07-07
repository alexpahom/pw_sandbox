import { test as setup } from '../fixtures/tests';
import path from 'path';

const customerAuthFile = path.join(__dirname, '../playwright/.auth/customer.json');

setup('authenticate as customer', async ({ loginPage, signUpPage, accountPage, page }) => {
    await signUpPage.goto();
    const { email, password } = await signUpPage.registerUser();
    await loginPage.login(email, password);
    await accountPage.assertReady();

    await page.context().storageState({ path: customerAuthFile });
})
