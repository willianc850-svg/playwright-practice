const { test, expect } = require('@playwright/test');
const { DashboardPage } = require('../../pages/dashboardPage');

test('Menu Claim abre o módulo Claim', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.goto();
    await dashboard.openMenu('Claim');

    await expect(page).toHaveURL(/\/claim\//);
    await expect(page.getByRole('heading', { name: 'Claim', exact: true })).toBeVisible();
});
