import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {

    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.username = page.locator('#username');
        this.password = page.locator('#password');
        this.loginButton = page.locator('#Login');
    }

    async enterUsername(userName: string) {
    console.log("Entering:", userName);
    await this.username.fill(userName);
}

    async enterPassword(passWord: string) {
        await this.password.fill(passWord);
    }

    async clickLogin() {
        await this.loginButton.click();
    }

    async login(userName: string, passWord: string) {
        await this.enterUsername(userName);
        await this.enterPassword(passWord);
        await this.clickLogin();
    }

}