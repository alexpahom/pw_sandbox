import { expect } from '@playwright/test';
import { BasePage } from './base/BasePage';
import { CheckoutPage } from './CheckoutPage';

export class ProductDetailPage extends BasePage {
    readonly path = '/product';

    protected get urlPattern(): RegExp {
        return /\/product\/[\w-]+/;
    }

    private readonly addToCartButton = this.page.getByRole('button', { name: 'Add to cart' });
    readonly cartQuantity = this.page.getByTestId('cart-quantity');
    private readonly cartButton = this.page.getByTestId('nav-cart');
    private readonly productName = this.page.getByTestId('product-name');


    protected async syncElements(): Promise<void> {
        await expect(this.page).toHaveURL(this.urlPattern);
    }

    async addToCart(): Promise<void> {
        await this.addToCartButton.click();
    }

    async getProductName(): Promise<string> {
        return (await this.productName.textContent()) ?? '';
    }

    async clickCartButton(): Promise<void> {
        await this.cartButton.click();
        await new CheckoutPage(this.page).assertReady();
    }

}