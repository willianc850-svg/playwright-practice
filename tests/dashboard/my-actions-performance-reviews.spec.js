const { test, expect } = require('@playwright/test');
const { DashboardPage } = require('../../pages/dashboardPage');

test('My Actions Performance Reviews abre as avaliações pendentes', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.goto();
    await dashboard.openMyAction(/Performance Reviews? to Evaluate/);

    await expect(page).toHaveURL(/\/performance\/searchEvaluatePerformanceReview/);
    await expect(page.getByRole('heading', { name: 'Performance' })).toBeVisible();
});
