const { test, expect } = require('@playwright/test');
const { DashboardPage, QUICK_LAUNCHES } = require('../../pages/dashboardPage');

test('Dashboard carrega com os atalhos de Quick Launch', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.goto();

    await expect(page).toHaveURL(/\/dashboard\/index/);
    await expect(dashboard.heading).toBeVisible();

    for (const name of QUICK_LAUNCHES) {
        await expect(dashboard.quickLaunch(name)).toBeVisible();
    }
});
