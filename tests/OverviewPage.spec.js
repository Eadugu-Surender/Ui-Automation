import { test, expect } from '@playwright/test';
import { LoginPage } from '../PageObjects/LoginPage';
import { HomePage } from '../PageObjects/HomePage';
import { CartPage } from '../PageObjects/CartPage';
import { CheckoutPage } from '../PageObjects/CheckoutPage';
import { OverviewPage } from '../PageObjects/OverviewPage';
import { CompletePage } from '../PageObjects/CompletePage';
import testData from '../Fixtures/SwagLobs.json';


test.describe('Overview Page', ()=> {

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
});


test(' "Checkout:Overview" label should visible', async ()=> {
    const overviewpage=new OverviewPage(page);
    const OverviewLabel=page.locator(overviewpage.checkoutOverviewLable);
    await expect(OverviewLabel).toBeVisible();
});


test(' "Cancel" button should visible', async ()=> {
    const overviewpage=new OverviewPage(page);
    const CancelButton=page.locator(overviewpage.cancelButton);
    await expect(CancelButton).toBeVisible();
});


test(' "Finish" button should visible', async ()=> {
    const overviewpage=new OverviewPage(page);
    const FinishButton=page.locator(overviewpage.finishButton);
    await expect(FinishButton).toBeVisible();
});


test('User should go back to Home page when click on Cancel button', async()=> {
    const overviewpage=new OverviewPage(page);
    overviewpage.gotoHomePage();
    const Pagetitle=await page.title();
    expect(Pagetitle).toContain(testData.PageTitle);
    await page.waitForTimeout(1000);
});


test('User should go to Complete page when click on Finish button', async()=> {
    const overviewpage=new OverviewPage(page);
    overviewpage.gotoCompletePage();
    const completepage=new CompletePage(page);
    const CheckoutCompleteLabel=await page.locator(completepage.checkoutCompleteLabel);
    await expect(CheckoutCompleteLabel).toBeVisible();
    await page.waitForTimeout(1000);
});
});