import { test, expect } from '../../fixtures/base.fixture.js';

test.describe('Product Details Tests', () => {
    test('Verify user can add product to cart from details page', async ({ productListingPage, productDetailsPage }) => {
        await productListingPage.navigate();
        await productListingPage.selectProductByName('Sample Laptop');
        await productDetailsPage.setQuantity(2);
        await productDetailsPage.clickAddToCart();
    });
});
