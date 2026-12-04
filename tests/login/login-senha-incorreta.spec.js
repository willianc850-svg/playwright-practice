const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/loginPage');

test('Login com senha incorreta', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('Admin', 'senha-incorreta');

    await expect(page).toHaveURL(/\/auth\/login/);
    await expect(loginPage.invalidCredentialsAlert).toBeVisible();
});
