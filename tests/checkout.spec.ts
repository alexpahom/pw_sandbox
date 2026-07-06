import { test, expect } from '../fixtures/tests';

test('customer can complete checkout flow', async ({ productDetailPage, checkoutPage, addProductToCart }) => {
    await productDetailPage.clickCartButton();
    await checkoutPage.assertCartContent(addProductToCart.productName);
    await checkoutPage.completeCartStep();
    await checkoutPage.completeSignInStep();
    await checkoutPage.completeBillingAddressStep();
    await checkoutPage.completePaymentMethodStep();
    await expect(checkoutPage.paymentSuccessMessage).toBeVisible(); 
})
