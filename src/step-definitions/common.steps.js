const { Then } = require('@wdio/cucumber-framework');

Then('the URL should be {string}', async (path) => {
    const expectedUrl = new URL(path, browser.options.baseUrl).href;
    await expect(browser).toHaveUrl(expectedUrl);
});