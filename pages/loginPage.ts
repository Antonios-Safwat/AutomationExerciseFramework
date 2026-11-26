import {expect, Locator , Page} from '@playwright/test';
export class LoginPage {
    readonly page: Page;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly invalidLoginErrorMessage: Locator;
    constructor(page: Page) {
        this.page = page;
        this.emailInput = page.locator('[data-qa="login-email"]');
        this.passwordInput = page.locator("input[placeholder='Password']");
        this.loginButton = page.locator("button[data-qa='login-button']");
        this.invalidLoginErrorMessage = page.getByText("Your email or password is incorrect!");
    }
    async login(email: string, password: string) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
    async verifyInvalidLoginErrorMessage(){
        await expect(this.invalidLoginErrorMessage).toBeVisible();
    }
    

}