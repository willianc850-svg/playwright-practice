const { test, expect } = require('@playwright/test');
const { DashboardPage } = require('../../pages/dashboardPage');

test('Quick Launch Apply Leave abre a tela de solicitar licença', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.goto();
    await dashboard.openQuickLaunch('Apply Leave');

    await expect(page).toHaveURL(/\/leave\/applyLeave/);
    await expect(page.getByRole('heading', { name: 'Apply Leave' })).toBeVisible();
});
