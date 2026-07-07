import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Verify Salesforce Login', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await page.goto(process.env.LOGIN_URL!);

    await loginPage.login(
        process.env.S_USERNAME!,
        process.env.S_PASSWORD!
    );

    await page.pause();

    await expect(page.getByRole('button', { name: 'App Launcher' })).toBeVisible();

    await page.context().storageState({
        path: 'playwright/.auth/user.json'
    });

});