import {test , expect} from '@playwright/test';
import {POManager} from '../../pages/poManager';
import TsData from '../../testData/testUser';
let poManager: POManager;


test.describe('Login Page Tests', () => {
    test.beforeEach("this test runs before each test", async ({page}) => {
    poManager = new POManager(page);
    await poManager.getHomePage().open();
    await poManager.getHomePage().clickSignupLoginButton();
})
    test('Verify that user can login with valid credentials', async ({page}) => {
        await poManager.getLoginPage().login(TsData.email,TsData.password);
        await expect(page.getByText("Logged in as ")).toBeVisible();
    })
    test('Verify that user cannot login with invalid credentials', async ({page}) => {
        await poManager.getLoginPage().login(TsData.email,TsData.invalidPassword);
        await poManager.getLoginPage().verifyInvalidLoginErrorMessage();
    })
    test ('Verify that user session persists after page refresh', async ({page}) => {
      await poManager.getLoginPage().login(TsData.email,TsData.password);
      await page.reload();
      await expect(page.getByText("Logged in as ")).toBeVisible();  
    })
    test('Verify that user can logout successfully', async ({page}) => {
        await poManager.getLoginPage().login(TsData.email,TsData.password);
        await poManager.getHomePage().clickLogoutButton();
        await expect(page.getByText("Login to your account")).toBeVisible();
    })
});