//@ts-check
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage').default;
const { default: Inventory } = require('../pages/Inventory');
const Cart = require('../pages/CartPage').default;
const { standardUser } = require('../data/user');
const { urls, texts, CheckoutData } = require('../data/constant');


test.beforeEach(async ({ page }) => {
const loginPage = new LoginPage(page);
await loginPage.open();
await loginPage.login(standardUser.username, standardUser.password);
await expect(page).toHaveURL(urls.inventoryUrl);
});


test('added products should be displayed in the cart', async({ page }) => {
const inventory = new Inventory(page);
await inventory.addToCart(texts.sauceLabsBackpack);
await inventory.addToCart(texts.sauceLabsBikeLight);
const cart = new Cart(page);
await cart.gotoCart();
await expect(page).toHaveURL(urls.cartUrl);
await expect(cart.cartItemsName).toHaveCount(2);
const cartItemName = await cart.getAllCartNames();
expect(cartItemName).toEqual([texts.sauceLabsBackpack, texts.sauceLabsBikeLight]);
})

test('remove product from cart', async({ page }) => {
const inventory = new Inventory(page);
await inventory.addToCart(texts.sauceLabsBackpack);
await inventory.addToCart(texts.sauceLabsBikeLight);
const cart = new Cart(page);
await cart.gotoCart();
await cart.removeCartProduct(texts.sauceLabsBackpack);
const removecardcount = await cart.getremovecardcount()
expect(removecardcount).toBe(1)
const remainingCartItems = await cart.getAllCartNames();
expect(remainingCartItems).toEqual([texts.sauceLabsBikeLight])

})

