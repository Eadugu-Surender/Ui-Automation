import { test, expect } from '@playwright/test';
import { LoginPage } from '../PageObjects/LoginPage';
import { HomePage } from '../PageObjects/HomePage';
import { ProductDetailsPage } from '../PageObjects/ProductDetailsPage';
import testData from '../Fixtures/SwagLobs.json';
import { CartPage } from '../PageObjects/CartPage';


test.describe('Product Details Page', async()=> {

    let page;
    test.beforeEach(async ({browser})=> {
    page= await browser.newPage();
    const loginpage=new LoginPage(page);
    await loginpage.gotoLoginPage();
    await loginpage.login(testData.Username,testData.Password);
    const homepage=new HomePage(page);
    homepage.clickOnProduct(testData.SauceLabsBackpackProduct);
});


test('"BackToProducts" Button should be visible and enabled', async ()=> {
    const pdp=new ProductDetailsPage(page);
    const BackToProducts=page.locator(pdp.backToProductsLink);
    expect(BackToProducts).toBeVisible();
    expect(BackToProducts).toBeEnabled();
    await page.waitForTimeout(2000);
});


test('Product Image should be visible', async ()=> {
    const pdp=new ProductDetailsPage(page);
    const ProductImage=page.locator(pdp.productImage);
    expect(ProductImage).toBeVisible();
    expect(ProductImage).toBeEnabled();
    await page.waitForTimeout(2000);
});


test('Product Name should be visible', async ()=> {
    const pdp=new ProductDetailsPage(page);
    const ProductName=page.locator(pdp.productName);
    expect(ProductName).toBeVisible();
    await page.waitForTimeout(2000);
});


test('Product Price should be visible', async ()=> {
    const pdp=new ProductDetailsPage(page);
    const ProductPrice=page.locator(pdp.productPrice);
    expect(ProductPrice).toBeVisible();
    await page.waitForTimeout(2000);
});


test('Verify product in Product Details Page', async ()=> {
    await page.waitForTimeout(2000);
    const pdp=new ProductDetailsPage(page);
    const status=await pdp.checkProductInProductDetailsPage(testData.SauceLabsBackpackProduct);
    expect(status).toBe(true);
});


test('AddToCart button should be visible and enabled', async ()=> {
    const pdp=new ProductDetailsPage(page);
    const AddToCartButton=page.locator(pdp.addToCartButton);
    expect(AddToCartButton).toBeVisible();
    expect(AddToCartButton).toBeEnabled();
    await page.waitForTimeout(2000);
});


test('Remove button should be visible and enabled', async ()=> {
    const pdp=new ProductDetailsPage(page);
    pdp.clickOnAddToCartBUtton();
    const RemoveButton=page.locator(pdp.removeButton);
    expect(RemoveButton).toBeVisible();
    expect(RemoveButton).toBeEnabled();
    await page.waitForTimeout(2000);
});


test('User should go back to Home page when click on "Back To Products" link', async ()=> {
    await page.waitForTimeout(4000);
    const pdp=new ProductDetailsPage(page);
    pdp.clickOnBackToProductsLink();
    await page.waitForTimeout(4000);
    const homepage=new HomePage(page);
    const productsTitle=page.locator(homepage.productsLabel);
    await expect(productsTitle).toBeVisible();
    await page.waitForTimeout(4000);
});

});