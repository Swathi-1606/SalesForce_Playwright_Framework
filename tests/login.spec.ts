import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Verify Salesforce Login', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await page.goto('/');

    /* await loginPage.login(
        process.env.S_USERNAME!,
        process.env.S_PASSWORD!
    );
    console.log("Username:", process.env.S_USERNAME);
    console.log("Password:", process.env.S_PASSWORD); */

     // Assertion
    await expect(page.getByRole('button', { name: 'App Launcher' })).toBeVisible();

});