import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

let loginPage: LoginPage;

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  await loginPage.goto();

  await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory.html/);
  
});

// Inventory display
test('should display inventory items', async ({ page }) => {
    
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(6);
    await expect(page.locator('.inventory_item_name')).toHaveCount(6);
    await expect(page.locator('.inventory_item_desc')).toHaveCount(6);
    await expect(page.locator('.inventory_item_price')).toHaveCount(6);
    await expect(page.locator('img.inventory_item_img')).toHaveCount(6);
    await expect(page.getByText('Add to cart')).toHaveCount(6);
})

// Inventory - Sorting
test('should sort products by name A-Z', async ({ page }) => {

    await expect(page.locator('[data-test="product-sort-container"]')).toBeVisible();
    await page.locator('[data-test="product-sort-container"]').selectOption('az');
    const names = await page.locator('.inventory_item_name').allTextContents();
    const sorted = [...names].sort();

    expect(names).toEqual(sorted);
  });

  test('should sort products by name Z-A', async ({ page }) => {

    await page.locator('[data-test="product-sort-container"]').selectOption('za');
    const names = await page.locator('.inventory_item_name').allTextContents();
    const sorted = [...names].sort().reverse();

    expect(names).toEqual(sorted);
  });

  test('should sort products by price low to high', async ({ page }) => {
    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

    const pricesText = await page.locator('.inventory_item_price').allTextContents();

    const prices = pricesText.map(p => Number(p.replace('$', '')));

    const sorted = [...prices].sort((a, b) => a - b);

    expect(prices).toEqual(sorted);
  });

  test('should sort products by price high to low', async ({ page }) => {
    await page.locator('[data-test="product-sort-container"]').selectOption('hilo');

    const pricesText = await page.locator('.inventory_item_price').allTextContents();

    const prices = pricesText.map(p => Number(p.replace('$', '')));

    const sorted = [...prices].sort((a, b) => b - a);

    expect(prices).toEqual(sorted);
  });


test('should display header', async ({ page }) => {
  await expect(page.locator('.app_logo')).toBeVisible();
  await expect(page.locator('[data-test="shopping-cart-link"]')).toBeVisible();
  await expect(page.locator('[id="react-burger-menu-btn"]')).toBeVisible();
});

test('should display footer links', async ({ page }) => {
  await expect(page.locator('[data-test="footer-copy"]')).toBeVisible();
  await expect(page.locator('[data-test="social-twitter"]')).toBeVisible();
  await expect(page.locator('[data-test="social-facebook"]')).toBeVisible();
  await expect(page.locator('[data-test="social-linkedin"]')).toBeVisible();
});


test.describe('Sidebar', () => {
    test.beforeEach(async ({ page }) => {
        await expect(page.getByRole('button', { name: 'Open Menu' })).toBeVisible();
        await page.getByRole('button', { name: 'Open Menu' }).click();

    });

    test('"All Items" button is visible and clickable', async ({ page }) => {

    await expect(page.locator('[id="inventory_sidebar_link"]')).toBeVisible();
    await page.locator('[id="inventory_sidebar_link"]').click();
    

    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(6);
    await expect(page).toHaveURL(/inventory.html/);   
});

test('"About" button is visible and clickable', async ({ page }) => {

    //изчакваме да се визуализира бутона "About" и натискаме върху него
    await expect(page.locator('[id="about_sidebar_link"]')).toBeVisible();
    await page.locator('[id="about_sidebar_link"]').click();

    //изчакваме да се визуализира страницата на saucelabs.com и проверяваме URL
    await expect(page).toHaveURL("https://saucelabs.com/");
});

test('"Logout" button is visible and clickable', async ({ page }) => {

    //изчакваме да се визуализира бутона "Logout" и натискаме върху него
    await expect(page.locator('[id="logout_sidebar_link"]')).toBeVisible();
    await page.locator('[id="logout_sidebar_link"]').click();

    //изчакваме да се визуализира страницата на login.html и проверяваме URL
    await expect(page).toHaveURL('/');
});

test('"Reset App State" button is visible and clickable', async ({ page }) => {

    //изчакваме да се визуализира бутона "Reset App State" и натискаме върху него
    await expect(page.locator('[id="reset_sidebar_link"]')).toBeVisible();
    await page.locator('[id="reset_sidebar_link"]').click();

    //поверяваме дали shopping cart е празен
    await expect(page.locator('[data-test="shopping-cart-link"]')).toBeVisible();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(0);

});

});

