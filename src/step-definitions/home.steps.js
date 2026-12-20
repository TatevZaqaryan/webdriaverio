const { Given, When, Then } = require('@wdio/cucumber-framework');
const homePage = require('../pages/home.page');

Given('I am on the home page', async () => {
    await homePage.open();
});

Then('the page title should contain {string}', async (text) => {
    await expect(browser).toHaveTitle(expect.stringContaining(text));
});

When('I click the {string} navigation link', async (path) => {
    await homePage.clickNavigationLink(path);
});