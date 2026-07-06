import { test } from '../fixtures/tests';

test('user can search for products', async ({ homePage }) => {
    await homePage.goto();
    await homePage.search('Pliers');
    await homePage.assertSearchResults('Pliers'); 
})