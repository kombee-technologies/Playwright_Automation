export class ProductListingPage {
    constructor(page) {
        this.page = page;
        this.productCards = page.locator('.product-card');
        this.sortDropdown = page.locator('#sort-dropdown');
    }

    async navigate() {
        await this.page.goto('/products');
    }

    async selectProductByName(name) {
        await this.page.getByRole('link', { name: name }).click();
    }

    async sortProducts(option) {
        await this.sortDropdown.selectOption(option);
    }
}
