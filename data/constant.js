import { privateDecrypt } from "node:crypto";

export const urls = {
    loginUrl: '/',
    inventoryUrl: 'https://www.saucedemo.com/inventory.html',
    cartUrl: 'https://www.saucedemo.com/cart.html',
    CheckoutPage : 'https://www.saucedemo.com/checkout-step-two.html',
    ThankyouPage: 'https://www.saucedemo.com/checkout-complete.html'
};
export const texts = {
    productsTitle: 'Products',
    sauceLabsBackpack: 'Sauce Labs Backpack',
    sauceLabsBikeLight: 'Sauce Labs Bike Light',

}

export const SortOptions = {
    nameAsc : 'az',
    nameDesc : 'za',
    priceAsc : 'lohi',
    priceDesc : 'hilo'
}

export const CheckoutData = {
    FirstName: "Priya",
    LastName : "Kishor",
    PostalCode: "626130"
}