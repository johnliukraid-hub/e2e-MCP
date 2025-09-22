const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');
const ProductsPage = require('../../pages/ProductsPage');
const CartPage = require('../../pages/CartPage');

test('should complete checkout process', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    // Navigate to the website
    await loginPage.navigate();

    // Login with standard user
    await loginPage.login('standard_user', 'secret_sauce');

    // Add Sauce Labs Backpack to cart
    await productsPage.addBackpackToCart();

    // Open cart
    await productsPage.openCart();

    // Click checkout
    await cartPage.clickCheckout();
});