import { expect } from '@playwright/test';
import { BasePage } from './base/BasePage';
import { ProductDetailPage } from './ProductDetailPage';

export class HomePage extends BasePage {
    readonly path = '/';
    private readonly title = /Practice Software Testing/;

    private readonly productName = this.page.getByTestId('product-name');
    private readonly inStockProducts = this.page.locator('[data-test^="product-"]')
            .filter({ has: this.page.getByTestId('product-name')})
            .filter({ hasNot: this.page.getByTestId('out-of-stock')});

    private readonly searchInput = this.page.getByLabel('Search');
    private readonly searchButton = this.page.getByRole('button', { name: 'Search'});

    protected async syncElements(): Promise<void> {
        await expect(this.productName.first()).toBeVisible();
    }

    async assertReady(): Promise<this> {
        await expect(this.page).toHaveTitle(this.title);
        await this.syncElements();
        return this;
    }

    async search(query: string): Promise<void> {
        const responsePromise = this.page.waitForResponse(/products.*search|q=/)
        await this.searchInput.fill(query);
        await this.searchButton.click();
        await responsePromise;
    }

    async assertSearchResults(expectedSearchResults: string[]): Promise<void> {
        const productNames = (await this.productName.allTextContents())
                .map(name => name.trim()).sort();
        expect(productNames.length).toBeGreaterThan(0);
        expect(productNames).toEqual(expectedSearchResults.sort());
    }

    async clickProductByIndex(index: number): Promise<void> {
        await this.inStockProducts.nth(index).click();
        await new ProductDetailPage(this.page).assertReady();
    }
}