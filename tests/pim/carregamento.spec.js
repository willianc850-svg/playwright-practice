const { test, expect } = require('@playwright/test');
const { PimPage } = require('../../pages/pimPage');

test('PIM carrega a lista de employees', async ({ page }) => {
    const pim = new PimPage(page);

    await pim.gotoEmployeeList();

    await expect(page).toHaveURL(/\/pim\/viewEmployeeList/);
    await expect(page.getByRole('heading', { name: 'Employee Information' })).toBeVisible();
    await expect(page.locator('.oxd-table-header-cell', { hasText: 'Id' }).first()).toBeVisible();
    await expect(page.locator('.oxd-table-header-cell', { hasText: 'First (& Middle) Name' })).toBeVisible();
    await expect(page.locator('.oxd-table-header-cell', { hasText: 'Last Name' })).toBeVisible();
});
