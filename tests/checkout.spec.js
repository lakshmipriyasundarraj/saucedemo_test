const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage').default;
const { default: Inventory } = require('../pages/Inventory');
const Cart = require('../pages/CartPage').default;
const { standardUser } = require('../data/user');
const { urls, texts, CheckoutData } = require('../data/constant');
const CheckOut = require('../pages/CheckOutPage').default;


test.beforeEach(async ({ page }) => {
const loginPage = new LoginPage(page);
await loginPage.open();
await loginPage.login(standardUser.username, standardUser.password);
await expect(page).toHaveURL(urls.inventoryUrl);
});


test('product checkout with correct info', async({page})=>{
    const inventory = new Inventory(page);
    await inventory.addToCart(texts.sauceLabsBackpack);
    await inventory.addToCart(texts.sauceLabsBikeLight);

    const cart = new Cart(page);
    await cart.gotoCart();
    const checkout = new CheckOut(page);
    await checkout.Checkout();
    await checkout.fillCheckoutInfo(
        CheckoutData.FirstName,
        CheckoutData.LastName,
        CheckoutData.PostalCode
    );
    await checkout.checkoutContinue();
    await expect(page).toHaveURL(urls.CheckoutPage);

    const subtotal = await checkout.getCheckOutSubTotal();
    const tax = await checkout.getTax();
    const total = await checkout.getTotal();
    expect(total).toBeCloseTo(subtotal + tax, 2);

    await checkout.clickFinishButton();
    await expect(page).toHaveURL(urls.ThankyouPage);
    await expect(checkout.completeHeader).toHaveText('Thank you for your order!');
    await checkout.verifyBacktoHome();
    await expect(page).toHaveURL(urls.inventoryUrl);
})