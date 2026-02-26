import { test, expect } from '@playwright/test';
import { LoginPage } from '../PageObjects/LoginPage';
import { HomePage } from '../PageObjects/HomePage';
import { CartPage } from '../PageObjects/CartPage';
import testData from '../Fixtures/SwagLobs.json';


test.describe('Home Page', ()=> {

    let page;
    test.beforeEach(async ({browser}) => {
    page=await browser.newPage();
    const loginpage=new LoginPage(page);
    await loginpage.gotoLoginPage();
    await loginpage.login(testData.Username,testData.Password);
});


test('"React-Burger-Menu" Button should be visible and enabled', async ()=> {
    const homepage=new HomePage(page);
    const reactburgermenuicon=page.locator(homepage.reactBurgerMenuButton);
    expect(reactburgermenuicon).toBeVisible();
    expect(reactburgermenuicon).toBeEnabled();
});


test('"Products" label should be visible', async ()=> {
    const homepage=new HomePage(page);
    const productsTitle=page.locator(homepage.productsLabel);
    expect(productsTitle).toBeVisible();
});


test('"Swag Labs" Logo should be visible', async ()=> {
    const homepage=new HomePage(page);
    const Logo=page.locator(homepage.logo);
    expect(Logo).toBeVisible();
});


test('Cart icon should be visible and enabled', async ()=> {
    const homepage=new HomePage(page);
    const cartlink=page.locator(homepage.cartIcon);
    expect(cartlink).toBeVisible();
    expect(cartlink).toBeEnabled();
});


test('Filter Dropdown should be visible and enabled', async ()=> {
    const homepage=new HomePage(page);
    const filterdropdown=page.locator(homepage.filterDropdown);
    expect(filterdropdown).toBeVisible();
    expect(filterdropdown).toBeEnabled();
});


test('Verify Filter Dropdown options', async ()=> {
    const homepage=new HomePage(page);
    homepage.clickFilterDropdown();
    const dropdownoptions=page.locator(homepage.totalDropdownOptions);
    await expect(dropdownoptions).toHaveCount(4);
});


test('Add "Sauce Labs Fleece Jacket" product to Cart', async ()=> {
    const homepage=new HomePage(page);
    homepage.clickFleeceJacketAddToCartButton();
});


test('Remove the product from Cart on home page', async ()=> {
    const homepage=new HomePage(page);
    homepage.clickFleeceJacketAddToCartButton();
    homepage.clickRemoveButton();
});


test('Verify added product in cart', async ()=> {
    await page.waitForTimeout(2000);
    const homepage=new HomePage(page);
    homepage.clickFleeceJacketAddToCartButton();
    homepage.gotoCartPage();
    await page.waitForTimeout(2000);
    const cartpage=new CartPage(page);
    const status=await cartpage.checkProductInCart(testData.ProductName);
    expect(status).toBe(true);
});
});