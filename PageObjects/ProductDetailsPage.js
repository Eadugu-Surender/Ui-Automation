exports.ProductDetailsPage=
class ProductDetailsPage {

    constructor(page) {
        this.page=page;
        this.backToProductsLink="#back-to-products";
        this.productName="//div[@class='inventory_details_name large_size']";
        this.productImage="//div[@class='inventory_details_img_container']";
        this.productPrice="//div[@class='inventory_details_price']";
        this.addToCartButton="#add-to-cart";
        this.removeButton="#remove";
        this.cartIcon="//a[@data-test='shopping-cart-link']";
    };

async checkProductInProductDetailsPage(productName) {
    const productsInProductDetailsPage=await this.page.$$(this.productName);
    for(const product of productsInProductDetailsPage ) {
        console.log(await product.textContent()) 
        if(productName === await product.textContent())
        {
            return true;
            break;
        }
    }
};

async clickOnAddToCartBUtton() {
    await this.page.locator(this.addToCartButton).click();
};

async clickOnBackToProductsLink() {
    await this.page.locator(this.backToProductsLink).click();
};

async gotoCartPage() {
    await this.page.locator(this.cartIcon).click();
};


};