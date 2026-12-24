class Inventory {
    constructor(page) {
        this.inventeryItems = page.locator('[data-test="inventory-item"]');
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
        this.sortDropdown = page.locator('[data-test="product-sort-container"]');
        this.itemPrices = page.locator('[data-test="inventory-item-price"]');
    }

    getProductcard(ProductName) {
        return this.inventeryItems
            .filter({ hasText: ProductName })
            .getByRole('button', { name: 'Add to cart' });
    }

    async addToCart(ProductName) {
        const product = this.getProductcard(ProductName);
        await product.click();
    
    }

    async getCartCount() {
        const hasBadge = await this.cartBadge.count();
        if (hasBadge === 0) return 0;
        return parseInt(await this.cartBadge.textContent(), 10);
    }

    async sortBy(optionvalue){
        await this.sortDropdown.selectOption(optionvalue);

    }

    async getAllProductPrices(){
       const priceTexts = await this.itemPrices.allTextContents();
        return priceTexts.map(price => parseFloat(price.replace('$', '')));
    }
}



export default Inventory;