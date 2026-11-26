import{test, expect} from "@playwright/test";
import { POManager } from "../../pages/poManager";
    let poManager: POManager;

test.describe("View Product Page", () => {
    test.beforeEach(async ({ page }) => {
        poManager = new POManager(page);
        await poManager.getHomePage().open();
        await poManager.getHomePage().clickProductsButton();
        
    })
    test("Verify that user is able to view product details", async () => {
        await poManager.getProductsPage().searchProduct("Blue Top");
        await poManager.getProductsPage().viewProductDetails("Blue Top");
        await expect(poManager.getViewProductPage().productName).toHaveText("Blue Top");
        await expect(poManager.getViewProductPage().availability).toHaveText("Availability: In Stock");
    })
})