import { test as setup, expect } from "../fixtures/test";

const authFile = "playwright/.auth/standard_user.json";

// Login in once through the actual login screen, then saves the session to a file
setup("log in as standard_user", async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login("standard_user", "secret_sauce");
    await expect(page).toHaveURL(/inventory\.html/);

    // Saves the cookies and browser storage, so other tests can start logged in.
    await page.context().storageState({ path: authFile });
})