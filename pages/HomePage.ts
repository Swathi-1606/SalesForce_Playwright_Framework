import { expect, Locator, Page } from '@playwright/test';

export class HomePage {

    readonly page: Page;
    readonly appLauncher: Locator;
    readonly searchBox: Locator;
    readonly accounts: Locator;
    readonly newButton: Locator;
    readonly accountName: Locator;
    readonly phone: Locator;
    readonly website: Locator;
    readonly billingStreet: Locator;
    readonly billingCity: Locator;
    readonly billingState: Locator;
    readonly billingZip: Locator;
    readonly billingCountry: Locator;
    readonly saveButton: Locator;
    readonly toastMessage: Locator;

    constructor(page: Page) {

        this.page = page;

        this.appLauncher = page.getByRole('button', { name: 'App Launcher' });
        this.searchBox = page.locator('//input[@placeholder="Search apps and items..."]');
        this.accounts = page.getByRole('option', { name: 'Accounts' });
        this.newButton = page.getByRole('button', { name: 'New' });
        this.accountName = page.getByRole('textbox', { name: 'Account Name' });
        this.phone = page.getByRole('textbox', { name: 'Phone' });
        this.website = page.getByLabel('Website');

        this.billingStreet = page.getByLabel('Billing Street');
        this.billingCity = page.getByLabel('Billing City');
        this.billingState = page.getByRole('combobox', {name: 'Billing State/Province'});
        this.billingZip = page.getByLabel('Billing Zip/Postal Code');
        this.billingCountry = page.getByRole('combobox', {name: 'Billing Country'});
        this.saveButton = page.getByRole('button', {name: 'Save',exact: true});
        this.toastMessage = page.getByText('was created');
        
    }


    async verifyHomePage() {

        await expect(this.appLauncher).toBeVisible();

    }

    async clickAppLauncher() {

        await this.appLauncher.click();

    }
    async searchApp(appName: string) {
        await this.searchBox.fill(appName);
    }
    async clickAccounts() {

        await this.accounts.click();

    }
    async clickNew() {

    await this.newButton.click();

}
async createAccount(name: string,phone: string,website: string,street: string,city: string,
    state: string,zip: string,country: string
) {

    await this.accountName.fill(name);
    await this.phone.fill(phone);
    await this.website.fill(website);

    await this.billingStreet.fill(street);
    await this.billingCity.fill(city);
    await this.billingState.fill(state);
    await this.billingZip.fill(zip);
    await this.billingCountry.fill(country);

    await this.saveButton.click();

}
async verifyAccountCreated() {

    await expect(this.toastMessage).toBeVisible();

}


}