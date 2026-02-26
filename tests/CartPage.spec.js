import { test, expect } from '@playwright/test';
import { LoginPage } from '../PageObjects/LoginPage';
import { HomePage } from '../PageObjects/HomePage';
import { CartPage } from '../PageObjects/CartPage';
import testData from '../Fixtures/SwagLobs.json';


test.describe('Cart Page', ()=> {

    let page;
    test.beforeEach(async ({browser})=> {
    page=await browser.newPage();
    const loginpage=new LoginPage(page);
    const homepage=new HomePage(page);
    await loginpage.gotoLoginPage();
    await loginpage.login(testData.Username,testData.Password);
    await homepage.clickFleeceJacketAddToCartButton();
    await homepage.gotoCartPage();
});


test('Verify "Your Cart" lable visibility', async ()=> {
    const cartpage=new CartPage(page);
    const YourCartLabel=page.locator(cartpage.YourCartLabel);
    await expect(YourCartLabel).toBeVisible();
});


test('Verift "Continue-Shopping" button visibility', async ()=> {
    const cartpage=new CartPage(page);
    const continueshoppingButton=page.locator(cartpage.continueShoppingButton);
    await expect(continueshoppingButton).toBeVisible();
});


test('Verift "Checkout" button visibility', async ()=> {
    const cartpage=new CartPage(page);
    const CheckoutButton=page.locator(cartpage.checkoutButton);
    await expect(CheckoutButton).toBeVisible();
});


test('Verify user should go back to Home page when click on "Continue Shopping" button', async ()=> {
    await page.waitForTimeout(2000);
    const cartpage=new CartPage(page);    
    cartpage.clickContinueShopping();
    await page.waitForTimeout(2000);
    const homepage=new HomePage(page);
    const productsTitle=page.locator(homepage.productsLabel);
    await expect(productsTitle).toBeVisible();
});
});