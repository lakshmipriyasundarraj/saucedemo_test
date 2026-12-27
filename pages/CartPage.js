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
this.checkoutContinueButton = page.locator('[data-test="continue"]');
this.itemSubToatl = page.locator('[data-test="subtotal-label"]');
this.Tax = page.locator('[data-test="tax-label"]');
this.Total = page.locator('[data-test="total-label"]');
this.finishButton = page.locator('[data-test="finish"]');
this.completeHeader = page.locator('[data-test="complete-header"]');
this.backToHome = page.locator('[data-test="back-to-products"]')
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

async Checkout(){
await this.checkoutButton.click();
}


async fillCheckoutInfo(firstName, lastName,postal ){
await this.firstNameInput.fill(firstName);
await this.lastNameInput.fill(lastName);
await this.PostalInput.fill(postal);
}

async checkoutContinue(){
await this.checkoutContinueButton.click();
}

async getCheckOutSubTotal(){
const text = await this.itemSubToatl.textContent();
return parseFloat(text.replace('Item total: $', ''))
}

async getTax(){
    const text = await this.Tax.textContent();
    return parseFloat(text.replace('Tax: $', ''))
}

async getTotal(){
    const text = await this.Total.textContent();
    return parseFloat(text.replace('Total: $', ''))
} 

async clickFinishButton(){
await this.finishButton.click();
}

async verifyBacktoHome(){
    await this.backToHome.click();

}


}



export default Cart;