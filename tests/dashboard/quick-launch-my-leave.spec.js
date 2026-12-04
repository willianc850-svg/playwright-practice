const { test, expect } = require('@playwright/test');
const { DashboardPage } = require('../../pages/dashboardPage');

test('Quick Launch My Leave abre as licenças do usuário', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.goto();
    await dashboard.openQuickLaunch('My Leave');

    await expect(page).toHaveURL(/\/leave\/viewMyLeaveList/);
    await expect(page.getByRole('heading', { name: 'My Leave List' })).toBeVisible();
});
