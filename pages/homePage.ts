import {Page , Locator} from '@playwright/test';
export class HomePage {
    readonly page: Page;
    readonly signUpLoginButton: Locator;
    readonly loggoutButton: Locator;
    readonly productsButton: Locator;
    
    constructor(page: Page) {
        this.page = page;
        this.signUpLoginButton = page.locator("a[href='/login']");
        this.loggoutButton = page.locator("a[href='/logout']");
        this.productsButton = page.locator("a[href='/products']");}
    async open(){
        await this.page.goto('/');
    }
    async clickSignupLoginButton(){
        await this.signUpLoginButton.click();
    }
    async clickLogoutButton(){
        await this.loggoutButton.click();
    }
    async clickProductsButton(){
        await this.productsButton.click();
    }
}