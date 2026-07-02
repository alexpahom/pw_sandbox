import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductDetailPage } from '../pages/ProductDetailPage';

test('user can add product to cart and see updated count', async ({ page }) => {
    const homePage = await new HomePage(page).goto();
    const productDetailPage = new ProductDetailPage(page);

    await homePage.clickProductByIndex(0);
    await productDetailPage.addToCart();
    await expect(productDetailPage.cartQuantity).toHaveText('1');
})
