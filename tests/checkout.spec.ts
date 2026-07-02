import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductDetailPage } from '../pages/ProductDetailPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('customer can complete checkout flow', async ({ page }) => {
    const homePage = await new HomePage(page).goto();
    const productDetailPage = new ProductDetailPage(page);
    const checkoutPage = new CheckoutPage(page);

    await homePage.clickProductByIndex(0);
    await productDetailPage.addToCart();
    await expect(productDetailPage.cartQuantity).toHaveText('1');
    const productName = await productDetailPage.getProductName();

    await productDetailPage.clickCartButton();
    await checkoutPage.assertCartContent(productName);
    await checkoutPage.completeCartStep();
    await checkoutPage.completeSignInStep();
    await checkoutPage.completeBillingAddressStep();
    await checkoutPage.completePaymentMethodStep();
    await expect(checkoutPage.paymentSuccessMessage).toBeVisible(); 
})
