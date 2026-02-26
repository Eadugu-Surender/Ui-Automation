import { test, expect } from '@playwright/test';
import { LoginPage } from '../PageObjects/LoginPage';
import { HomePage } from '../PageObjects/HomePage';
import testData from '../Fixtures/SwagLobs.json';


test.describe('Login Page', ()=> {

    let page;
    test.beforeEach(async ({browser}) => {
    page=await browser.newPage();
    const loginpage=new LoginPage(page);
    await loginpage.gotoLoginPage();
});


test('Verify Login Page Title', async ()=> {
    const Pagetitle=await page.title();
    expect(Pagetitle).toContain(testData.PageTitle);
});


test('Username input field should be visible, enabled and empty initially', async () => {
    const loginpage=new LoginPage(page);
    const passwordField=page.locator(loginpage.passwordInput);
    await expect(passwordField).toBeVisible();
    await expect(passwordField).toBeEnabled();
    await expect(passwordField).toBeEmpty();
});


test('Password input field should be visible, enabled and empty initially', async () => {
    const loginpage=new LoginPage(page);
    const usernameField=page.locator(loginpage.userInput);
    await expect(usernameField).toBeVisible();
    await expect(usernameField).toBeEnabled();
    await expect(usernameField).toBeEmpty();
});


test('Login - Successful', async () => {
    const loginpage=new LoginPage(page);
    await loginpage.login(testData.Username,testData.Password);
    const homepage=new HomePage(page);
    const productsTitle=page.locator(homepage.productsLabel);
    expect(productsTitle).toBeVisible();
});


test('Login without Username should show error message', async ()=> {
    await page.waitForTimeout(2000);
    const loginpage=new LoginPage(page);
    await loginpage.loginWithoutUsername(testData.Password);
    const userNameErrorMessage=await loginpage.UsernameErrorMessage();
    expect(userNameErrorMessage).toContain(testData['Username Error Message']);
});


test('Login without Password should show error message', async ()=> {
    const loginpage=new LoginPage(page);
    await loginpage.loginWithoutPassword(testData.Username);
    const passwordErrorMessage=await loginpage.PasswordErrorMessage();
    expect(passwordErrorMessage).toContain(testData['Password Error Message']);
});


test('Login with invalid credentials should show error message', async ()=> {
    const loginpage=new LoginPage(page);
    await loginpage.login(testData.Username,testData.WrongPassword);
    const CredentialErrorMessage=await loginpage.getErrorMessage();
    expect(CredentialErrorMessage).toContain(testData['Credentials Error Message']);
});
});