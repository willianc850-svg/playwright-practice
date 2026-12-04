const { test, expect } = require('@playwright/test');
const { DashboardPage } = require('../../pages/dashboardPage');

test('Menu Maintenance abre a tela de acesso do administrador', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.goto();
    await dashboard.openMenu('Maintenance');

    await expect(page).toHaveURL(/\/maintenance\//);
    await expect(page.getByRole('heading', { name: 'Administrator Access' })).toBeVisible();
});
