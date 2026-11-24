const { test, expect } = require('@playwright/test')
test.describe('Cenario de Login', () => {
    test('Login com sucesso', async ({ page }) => {
        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        await page.getByRole('textbox', { name: 'Username' }).fill('Admin')
        await page.getByRole('textbox', { name: 'Password' }).fill('admin123')
        await page.getByRole('button', { name: 'Login' }).click()
        await page.waitForURL('**/dashboard/index')
        await expect(page).toHaveURL(/dashboard\/index/)
        await page.getByRole('heading', { name: 'Dashboard' }).waitFor()
    })

    test('Login com sucesso com Page Objects', async ({ page }) => {

    })
})