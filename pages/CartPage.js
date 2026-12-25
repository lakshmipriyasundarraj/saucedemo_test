class Cart{
constructor(page){
this.page = page;
this.cartLink = page.locator('[data-test="shopping-cart-badge"]');
this.cartItemsName = page.locator('[data-test="cart-list"] [data-test="inventory-item-name"]');
this.removeCart = page.

}
async gotoCart(){
    await this.cartLink.click();
}

async getAllCartItems(){
    return await this.cartItemsName.allTextContents();
}
async removeCartProduc(){

}

}

export default Cart;