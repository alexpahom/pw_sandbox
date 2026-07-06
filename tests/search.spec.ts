import { ProductsApi } from '../api/ProductsApi';
import { test, expect } from '../fixtures/tests';

test('user can search for products', async ({ homePage, page }) => {
    const query = 'Pliers';
    await homePage.goto();
    const searchResult = await new ProductsApi(page.request).searchProductNames(query);
    
    await homePage.search(query);
    await homePage.assertSearchResults(searchResult); 
})
