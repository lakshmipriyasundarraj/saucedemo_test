// @ts-check
const {test,expect} = require('@playwright/test')
const {LoginPage} = require('../pages/LoginPage').default
const {standardUser} = require('../data/user')
const {lockedOutUser} = require('../data/user')
const {urls} = require('../data/constant')
const {texts} = require('../data/constant')

/** @type {InstanceType<typeof LoginPage>} */

let loginPage;
test.beforeEach(async({page})=>{
    loginPage = new LoginPage(page);
    await loginPage.open();
})
test("user login valid @smoke",async({page})=>{
await loginPage.login(standardUser.username, standardUser.password);
await expect(page).toHaveURL(urls.inventoryUrl)
await expect(page.locator('.title')).toHaveText(texts.productsTitle)
})