exports.OverviewPage=class OverviewPage {
    
    constructor(page) {
        this.page=page;
        this.checkoutOverviewLable="//span[text()='Checkout: Overview']";
        this.cancelButton="#cancel";
        this.finishButton="#finish";
    };

async gotoHomePage() {
    await this.page.locator(this.cancelButton).click();
};

async gotoCompletePage() {
    await this.page.locator(this.finishButton).click();
};
};