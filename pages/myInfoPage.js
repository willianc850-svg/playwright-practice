function exactLabel(label) {
    const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`^${escaped}$`);
}

class MyInfoPage {
    constructor(page) {
        this.page = page;
        this.successToast = page.locator('.oxd-toast');
        this.personalDetailsTab = page.getByRole('link', { name: 'Personal Details' });
        this.contactDetailsTab = page.getByRole('link', { name: 'Contact Details' });
        this.emergencyContactsTab = page.getByRole('link', { name: 'Emergency Contacts' });
    }

    inputByLabel(label) {
        return this.page
            .locator('.oxd-input-group')
            .filter({ has: this.page.locator('.oxd-label', { hasText: exactLabel(label) }) })
            .locator('input')
            .first();
    }

    emergencyContactRow(name) {
        return this.page.locator('.oxd-table-card').filter({ hasText: name });
    }

    async goto() {
        const loaded = this.page.waitForResponse((response) => {
            return response.request().method() === 'GET'
                && response.ok()
                && response.url().includes('/personal-details');
        });
        await this.page.goto('/web/index.php/pim/viewMyDetails');
        await loaded;
    }

    async openTab(name) {
        const loaded = name === 'Contact Details'
            ? this.page.waitForResponse((response) => {
                return response.request().method() === 'GET'
                    && response.ok()
                    && response.url().includes('/contact-details');
            })
            : null;
        await this.page.getByRole('link', { name, exact: true }).click();
        if (loaded) {
            await loaded;
        }
    }

    async fillDriversLicense(value) {
        await this.inputByLabel("Driver's License Number").fill(value);
    }

    async fillMobile(value) {
        await this.inputByLabel('Mobile').fill(value);
    }

    async save() {
        await this.page.getByRole('button', { name: 'Save' }).first().click();
    }

    async addEmergencyContact(name, relationship, homeTelephone) {
        await this.page.getByRole('button', { name: 'Add' }).first().click();
        await this.inputByLabel('Name').fill(name);
        await this.inputByLabel('Relationship').fill(relationship);
        await this.inputByLabel('Home Telephone').fill(homeTelephone);
        await this.page.getByRole('button', { name: 'Save' }).click();
    }
}

module.exports = { MyInfoPage };
