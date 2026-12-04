const { test, expect } = require('@playwright/test');
const { DashboardPage } = require('../../pages/dashboardPage');

test('Quick Launch Assign Leave abre a tela de atribuir licença', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.goto();
    await dashboard.openQuickLaunch('Assign Leave');

    await expect(page).toHaveURL(/\/leave\/assignLeave/);
    await expect(page.getByRole('heading', { name: 'Assign Leave' })).toBeVisible();
});
