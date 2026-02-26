exports.CompletePage=
class CompletePage {

    constructor(page) {
        this.page=page;
        this.checkoutCompleteLabel="//span[text()='Checkout: Complete!']";
        this.orderConfirmationMessage="//h2[text()='Thank you for your order!']";
        this.backHomeButton="#back-to-products";
    };

async orderConfirmationText() {
    return await this.page.locator(this.orderConfirmationMessage).textContent();
};

async gotoHomePage() {
    await this.page.locator(this.backHomeButton).click();
};
};