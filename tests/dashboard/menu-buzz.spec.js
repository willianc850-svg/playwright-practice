const { test, expect } = require('@playwright/test');
const { DashboardPage } = require('../../pages/dashboardPage');

test('Menu Buzz abre o módulo Buzz', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.goto();
    await dashboard.openMenu('Buzz');

    await expect(page).toHaveURL(/\/buzz\//);
    await expect(page.getByRole('heading', { name: 'Buzz' })).toBeVisible();
});
