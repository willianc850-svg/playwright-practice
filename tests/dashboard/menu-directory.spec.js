const { test, expect } = require('@playwright/test');
const { DashboardPage } = require('../../pages/dashboardPage');

test('Menu Directory abre o diretório', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.goto();
    await dashboard.openMenu('Directory');

    await expect(page).toHaveURL(/\/directory\//);
    await expect(page.getByRole('heading', { name: 'Directory', exact: true, level: 5 })).toBeVisible();
});
