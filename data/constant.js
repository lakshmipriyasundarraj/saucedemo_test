import { privateDecrypt } from "node:crypto";

export const urls = {
    loginUrl: '/',
    inventoryUrl: '/inventory.html',
    cartUrl: '/cart.html',
    CheckoutPage : '/checkout-step-two.html',
    ThankyouPage: '/checkout-complete.html'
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