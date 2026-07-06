import { test as base, expect } from './pages';

type Preconditions = {
    loginUser: void;
    addProductToCart: { productName: string };
}

const test = base.extend<Preconditions>({
    addProductToCart: async ({ productDetailPage, homePage }, use) => {
        await homePage.goto();
        await homePage.clickProductByIndex(0);
        await productDetailPage.addToCart();
        await expect(productDetailPage.cartQuantity).toHaveText('1');
        const productName = await productDetailPage.getProductName();
        await use({ productName });
    }
});

export { expect, test };