export class ProductDetailsPage {
    constructor(page) {
        this.page = page;
        this.addToCartButton = page.getByRole('button', { name: 'Add to Cart' });
        this.quantityInput = page.locator('#quantity');
    }

    async setQuantity(qty) {
        await this.quantityInput.fill(qty.toString());
    }

    async clickAddToCart() {
        await this.addToCartButton.click();
    }
}
