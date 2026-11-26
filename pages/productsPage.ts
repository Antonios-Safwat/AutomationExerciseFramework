import{Page, Locator} from "@playwright/test";

export class ProductsPage {
    readonly page: Page;
    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly productCards: Locator;
    

    constructor(page: Page){
        this.page = page;
        this.searchInput = page.locator("#search_product");
        this.searchButton = page.locator("#submit_search");
        this.productCards = page.locator('.features_items .col-sm-4');
    
    }
    async searchProduct(productName: string){
        await this.searchInput.fill(productName);
        await this.searchButton.click();
    }
    async viewProductDetails(productName: string){
    const productCard = this.productCards.filter({
        hasText: productName
    });

    const viewProductLink = productCard.getByRole('link', {
        name: 'View Product'
    });

    await viewProductLink.click();
}
    
}
