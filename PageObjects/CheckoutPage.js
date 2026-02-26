exports.CheckoutPage=
class CheckoutPage {

    constructor(page) {
        this.page=page;
        this.checkoutYourInformation="//span[text()='Checkout: Your Information']";
        this.firstnameInput="#first-name";
        this.lastnameInput="#last-name";
        this.postalcodeInput="#postal-code";
        this.cancelButton="#cancel";
        this.continueButton="#continue";
    };

async enterFirstName(firstname) {
    await this.page.locator(this.firstnameInput).fill(firstname);
};

async enterLastName(lastname) {
    await this.page.locator(this.lastnameInput).fill(lastname);
};

async enterPostalCode(postalcode) {
    await this.page.locator(this.postalcodeInput).fill(postalcode);
};

async gotoCartPage() {
    await this.page.locator(this.cancelButton).click();
}

async gotoOverviewPage() {
    await this.page.locator(this.continueButton).click();
};
};