import{Page, Locator} from "@playwright/test";
export class CartPage{
    readonly page: Page;
    readonly productName: Locator;
    constructor(page: Page){
        this.page = page;
        this.productName = page.locator("//a[normalize-space()='Blue Top']");
    }
}