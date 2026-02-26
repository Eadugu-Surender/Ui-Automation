import { test, expect } from '@playwright/test';
import { LoginPage } from '../PageObjects/LoginPage';
import { HomePage } from '../PageObjects/HomePage';
import { CartPage } from '../PageObjects/CartPage';
import { CheckoutPage } from '../PageObjects/CheckoutPage';
import { OverviewPage } from '../PageObjects/OverviewPage';
import testData from '../Fixtures/SwagLobs.json';


test.describe('Checkout Page', ()=> {

    let page;
    test.beforeEach(async ({browser})=> {
    page=await browser.newPage();
    const loginpage=new LoginPage(page);
    const homepage=new HomePage(page);
    const cartpage=new CartPage(page);
    await loginpage.gotoLoginPage();
    await loginpage.login(testData.Username,testData.Password);
    await page.waitForTimeout(1000);
    await homepage.clickFleeceJacketAddToCartButton();
    await page.waitForTimeout(1000);
    await homepage.gotoCartPage();
    await page.waitForTimeout(1000);
    await cartpage.gotoCheckoutPage();
});


test('"Checkout:Your Information" label should be visible', async ()=> {
    const checkoutpage=new CheckoutPage(page);
    const CheckoutYourInfo=page.locator(checkoutpage.checkoutYourInformation);
    await expect(CheckoutYourInfo).toBeVisible();
});


test('"Cancel" button should be visible and enabled', async ()=> {
    const checkoutpage=new CheckoutPage(page);
    const CancelButton=page.locator(checkoutpage.cancelButton);
    await expect(CancelButton).toBeVisible();
    await expect(CancelButton).toBeEnabled();
});


test('"Continue" button should be visible and enabled', async ()=> {
    const checkoutpage=new CheckoutPage(page);
    const ContinueButton=page.locator(checkoutpage.continueButton);
    await expect(ContinueButton).toBeVisible();
    await expect(ContinueButton).toBeEnabled();
});


test('"First Name" input should be visible, enabled and empty initially', async ()=> {
    const checkoutpage=new CheckoutPage(page);
    const FirstNameInput=page.locator(checkoutpage.firstnameInput);
    await expect(FirstNameInput).toBeVisible();
    await expect(FirstNameInput).toBeEnabled();
    await expect(FirstNameInput).toBeEmpty();
});


test('"Last Name" input should be visible, enabled and empty initially', async ()=> {
    const checkoutpage=new CheckoutPage(page);
    const LastNameInput=page.locator(checkoutpage.lastnameInput);
    await expect(LastNameInput).toBeVisible();
    await expect(LastNameInput).toBeEnabled();
    await expect(LastNameInput).toBeEmpty();
});


test('"Zip / Postal Code" input should be visible, enabled and empty initially', async ()=> {
    const checkoutpage=new CheckoutPage(page);
    const PostalCodeInput=page.locator(checkoutpage.postalcodeInput);
    await expect(PostalCodeInput).toBeVisible();
    await expect(PostalCodeInput).toBeEnabled();
    await expect(PostalCodeInput).toBeEmpty();
});


test('"User should go back to Cart page when click on Cancel button on Checkout Page"', async ()=> {
    const checkoutpage=new CheckoutPage(page);
    checkoutpage.gotoCartPage();
    const cartpage=new CartPage(page);
    const YourCartLabel=page.locator(cartpage.YourCartLabel);
    await expect(YourCartLabel).toBeVisible();
});


test('"User should go to Overview page when click on Continue button on Checkout Page"', async ()=> {
    await page.waitForTimeout(2000);
    const checkoutpage=new CheckoutPage(page);
    const overviewpage=new OverviewPage(page);
    checkoutpage.enterFirstName(testData.FirstName);
    await page.waitForTimeout(1000);
    checkoutpage.enterLastName(testData.LastName);
    await page.waitForTimeout(1000);
    checkoutpage.enterPostalCode(testData.PostalCode);
    await page.waitForTimeout(1000);
    checkoutpage.gotoOverviewPage();
    const OverviewLabel=page.locator(overviewpage.checkoutOverviewLable);
    await expect(OverviewLabel).toBeVisible(); 
});
});