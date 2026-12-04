const { test, expect } = require('@playwright/test');
const { DashboardPage } = require('../../pages/dashboardPage');

test('My Actions Candidate to Interview abre os candidatos para entrevista', async ({ page }) => {
    test.setTimeout(120_000);
    const suffix = Date.now().toString().slice(-7);
    const dashboard = new DashboardPage(page);

    await page.goto('/web/index.php/recruitment/addCandidate');
    await page.getByPlaceholder('First Name').fill(`Int${suffix}`);
    await page.getByPlaceholder('Last Name').fill('Candidate');
    await page.locator('.oxd-input-group').filter({
        has: page.locator('.oxd-label', { hasText: /^Email$/ }),
    }).locator('input').fill(`int${suffix}@example.com`);
    await page.locator('.oxd-input-group').filter({
        has: page.locator('.oxd-label', { hasText: /^Vacancy$/ }),
    }).locator('.oxd-select-text').click();
    await page.getByRole('option', { name: 'QA Tester' }).click();
    await page.getByRole('button', { name: 'Save' }).click();

    await page.getByRole('button', { name: 'Shortlist' }).click();
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.locator('.oxd-toast')).toContainText('Successfully');

    await page.getByRole('button', { name: 'Schedule Interview' }).click();
    await page.locator('.oxd-input-group').filter({
        has: page.locator('.oxd-label', { hasText: /^Interview Title$/ }),
    }).locator('input').fill(`Screen ${suffix}`);
    const interviewer = page.locator('.oxd-input-group').filter({
        has: page.locator('.oxd-label', { hasText: /^Interviewer$/ }),
    }).locator('input');
    await interviewer.pressSequentially('Ranga', { delay: 40 });
    await page.locator('.oxd-autocomplete-option').filter({ hasText: 'Ranga' }).first().click();
    await page.locator('.oxd-input-group').filter({
        has: page.locator('.oxd-label', { hasText: /^Date$/ }),
    }).locator('input').fill('2026-15-12');
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.locator('.oxd-toast')).toContainText('Successfully');

    await dashboard.goto();
    await dashboard.openMyAction(/Candidates? to Interview/);

    await expect(page).toHaveURL(/\/recruitment\/viewCandidates\?statusId=4/);
    await expect(page.getByRole('heading', { name: 'Recruitment', exact: true })).toBeVisible();
});
