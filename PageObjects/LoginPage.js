exports.LoginPage=class LoginPage {

    constructor(page) {
        this.page=page;
        this.SwagLabsLabel="//div[text()='Swag Labs']";
        this.userInput="#user-name";
        this.passwordInput="#password";
        this.loginButton="#login-button";
        this.loginErrorMessage="//h3[@data-test='error']";
        this.usernameErrorMessage="//h3[@data-test='error']";
        this.passwordErrorMessage="//h3[@data-test='error']";
    };

async gotoLoginPage() {
    await this.page.goto("/");
};

async login(username, password) {
    await this.page.locator(this.userInput).fill(username);
    await this.page.locator(this.passwordInput).fill(password);
    await this.page.locator(this.loginButton).click();
};

async loginWithoutUsername(password) {
    await this.page.locator(this.passwordInput).fill(password);
    await this.page.locator(this.loginButton).click();
};

async loginWithoutPassword(username) {
    await this.page.locator(this.userInput).fill(username);
    await this.page.locator(this.loginButton).click();
};

async getErrorMessage() {
    return await this.page.locator(this.loginErrorMessage).textContent();
};

async UsernameErrorMessage() {
    return await this.page.locator(this.usernameErrorMessage).textContent();
};

async PasswordErrorMessage() {
    return await this.page.locator(this.passwordErrorMessage).textContent();
};

async clickLoginButton() {
    await this.page.locator(this.loginButton).click();
};
};