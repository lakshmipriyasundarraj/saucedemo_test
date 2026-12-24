//@ts-check
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage').default;
const { default: Inventory } = require('../pages/Inventory');
const { standardUser } = require('../data/user');
const { urls, texts, SortOptions } = require('../data/constant');

test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(standardUser.username, standardUser.password);
    await expect(page).toHaveURL(urls.inventoryUrl);
});

test('add to cart', async ({ page }) => {
    const inventory = new Inventory(page);
    await inventory.addToCart(texts.sauceLabsBackpack);
    await inventory.addToCart(texts.sauceLabsBikeLight);
    await expect(inventory.cartBadge).toHaveText('2');
});

test('Sorting Products', async ({ page }) => {
    const inventory = new Inventory(page);
    const price = await inventory.sortBy(SortOptions.priceAsc);
    const sortedPrices = await inventory.getAllProductPrices();
    const expectedPrices = [...sortedPrices].sort((a, b) => a - b);
    expect(sortedPrices).toEqual(expectedPrices);
});

