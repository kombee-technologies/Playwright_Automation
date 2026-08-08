export class CartPage {
    constructor(page) {
        this.page = page;
        this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
        this.cartItems = page.locator('.cart-item');
    }

    async navigate() {
        await this.page.goto('/cart');
    }

    async clickCheckout() {
        await this.checkoutButton.click();
    }
}
