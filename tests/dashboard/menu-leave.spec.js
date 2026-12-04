const { test, expect } = require('@playwright/test');
const { DashboardPage } = require('../../pages/dashboardPage');

test('Menu Leave abre o módulo Leave', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.goto();
    await dashboard.openMenu('Leave');

    await expect(page).toHaveURL(/\/leave\//);
    await expect(page.getByRole('heading', { name: 'Leave', exact: true })).toBeVisible();
});
