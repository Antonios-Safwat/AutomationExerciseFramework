import { test , expect} from "@playwright/test";
import { POManager } from "../../pages/poManager";
 let poManager: POManager;


test.describe("Cart Page Tests", () => {
    test.beforeEach(async ({ page }) => {
        poManager = new POManager(page);
        await poManager.getHomePage().open();
        await poManager.getHomePage().clickProductsButton();
    })
    test("Verify that user is able to add product to cart", async () => {
        await poManager.getProductsPage().searchProduct("Blue Top");
        await poManager.getProductsPage().viewProductDetails("Blue Top");
        await poManager.getViewProductPage().addToCart();
        await poManager.getViewProductPage().cartButtonClick();
        await expect(poManager.getCartPage().productName).toHaveText("Blue Top");
       
    })
       
})