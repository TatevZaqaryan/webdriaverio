const BasePage = require("./base.page");

class ShopPage extends BasePage {

    constructor() {
        super('/shop');
    }

    get searchInput() {
        return $('#shop-search');
    }

    get products() {
        return $$('a[href^="/product/"]');
    }

    get daybookProduct() {
        return $('a=Daybook - Printable Planner Set');
    }

    get fieldworkProduct() {
        return $('a=Fieldwork - Notion Life OS');
    }

    

    async searchProduct(productName) {
        await this.searchInput.setValue(productName);
    }

}

module.exports = new ShopPage();