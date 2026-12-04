class PimPage {
    constructor(page) {
        this.page = page;
        this.firstNameInput = page.getByPlaceholder('First Name');
        this.lastNameInput = page.getByPlaceholder('Last Name');
        this.employeeIdInput = page
            .locator('.oxd-input-group')
            .filter({ has: page.locator('.oxd-label', { hasText: /^Employee Id$/ }) })
            .locator('input');
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.searchButton = page.getByRole('button', { name: 'Search' });
        this.successToast = page.locator('.oxd-toast');
    }

    employeeRow(employeeId) {
        return this.page.locator('.oxd-table-card').filter({ hasText: employeeId });
    }

    async gotoEmployeeList() {
        await this.page.goto('/web/index.php/pim/viewEmployeeList');
    }

    async gotoAddEmployee() {
        await this.page.goto('/web/index.php/pim/addEmployee');
    }

    async addEmployee({ firstName, lastName, employeeId }) {
        await this.firstNameInput.waitFor();
        await this.page.waitForFunction(() => {
            const group = [...document.querySelectorAll('.oxd-input-group')].find((item) => {
                return item.querySelector('.oxd-label')?.textContent?.trim() === 'Employee Id';
            });
            return group?.querySelector('input')?.value?.trim();
        });
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.employeeIdInput.fill(employeeId);
        await this.saveButton.click();
    }

    async searchByEmployeeId(employeeId) {
        await this.employeeIdInput.fill(employeeId);
        await this.searchButton.click();
    }
}

module.exports = { PimPage };
