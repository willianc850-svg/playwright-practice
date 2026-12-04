const { test, expect } = require('@playwright/test');
const { DashboardPage } = require('../../pages/dashboardPage');

test('Menu Recruitment abre o módulo Recruitment', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.goto();
    await dashboard.openMenu('Recruitment');

    await expect(page).toHaveURL(/\/recruitment\//);
    await expect(page.getByRole('heading', { name: 'Recruitment' })).toBeVisible();
});
