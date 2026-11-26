import { type Page} from "@playwright/test";
import {HomePage} from "./homePage";
import {LoginPage} from "./loginPage";
import {ProductsPage} from "./productsPage";
import {ViewProductPage} from "./viewProductPage";
import {CartPage} from "./cartPage";

export class POManager{
    private readonly page: Page;
    private readonly homePage: HomePage;
    private readonly loginPage: LoginPage;
    private readonly productsPage: ProductsPage;
    private readonly viewProductPage: ViewProductPage;
    private readonly cartPage: CartPage;

    constructor(page: Page){
        this.page = page;
        this.homePage = new HomePage(page);
        this.loginPage = new LoginPage(page);
        this.productsPage = new ProductsPage(page);
        this.viewProductPage = new ViewProductPage(page);
        this.cartPage = new CartPage(page);

    }
    getHomePage(){
        return this.homePage;
    }
    getLoginPage(){
        return this.loginPage;
    }
    getProductsPage(){
        return this.productsPage;
    }
    getViewProductPage(){
        return this.viewProductPage;
    }
    getCartPage(){
        return this.cartPage;
    }

}