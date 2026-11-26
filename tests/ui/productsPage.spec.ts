import{test, expect} from "@playwright/test";
import {ProductsPage} from "../../pages/productsPage";
import {HomePage} from "../../pages/homePage";
let productsPage: ProductsPage;
let homePage: HomePage;


test.describe('Products Page Tests', () => {
    test.beforeEach("this test runs before each test", async ({page}) => {
    homePage = new HomePage(page);
    productsPage = new ProductsPage(page);
    await homePage.open();
    await homePage.clickProductsButton();
});
test('Verify user can search for a product', async ({ page }) => {
    await productsPage.searchProduct('POLO');
    await expect(page).toHaveURL(/products\?search=POLO/);
})
test('Verify user cannot find a non-existing product', async ({ page }) => {
    await productsPage.searchProduct('NonExistingProduct');
    await expect(productsPage.productCards).toHaveCount(0);
});
})