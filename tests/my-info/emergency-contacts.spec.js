const { test, expect } = require('@playwright/test');
const { MyInfoPage } = require('../../pages/myInfoPage');

test('Emergency Contacts persiste um novo contato', async ({ page }) => {
    const myInfo = new MyInfoPage(page);
    const contactName = `EC${Date.now()}`;
    const relationship = 'Friend';
    const homeTelephone = `8${Date.now().toString().slice(-9)}`;

    await myInfo.goto();
    await myInfo.openTab('Emergency Contacts');

    await expect(page).toHaveURL(/\/pim\/viewEmergencyContacts\//);

    await myInfo.addEmergencyContact(contactName, relationship, homeTelephone);

    await expect(myInfo.successToast).toContainText('Successfully Saved');

    await page.reload();

    await expect(myInfo.emergencyContactRow(contactName)).toContainText(contactName);
    await expect(myInfo.emergencyContactRow(contactName)).toContainText(relationship);
    await expect(myInfo.emergencyContactRow(contactName)).toContainText(homeTelephone);
});
