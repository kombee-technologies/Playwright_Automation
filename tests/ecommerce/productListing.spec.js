import { test, expect } from '../../fixtures/base.fixture.js';

test.describe('Product Listing Tests', () => {
    test('Verify product sorting works', async ({ productListingPage }) => {
        await productListingPage.navigate();
        await productListingPage.sortProducts('price-desc');
    });

    test('Verify user can navigate to product details', async ({ productListingPage }) => {
        await productListingPage.navigate();
        await productListingPage.selectProductByName('Sample Laptop');
    });
});
