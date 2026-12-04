const { test, expect } = require('@playwright/test');
const { MyInfoPage } = require('../../pages/myInfoPage');

test('Contact Details persiste o Mobile', async ({ page }) => {
    const myInfo = new MyInfoPage(page);
    const mobile = `9${Date.now().toString().slice(-9)}`;

    await myInfo.goto();
    await myInfo.openTab('Contact Details');

    await expect(page).toHaveURL(/\/pim\/contactDetails\//);

    await myInfo.fillMobile(mobile);
    await myInfo.save();

    await expect(myInfo.successToast).toContainText(/Successfully/);

    await page.reload();

    await expect(myInfo.inputByLabel('Mobile')).toHaveValue(mobile);
});
