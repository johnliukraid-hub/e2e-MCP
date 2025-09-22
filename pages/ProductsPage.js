class ProductsPage {
    constructor(page) {
        this.page = page;
        this.backpackAddButton = '[data-test="add-to-cart-sauce-labs-backpack"]';
        this.cartButton = '.shopping_cart_link';
    }

    async addBackpackToCart() {
        await this.page.click(this.backpackAddButton);
    }

    async openCart() {
        await this.page.click(this.cartButton);
    }
}

module.exports = ProductsPage;