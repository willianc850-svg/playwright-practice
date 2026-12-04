const { test, expect } = require('@playwright/test');
const { DashboardPage } = require('../../pages/dashboardPage');

test('Upgrade abre a página de upgrade da OrangeHRM em outra aba', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.goto();
    const popupPromise = page.waitForEvent('popup');
    await dashboard.upgradeLink.click();
    const popup = await popupPromise;

    await expect(popup).toHaveURL(/orangehrm\.com\/open-source\/upgrade-to-advanced/);
});
