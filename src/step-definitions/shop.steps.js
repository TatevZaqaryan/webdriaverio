const { Given, When, Then } = require('@wdio/cucumber-framework');
const shopPage = require('../pages/shop.page');

Given('I am on the shop page', async () => {
    await shopPage.open();
});

Then('I should see at least {int} product(s)', async (count) => {
    await expect(shopPage.products).toBeElementsArrayOfSize({ gte: count });
});

Then('the first product should be displayed', async () => {
    const products = await shopPage.products;
    await expect(products[0]).toBeDisplayed();
});

When('I search for {string}', async (productName) => {
    await shopPage.searchProduct(productName);
});

Then('I should see the Daybook product', async () => {
    await expect(shopPage.daybookProduct).toBeDisplayed();
});

Then('I should not see the Fieldwork product', async () => {
    await shopPage.fieldworkProduct.waitForDisplayed({ reverse: true });
    await expect(shopPage.fieldworkProduct).not.toBeDisplayed();
});