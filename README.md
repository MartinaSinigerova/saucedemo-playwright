# SauceDemo UI Automation

UI automation testing project for the SauceDemo web application using Playwright and TypeScript.

## Technologies

- Playwright
- TypeScript
- Node.js
- Git
- GitHub
- GitHub Actions
- Page Object Model (POM)

## Test Coverage

### Login
- Login with valid credentials
- Login with invalid credentials
- Empty username validation
- Empty password validation
- SQL Injection attempt
- XSS attempt
- Login performance

### Inventory
- Verify inventory items
- Product sorting A-Z
- Product sorting Z-A
- Sort products by price
- Header verification
- Footer verification

### Products
- Add product to cart
- Remove product from cart
- Open product details
- Add/remove product from product details
- Back to products

### Shopping Cart
- Remove product
- Continue Shopping
- Checkout

### Checkout
- Form validation
- Cancel checkout
- Complete checkout
- Back Home
- Generate PDF order

### Sidebar
- All Items
- About
- Logout
- Reset App State

## Project Structure

```text
saucedemo-playwright/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
├── pages/
├── tests/
├── utils/
├── test-data/
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── README.md