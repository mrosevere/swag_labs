import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { CartPage } from "../pages/CartPage";
import { CheckoutPage } from "../pages/CheckoutPage";
import { InventoryPage } from "../pages/InventoryPage";
import { KNOWN_DEFECTS } from "../data/known-defects";

// Custom fixtures added on top of playwright's built-in ones
type MyFixtures = {
    loginPage: LoginPage;
    inventoryPage: InventoryPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
    knownDefect: void;
    signedInAs: void;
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


    // Runs only when a test asks for { cartPage }
    cartPage: async ({ page }, use) => {
        const cartPage = new CartPage(page);

    // Hand it to the test. The test runs while we wait here.
    await use(cartPage);
    },

    // Runs only when a test asks for { checkoutPage }
    checkoutPage: async ({ page }, use) => {
        const checkoutPage = new CheckoutPage(page);

    // Hand it to the test. The test runs while we wait here.
    await use(checkoutPage);
    },

    // A setting each project can choose. Defaults to standard_user.
    username: ["standard_user", { option: true }],

    // Runs before every test. Projects that start logged in must really be
    // logged in as the user their name says. If not, fail straight away.
    signedInAs: [
        async ({ context, username }, use, testInfo) => {
            // Only projects with a saved login (the shop ones) are checked.
            if (testInfo.project.use.storageState) {
                const cookies = await context.cookies();
                const session = cookies.find((cookie) => cookie.name === "session-username");
                expect(
                    session?.value,
                    `project "${testInfo.project.name}" should be logged in as ${username}`,
            ).toBe(username);
        }
        await use();
    },
    { auto: true },
  ],

    // Runs automatically before every test. If this test is on the known-defects
    // list for this user, tell Playwright to expect it to fail.
    knownDefect: [
        async ({ username, signedInAs }, use, testInfo) => {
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
export { expect };


export type MyOptions = { username: string };
