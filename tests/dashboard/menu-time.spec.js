const { test, expect } = require('@playwright/test');
const { DashboardPage } = require('../../pages/dashboardPage');

test('Menu Time abre o módulo Time', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.goto();
    await dashboard.openMenu('Time');

    await expect(page).toHaveURL(/\/time\//);
    await expect(page.getByRole('heading', { name: 'Time', exact: true })).toBeVisible();
});
