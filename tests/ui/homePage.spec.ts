import {expect, test} from '@playwright/test';
import {POManager} from '../../pages/poManager';


test("Verify that user can navigate to login page", async ({page}) => {
    const poManager = new POManager(page);
    await poManager.getHomePage().open()
    await poManager.getHomePage().clickSignupLoginButton();
    await expect(page).toHaveURL(/.*login/);
});