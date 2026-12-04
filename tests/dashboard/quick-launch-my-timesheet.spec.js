const { test, expect } = require('@playwright/test');
const { DashboardPage } = require('../../pages/dashboardPage');

test('Quick Launch My Timesheet abre o timesheet do usuário', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.goto();
    await dashboard.openQuickLaunch('My Timesheet');

    await expect(page).toHaveURL(/\/time\/viewMyTimesheet/);
    await expect(page.getByRole('heading', { name: 'My Timesheet' })).toBeVisible();
});
