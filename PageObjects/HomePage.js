exports.HomePage=
class HomePage {

    constructor(page) {
        this.page=page;
        this.reactBurgerMenuButton="#react-burger-menu-btn";
        this.productsLabel="//span[@data-test='title']";
        this.logo="//div[text()='Swag Labs']";
        this.cartIcon="//a[@data-test='shopping-cart-link']";
        this.filterDropdown="//div[@class='right_component']//span[@class='select_container']";
        this.addTocartButtonOfFleeceJacket="#add-to-cart-sauce-labs-fleece-jacket";
        this.totalDropdownOptions="//div[@class='right_component']//option";
        this.removeButton="//button[text()='Remove']";
        this.productsList="//div[@class='inventory_item_name ']";
    };

async clickFilterDropdown() {
    await this.page.locator(this.filterDropdown).click();
};

async clickFleeceJacketAddToCartButton() {
    await this.page.locator(this.addTocartButtonOfFleeceJacket).click();
};

async clickRemoveButton() {
    const RemoveButton=await this.page.locator(this.removeButton);
    if(await RemoveButton.isVisible()) 
         {
         await RemoveButton.click();
         }
    else {
        console.log("Remove button is not visible");
         }
};

async gotoCartPage() {
    await this.page.locator(this.cartIcon).click();
};

async clickOnProduct(productName) {
    const productList=await this.page.$$(this.productsList);
    for(const product of productList){
        if(productName === await product.textContent()) {
            await product.click();
            break;
        }
    }
};
};