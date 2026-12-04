const { test, expect } = require('@playwright/test');
const { DashboardPage } = require('../../pages/dashboardPage');

test('My Actions Pending Self Review abre a autoavaliação', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.goto();
    await dashboard.openMyAction(/Pending Self Reviews?/);

    await expect(page).toHaveURL(/\/performance\/myPerformanceReview/);
    await expect(page.getByRole('heading', { name: 'Performance' })).toBeVisible();
});
