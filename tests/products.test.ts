import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

let loginPage: LoginPage;

test.beforeEach(async ({ page }) => {

  loginPage = new LoginPage(page);

  await loginPage.goto();

  await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory.html/);
});

// Check "Add to cart" button in inventory page
test('Check "Add to cart" button in inventory page', async ({ page }) => {

  //click "Add to cart" button
  await page.locator('[id="add-to-cart-sauce-labs-backpack"]').click();

  //click shopping cart icon
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL(/cart.html/);

  //check if product is in cart
  await expect(page.locator('.cart_item')).toHaveCount(1);

});

//Check "Remove" button in inventory page
test('Check "Remove" button in inventory page', async ({ page }) => {

  //click "Add to cart" button
  await page.locator('[id="add-to-cart-sauce-labs-backpack"]').click();

  //click "Remove" button
  await page.locator('[id="remove-sauce-labs-backpack"]').click();

  //click shopping cart icon
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL(/cart.html/);  
  await expect(page.locator('.cart_item')).toHaveCount(0);

});

//Check links from product names, go to product details page
test('Check links from product names, go to product details page', async ({ page }) => {

  //click on product name
  await page.locator('[id="item_4_title_link"]').click();
  await expect(page).toHaveURL(/inventory-item.html\?id=4/);

}); 

//Product Details Page
test.describe('Product Details Page', () => {

  test.beforeEach(async ({ page }) => {

  await page.locator('[id="item_4_title_link"]').click();
  await expect(page).toHaveURL(/inventory-item.html\?id=4/); 

  });

  test('check "Add to cart" button', async ({ page }) => {

  //click "Add to cart" button
  await page.locator('[id="add-to-cart"]').click();

  //click shopping cart icon
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL(/cart.html/);
  //check if product is in cart
  await expect(page.locator('.cart_item')).toHaveCount(1);

  });

  test('check "Remove" button', async ({ page }) => {

   //click "Add to cart" button
  await page.locator('[id="add-to-cart"]').click();

  //click "Remove" button
  await page.locator('[id="remove"]').click();

  //click shopping cart icon
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL(/cart.html/);

  //check if product is in cart
  await expect(page.locator('.cart_item')).toHaveCount(0);

  });


  test('Check "back-to-products" button', async ({ page }) => {

  //click "back-to-products" button
  await page.locator('[data-test="back-to-products"]').click();
  await expect(page).toHaveURL(/inventory.html/);

});

});

//Shopping cart functionality:
test.describe('Shopping cart functionality', () => {
  test.beforeEach(async ({ page }) => {

    await page.locator('[id="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page).toHaveURL(/cart.html/); 
    await expect(page.locator('.cart_item')).toHaveCount(1);

  });

  //Check "Remove" button
  test('check "remove" button, should remove the item', async ({page}) => {

    await page.locator('[id="remove-sauce-labs-backpack"]').click();
    await expect(page.locator('.cart_item')).toHaveCount(0);

  });

  //Check "Continue Shopping"
  test('check "Continue Shopping" button', async ({page}) => {

    await page.locator('[id="continue-shopping"]').click();
    await expect(page).toHaveURL(/inventory.html/);
    
  });

  //Check "Check out"
  test('check "Check out" button', async ({page}) => {

    await page.locator('[id="checkout"]').click();
    await expect(page).toHaveURL(/checkout-step-one.html/);
    
  });

});
