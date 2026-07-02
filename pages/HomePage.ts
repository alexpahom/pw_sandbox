import { expect } from '@playwright/test';
import { BasePage } from './base/BasePage';
import { ProductDetailPage } from './ProductDetailPage';

export class HomePage extends BasePage {
    readonly path = '/';
    private readonly title = /Practice Software Testing/;

    private readonly productName = this.page.getByTestId('product-name');
    private readonly searchInput = this.page.getByLabel('Search');
    private readonly searchButton = this.page.getByRole('button', { name: 'Search'});

    protected async syncElements(): Promise<void> {
        await expect(this.productName.first()).toBeVisible();
    }

    async isPageLoaded(): Promise<boolean> {
        return await this.productName.isVisible();
    }

    async assertReady(): Promise<this> {
        await expect(this.page).toHaveTitle(this.title);
        await this.syncElements();
        return this;
    }

    async search(query: string): Promise<void> {
        await this.searchInput.fill(query);
        await this.searchButton.click();
        await this.syncElements(); // or no results placeholder
    }

    async assertSearchResults(query: string): Promise<void> {
        const productNames = await this.productName.allTextContents();
        expect(productNames).toContain(query);
    }

    async clickProductByIndex(index: number): Promise<void> {
        await this.productName.nth(index).click();
        await new ProductDetailPage(this.page).assertReady();
    }
}