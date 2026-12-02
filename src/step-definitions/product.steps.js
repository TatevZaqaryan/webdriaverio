const { Given, When, Then } = require('@wdio/cucumber-framework');
const productPage = require('../pages/product.page');

Given('I am on the product page', async () => {
    await productPage.open();
});

Then('I should see the product name {string}', async (name) => {
    await expect(productPage.productName).toBeDisplayed();
    await expect(productPage.productName).toHaveText(name);
});

Then('I should see the product price {string}', async (price) => {
    await expect(productPage.productPrice).toBeDisplayed();
    await expect(productPage.productPrice).toHaveText(price);
});

Then('the Add to Cart button should be displayed and enabled', async () => {
    await expect(productPage.addToCartButton).toBeDisplayed();
    await expect(productPage.addToCartButton).toBeEnabled();
});

When('I add the product to the cart', async () => {
    await productPage.addToCart();
    await expect(productPage.viewCart).toBeDisplayed();
});

When('I open the cart', async () => {
    await productPage.openCart();
});

Then('I should see the product in the cart', async () => {
    await expect(productPage.cartProduct).toBeDisplayed();
});