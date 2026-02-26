import { test, expect } from '@playwright/test';
import { LoginPage } from '../PageObjects/LoginPage';
import { HomePage } from '../PageObjects/HomePage';
import { CartPage } from '../PageObjects/CartPage';
import { CheckoutPage } from '../PageObjects/CheckoutPage';
import { OverviewPage } from '../PageObjects/OverviewPage';
import { CompletePage } from '../PageObjects/CompletePage';
import testData from '../Fixtures/SwagLobs.json';


test.describe('Complete Page', ()=> {

    let page;
    test.beforeEach(async ({browser})=> {
    page=await browser.newPage();
    page=await browser.newPage();
    const loginpage=new LoginPage(page);
    const homepage=new HomePage(page);
    const cartpage=new CartPage(page)
    const checkoutpage=new CheckoutPage(page);
    await loginpage.gotoLoginPage();
    await loginpage.login(testData.Username,testData.Password);
    await homepage.clickFleeceJacketAddToCartButton();
    await homepage.gotoCartPage();
    await page.waitForTimeout(1000);
    await cartpage.gotoCheckoutPage();
    checkoutpage.enterFirstName(testData.FirstName);
    await page.waitForTimeout(1000);
    checkoutpage.enterLastName(testData.LastName);
    await page.waitForTimeout(1000);
    checkoutpage.enterPostalCode(testData.PostalCode);
    await page.waitForTimeout(1000);
    checkoutpage.gotoOverviewPage();
    const overviewpage=new OverviewPage(page);
    overviewpage.gotoCompletePage();
});


test('"Checkout:Complete!" label should visible', async()=> {
    const completepage=new CompletePage(page);
    const CheckoutCompleteLabel=await page.locator(completepage.checkoutCompleteLabel);
    await expect(CheckoutCompleteLabel).toBeVisible();
    await page.waitForTimeout(1000);
});


test('Order Confirmation message should display', async()=> {
    await page.waitForTimeout(1000);
    const completepage=new CompletePage(page);
    const OrderConfirmationMessage=await completepage.orderConfirmationText();
    expect(OrderConfirmationMessage).toContain(testData.OrderConfirmationMessage);
    await page.waitForTimeout(1000);
});


test(' "Back Home" button should visible', async()=> {
    await page.waitForTimeout(1000);
    const completepage=new CompletePage(page);
    const BackHomeButton=await page.locator(completepage.backHomeButton);
    await expect(BackHomeButton).toBeVisible();
    await expect(BackHomeButton).toBeEnabled();
    await page.waitForTimeout(1000);
});


test('User should go back to Home page when click on Back Home button', async()=> {
    const completepage=new CompletePage(page);
    const homepage=new HomePage(page);
    completepage.gotoHomePage();
    await page.waitForTimeout(1000);
    const productsTitle=page.locator(homepage.productsLabel);
    await expect(productsTitle).toBeVisible();
});
});