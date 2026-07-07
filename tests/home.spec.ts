import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('Verify Home Page', async ({ page }) => {

    const homePage = new HomePage(page);

    await page.goto('/');

    await homePage.verifyHomePage();
    await homePage.clickAppLauncher();
    await homePage.searchApp('Accounts');
    await homePage.clickAccounts();
    await homePage.clickNew();
    await homePage.createAccount('Playwright Demo','9876543210','https://playwright.dev',
        'Anna Nagar','Chennai','Tamil Nadu','600040','India');
    await homePage.verifyAccountCreated();

});