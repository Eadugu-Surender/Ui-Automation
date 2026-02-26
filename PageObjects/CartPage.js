exports.CartPage=
class CartPage {

    constructor(page) {
        this.page=page;
        this.YourCartLabel="//span[text()='Your Cart']";
        this.noOfProducts="//div[@class='inventory_item_name']";
        this.continueShoppingButton="#continue-shopping";
        this.checkoutButton="#checkout";
    };

async clickContinueShopping() {
    await this.page.locator(this.continueShoppingButton).click();
};

async gotoCheckoutPage() {
    await this.page.locator(this.checkoutButton).click();
};

async checkProductInCart(productName) {
    const productsInCart=await this.page.$$(this.noOfProducts);
    for(const product of productsInCart ) {
        console.log(await product.textContent()) 
        if(productName === await product.textContent())
        {
            return true;
            break;
        }
    }
};
};