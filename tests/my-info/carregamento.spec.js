const { test, expect } = require('@playwright/test');
const { MyInfoPage } = require('../../pages/myInfoPage');

test('My Info carrega os dados pessoais', async ({ page }) => {
    const myInfo = new MyInfoPage(page);

    await myInfo.goto();

    await expect(page).toHaveURL(/\/pim\/viewPersonalDetails\/empNumber\/\d+/);
    await expect(page.getByRole('heading', { name: 'Personal Details' })).toBeVisible();
    await expect(myInfo.personalDetailsTab).toBeVisible();
    await expect(myInfo.contactDetailsTab).toBeVisible();
    await expect(myInfo.emergencyContactsTab).toBeVisible();
});
