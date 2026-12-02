import { test as base } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";

// Custom fixtures added on top of playwright's built-in ones
type MyFixtures = {
    loginPage: LoginPage;
    inventoryPage: InventoryPage;
}

// Extends Playwright's "test", which already provides "page", "request" etc
export const test = base.extend<MyFixtures>({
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
});

// Re-exported so tests need only one import line.
export { expect } from "@playwright/test";
