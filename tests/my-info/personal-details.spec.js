const { test, expect } = require('@playwright/test');
const { MyInfoPage } = require('../../pages/myInfoPage');

test('Personal Details persiste o Driver\'s License Number', async ({ page }) => {
    const myInfo = new MyInfoPage(page);
    const licenseNumber = `DL${Date.now()}`;

    await myInfo.goto();
    await myInfo.fillDriversLicense(licenseNumber);
    await myInfo.save();

    await expect(myInfo.successToast).toContainText('Successfully Updated');

    await page.reload();

    await expect(myInfo.inputByLabel("Driver's License Number")).toHaveValue(licenseNumber);
});
