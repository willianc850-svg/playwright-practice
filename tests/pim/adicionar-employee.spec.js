const { test, expect } = require('@playwright/test');
const { PimPage } = require('../../pages/pimPage');

test('Adiciona um employee e ele aparece na lista', async ({ page }) => {
    const pim = new PimPage(page);
    const suffix = Date.now().toString().slice(-7);
    const firstName = `Fn${suffix}`;
    const lastName = `Ln${suffix}`;
    const employeeId = `E${suffix}`;

    await pim.gotoAddEmployee();
    await pim.addEmployee({ firstName, lastName, employeeId });

    await expect(pim.successToast).toContainText('Successfully Saved');
    await expect(page).toHaveURL(/\/pim\/viewPersonalDetails\/empNumber\/\d+/);

    await pim.gotoEmployeeList();
    await pim.searchByEmployeeId(employeeId);

    await expect(pim.employeeRow(employeeId)).toContainText(firstName);
    await expect(pim.employeeRow(employeeId)).toContainText(lastName);
});
