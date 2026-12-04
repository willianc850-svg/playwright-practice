const { test, expect } = require('@playwright/test');
const { DashboardPage } = require('../../pages/dashboardPage');

test('Quick Launch Timesheets abre a tela de timesheets', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.goto();
    await dashboard.openQuickLaunch('Timesheets');

    await expect(page).toHaveURL(/\/time\/viewEmployeeTimesheet/);
    await expect(page.getByRole('heading', { name: 'Select Employee' })).toBeVisible();
});
