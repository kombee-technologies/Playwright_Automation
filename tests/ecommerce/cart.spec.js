import { test, expect } from '../../fixtures/base.fixture.js';

test.describe('Cart Tests', () => {
    test('Verify checkout flow is accessible', async ({ cartPage }) => {
        await cartPage.navigate();
        await cartPage.clickCheckout();
    });
});
