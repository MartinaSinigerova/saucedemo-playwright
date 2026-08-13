# SauceDemo UI Automation Tests

UI automation testing project for the SauceDemo web application using Playwright and TypeScript.

## 🛠 Technologies

- Playwright
- TypeScript
- Node.js
- Playwright Test
- Page Object Model (POM)
- Git
- GitHub
- GitHub Actions

## 🌐 Application Under Test

SauceDemo

https://www.saucedemo.com/

## 🧪 Test Coverage

### Login
- Login with valid credentials
- Login with invalid credentials
- Login with empty username
- Login with empty password
- SQL Injection attempt
- XSS input validation
- Login performance check

### Inventory
- Verify inventory items
- Verify product names
- Verify product descriptions
- Verify product prices
- Verify product images
- Verify Add to Cart buttons
- Product sorting A-Z
- Product sorting Z-A
- Product sorting by price low to high
- Product sorting by price high to low
- Header verification
- Footer verification

### Sidebar
- All Items
- About
- Logout
- Reset App State

### Products
- Add product to cart
- Remove product from cart
- Open product details
- Add product from product details
- Remove product from product details
- Back to Products

### Shopping Cart
- Remove product
- Continue Shopping
- Checkout

### Checkout
- Cancel checkout
- Required First Name validation
- Required Last Name validation
- Required Postal Code validation
- Continue to checkout step two
- Complete checkout
- Back Home
- PDF order download

## 🏗 Project Structure

```text
pages/
tests/
utils/
test-data/
playwright.config.ts