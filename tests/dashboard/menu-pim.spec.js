const { test, expect } = require('@playwright/test');
const { DashboardPage } = require('../../pages/dashboardPage');

test('Menu PIM abre o módulo PIM', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.goto();
    await dashboard.openMenu('PIM');

    await expect(page).toHaveURL(/\/pim\//);
    await expect(page.getByRole('heading', { name: 'PIM' })).toBeVisible();
});
