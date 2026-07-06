import { APIRequestContext } from "@playwright/test";
import { expect } from "../fixtures/tests";

export class ProductsApi {
    constructor(private request: APIRequestContext) {}

    async searchProductNames(query: string): Promise<string[]> {
        const response = await this.request.get('https://api.practicesoftwaretesting.com/products/search', { params: { q: query } });
        expect(response.status()).toBe(200);

        const { data } = await response.json();
        return data.map((p: { name: string }) => p.name);
    }
}
