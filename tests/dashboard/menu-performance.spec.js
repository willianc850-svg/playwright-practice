const { test, expect } = require('@playwright/test');
const { DashboardPage } = require('../../pages/dashboardPage');

test('Menu Performance abre o módulo Performance', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.goto();
    await dashboard.openMenu('Performance');

    await expect(page).toHaveURL(/\/performance\//);
    await expect(page.getByRole('heading', { name: 'Performance' })).toBeVisible();
});
