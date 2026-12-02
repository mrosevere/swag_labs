import { test as base } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { KNOWN_DEFECTS } from "../data/known-defects";

// Custom fixtures added on top of playwright's built-in ones
type MyFixtures = {
    loginPage: LoginPage;
    inventoryPage: InventoryPage;
    knownDefect: void;
}

// Extends Playwright's "test", which already provides "page", "request" etc
export const test = base.extend<MyFixtures & MyOptions>({
    // Runs only when a test asks for { loginPage }.
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
    
    // Hand it to the test. The test runs while we wait here.
    await use(loginPage);
    },

    // Runs only when a test asks for { inventoryPage }
    inventoryPage: async ({ page }, use) => {
        const inventoryPage = new InventoryPage(page);

    // Hand it to the test. The test runs while we wait here.
    await use(inventoryPage);
    },

    // A setting each project can choose. Defaults to standard_user.
    username: ["standard_user", { option: true }],

    // Runs automatically before every test. If this test is on the known-defects
    // list for this user, tell Playwright to expect it to fail.
    knownDefect: [
        async ({ username }, use, testInfo) => {
            const defect = KNOWN_DEFECTS.find(
                (d) => d.tests.includes(testInfo.title) && (d.users === "all" || d.users.includes(username)),
            );
            if (defect) {
                testInfo.fail(true, `${defect.id}: ${defect.summary}`);
            }
            await use();
        },
    { auto: true },
  ],
});

// Re-exported so tests need only one import line.
export { expect } from "@playwright/test";


export type MyOptions = { username: string };
