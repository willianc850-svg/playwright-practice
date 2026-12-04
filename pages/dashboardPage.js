const QUICK_LAUNCHES = [
    'Assign Leave',
    'Leave List',
    'Timesheets',
    'Apply Leave',
    'My Leave',
    'My Timesheet',
];

class DashboardPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Dashboard' });
        this.upgradeLink = page.getByRole('link', { name: 'Upgrade' });
    }

    quickLaunch(name) {
        return this.page.getByRole('button', { name, exact: true });
    }

    menuItem(name) {
        return this.page.getByRole('link', { name, exact: true });
    }

    myAction(label) {
        return this.page
            .locator('.orangehrm-todo-list-item')
            .filter({ hasText: label })
            .locator('p');
    }

    async goto() {
        await this.page.goto('/web/index.php/dashboard/index');
    }

    async openQuickLaunch(name) {
        await this.quickLaunch(name).click();
    }

    async openMenu(name) {
        await this.menuItem(name).click();
    }

    async openMyAction(label) {
        await this.myAction(label).click();
    }
}

module.exports = { DashboardPage, QUICK_LAUNCHES };
