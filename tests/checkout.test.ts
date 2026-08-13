
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

let loginPage: LoginPage;

test.beforeEach(async ({ page }) => {

  loginPage = new LoginPage(page);

  await loginPage.goto();

  await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory.html/);

  //добавяне на продукт в кошницата
    await page.locator('[id="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page).toHaveURL(/cart.html/); 
    await expect(page.locator('.cart_item')).toHaveCount(1);

    //натискане на chekout button
    await page.locator('[id="checkout"]').click();
    await expect(page).toHaveURL(/checkout-step-one.html/);
});


  //check "Cancel" button
  test('Check "Cancel" button, should return to shopping card', async ({page}) => {

    await page.locator('[id="cancel"]').click();
    await expect(page).toHaveURL(/cart.html/);

  });

  //valid credentiald ПОЛЗВАМ ИМЕНАТА
  test('Press button "Continue" with valid credentials, should go to step-two page', async ({page}) => {

    await page.locator('[id="continue"]').click();
    await expect(page).toHaveURL(/checkout-step-one.html/);

  });

//Empty First Name fill
    test('Press button "Continue" with empty first name, should display error message', async ({page}) => {

    await page.locator('[id="first-name"]').fill("");
    await page.locator('[id="last-name"]').fill("lastName");
    await page.locator('[id="postal-code"]').fill("postal-code");

    await page.locator('[id="continue"]').click();
    await expect(page.locator('[data-test="error"]')).toHaveText('Error: First Name is required');

  });

  //Empty Last Name fill
  test('Press button "Continue" with empty last name, should display error message', async ({page}) => {

    await page.locator('[id="first-name"]').fill("firstName");
    await page.locator('[id="last-name"]').fill("");
    await page.locator('[id="postal-code"]').fill("postal-code");

    await page.locator('[id="continue"]').click();
    await expect(page.locator('[data-test="error"]')).toHaveText('Error: Last Name is required');

  });

  //Empty Postal Code fill
  test('Press button "Continue" with empty Postal Code, should display error message', async ({page}) => {

    await page.locator('[id="first-name"]').fill("firstName");
    await page.locator('[id="last-name"]').fill("lastName");
    await page.locator('[id="postal-code"]').fill("");

    await page.locator('[id="continue"]').click();
    await expect(page.locator('[data-test="error"]')).toHaveText('Error: Postal Code is required');

  });

  //check button "Cancel" in step-two from checkout
  test('check button "Cancel" in step-two from checkout', async ({page}) => {


    await page.locator('[id="first-name"]').fill("firstName");
    await page.locator('[id="last-name"]').fill("lastName");
    await page.locator('[id="postal-code"]').fill("postal-code");

    await page.locator('[id="continue"]').click();
    await expect(page).toHaveURL(/checkout-step-two.html/);

    await page.locator('[id="cancel"]').click();
    await expect(page).toHaveURL(/inventory.html/);

  });


  //Checkout page
  test.describe('Checkout page with valid credentials', () => {

  test.beforeEach(async ({ page }) => {

    await page.locator('[id="first-name"]').fill("firstName");
    await page.locator('[id="last-name"]').fill("lastName");
    await page.locator('[id="postal-code"]').fill("postal-code");

    await expect(page).toHaveURL(/checkout-step-one.html/);

    });
      //check "Finish" button ПОЛЗВАМ ИМЕНАТА
  test('check "Finish" button, should complete checkout', async ({page}) => {


    await page.locator('[id="first-name"]').fill("firstName");
    await page.locator('[id="last-name"]').fill("lastName");
    await page.locator('[id="postal-code"]').fill("postal-code");

    await page.locator('[id="continue"]').click();
    await expect(page).toHaveURL(/checkout-step-two.html/);



    await page.locator('[id="finish"]').click();

    await expect(page).toHaveURL(/checkout-complete.html/);

    await expect(page.locator('[data-test="complete-header"]'))
      .toHaveText('Thank you for your order!');

  });

  //check "Back home" button ПОЛЗВАМ ИМЕНАТА
  test('check "Back home" button, should return to inventory page', async ({page}) => {


    await page.locator('[id="first-name"]').fill("firstName");
    await page.locator('[id="last-name"]').fill("lastName");
    await page.locator('[id="postal-code"]').fill("postal-code");

    await page.locator('[id="continue"]').click();
    await expect(page).toHaveURL(/checkout-step-two.html/);


    //finish the order
    await page.locator('[id="finish"]').click();
    await expect(page).toHaveURL(/checkout-complete.html/);

    //click "back home" button
    await page.locator('[id="back-to-products"]').click();
    await expect(page).toHaveURL(/inventory.html/);

  });

  //"Generate PDF order" button ПОЛЗВАМ ИМЕНАТА
    test('check "Generate PDF order" button, should return to download PDF file', async ({page}) => {


    await page.locator('[id="first-name"]').fill("firstName");
    await page.locator('[id="last-name"]').fill("lastName");
    await page.locator('[id="postal-code"]').fill("postal-code");

    await expect(page).toHaveURL(/checkout-step-one.html/);
    await page.locator('[id="continue"]').click();

    await expect(page).toHaveURL(/checkout-step-two.html/);
    await page.locator('[id="finish"]').click();

    await expect(page).toHaveURL(/checkout-complete.html/);

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.locator('[id="generate-pdf-order"]').click()
    ]);

    expect(download.suggestedFilename()).toMatch(/\.pdf$/);

    });

});

