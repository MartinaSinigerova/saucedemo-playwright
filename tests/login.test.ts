import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

let loginPage: LoginPage;

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  await loginPage.goto();
});

//Тест за login с валидни данни, проверява дали се отваря inventory страницата
test('login with valid credentials, should display inventory page', async ({ page }) => {

  await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory.html/);

});

//Тест за login с невалидни данни, проверява дали се отваря inventory страницата
test('login with invalid credentials, should display error message', async ({ page }) => {

  await loginPage.login('invalid_user', 'invalid_password');

  await expect(page).toHaveURL('/');
  await expect(page.locator('[data-test="error"]')).toBeVisible();
  await expect(page.locator('[data-test="error"]'))
  .toHaveText('Epic sadface: Username and password do not match any user in this service');

});

//Тест за login с празен username, проверява дали се отваря inventory страницата
test('login with empty username, should display error message', async ({ page }) => {

  await loginPage.login('', 'secret_sauce');

  await expect(page).toHaveURL('/');
  await expect(page.locator('[data-test="error"]')).toBeVisible();
  await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username is required');
});

//Тест за login с празен password, проверява дали се отваря inventory страницата
test('login with empty password, should display error message', async ({ page }) => {

  await loginPage.login('standard_user', '');

  await expect(page).toHaveURL('/');
  await expect(page.locator('[data-test="error"]')).toBeVisible();
  await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Password is required');
});

//Security тест SQL Injection
test('SQL Injection attempt', async ({ page }) => {

  await loginPage.login("standard_user' OR '1'='1", "secret_sauce");
  await expect(page).not.toHaveURL(/dashboard/);
  
});

//Security тест XSS
test('XSS in login field', async ({ page }) => {

  await loginPage.login('standard_user', '<script>alert(1)</script>');
  await expect(page.locator('text=alert')).not.toBeVisible();
});

//Performance тест за login
test('Login performance', async ({ page }) => {

  const start = Date.now();

  await loginPage.login('standard_user', 'secret_sauce');

  await page.waitForURL('/inventory.html');

  const end = Date.now();
  console.log(`Login took: ${end - start} ms`);
});

