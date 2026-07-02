import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('user can search for products', async ({ page }) => {
    const homePage = await new HomePage(page).goto();
    await homePage.search('Pliers');
    await homePage.assertSearchResults('Pliers'); 
})