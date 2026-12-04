const fs = require('fs');
const path = require('path');
const { test: setup } = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage');

const authFile = path.join(__dirname, '../playwright/.auth/admin.json');

setup('autenticar como Admin', async ({ page }) => {
    fs.mkdirSync(path.dirname(authFile), { recursive: true });
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');
    await page.waitForURL('**/dashboard/index');
    await page.context().storageState({ path: authFile });
});
