import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SignUpPage } from '../pages/SignUpPage';
import { LoginPage } from '../pages/LoginPage';
import { ProductDetailPage } from '../pages/ProductDetailPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { AccountPage } from '../pages/AccountPage';

const CONSOLE_ERROR_ALLOW_LIST = [
    /users\/me.*401/,
    /postcode-lookup.*422/,
    /message.*Unauthorized/i,
];

type Pages = {
    homePage: HomePage;
    loginPage: LoginPage;
    signUpPage: SignUpPage;
    productDetailPage: ProductDetailPage;
    checkoutPage: CheckoutPage;
    accountPage: AccountPage;
}

const test = base.extend<Pages>({
    // page: async ({ page }, use) => {
    //     const errors: string[] = [];

    //     page.on('console', msg => {
    //         if (msg.type() !== 'error') return;
    //         const text = msg.text();
    //         if (CONSOLE_ERROR_ALLOW_LIST.some(pattern => pattern.test(text))) return;
    //         errors.push(text);
    //     });
    //     await use(page);
    //     expect(errors, `Browser console errors: ${errors.join('\n')}`).toEqual([]);
    // },
    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    signUpPage: async ({ page }, use) => {
        await use(new SignUpPage(page));
    },
    productDetailPage: async ({ page }, use) => {
        await use(new ProductDetailPage(page));
    },
    checkoutPage: async ({ page }, use) => {
        await use(new CheckoutPage(page));
    },
    accountPage: async ({ page }, use) => {
        await use(new AccountPage(page));
    },
});

export { expect, test };
