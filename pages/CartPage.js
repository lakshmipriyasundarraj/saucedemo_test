class Cart{
constructor(page){
this.page = page;
this.cartLink = page.locator('[data-test="shopping-cart-badge"]');
this.cartItemsName = page.locator('[data-test="cart-list"] [data-test="inventory-item-name"]');
this.cartItems = page.locator('[data-test="cart-list"] [data-test="inventory-item"]');
this.checkoutButton = page.locator('[data-test="checkout"]');
this.firstNameInput = page.locator('[data-test="firstName"]');
this.lastNameInput = page.locator('[data-test="lastName"]');
this.PostalInput = page.locator('[data-test="postalCode"]');

}
async gotoCart(){
    await this.cartLink.click();
}

async getAllCartNames(){
    return await this.cartItemsName.allTextContents();
}
async removeCartProduct(productname){
const item = this.getCardItem(productname);
await item.getByRole('button', { name: 'Remove' }).click();

}

getCardItem(productname){
   return this.cartItems.filter({has: this.page.getByText(productname, { exact: true })});
}
async getremovecardcount(){
    return await this.cartItems.count();
}




}



export default Cart;