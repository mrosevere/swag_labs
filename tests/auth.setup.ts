import { test as setup, expect } from "../fixtures/test";
import { PASSWORD, SHOPPER_USERS, authFile } from "../data/users";
import { LoginPage } from "../pages/LoginPage";

// One setup test per user: log in through the real login screen and save the session.
for (const username of SHOPPER_USERS) {
    setup(`log in as ${username}`, async ({ page, loginPage}) => {
        // performance_glitch_user is deliberately slow to log in
        setup.setTimeout(45_000);

        await loginPage.goto();
        await loginPage.login(username, PASSWORD);
        await expect(page).toHaveURL(/inventory\.html/);

        await page.context().storageState({ path: authFile(username) });
    });
};
