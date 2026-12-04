const { test, expect } = require('@playwright/test');
const { DashboardPage } = require('../../pages/dashboardPage');

test('Quick Launch Leave List abre a lista de licenças', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.goto();
    await dashboard.openQuickLaunch('Leave List');

    await expect(page).toHaveURL(/\/leave\/viewLeaveList/);
    await expect(page.getByRole('heading', { name: 'Leave List' })).toBeVisible();
});
