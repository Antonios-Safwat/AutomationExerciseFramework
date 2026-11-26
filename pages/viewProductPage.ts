import {Page , Locator} from "@playwright/test";

export class ViewProductPage{
    readonly page: Page;
    readonly productName: Locator;
    readonly availability: Locator;
    readonly addToCartButton: Locator;
    readonly cartButton: Locator;

    constructor(page: Page){
        this.page = page;
        this.cartButton = page.locator("//u[normalize-space()='View Cart']");
        this.addToCartButton = page.getByRole('button', {
    name: 'Add to cart'
});
        this.productName = page.locator("div[class='product-information'] h2");
        this.availability = page.locator("body > section:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > p:nth-child(6)");
    }
    async addToCart(){
        await this.addToCartButton.click();
    }
    async cartButtonClick(){
        await this.cartButton.click();
    }
}