import { test, expect } from "../../fixtures/test";

// Pages that should only be reachable when logged in.
const protectedPages = [
  "/inventory.html",
  "/cart.html",
  "/checkout-step-one.html",
  "/checkout-step-two.html",
  "/checkout-complete.html",
];

test.describe("Logged-out access", () => {
  for (const path of protectedPages) {
    test(`logged out: ${path} sends you to the login page`, async ({ page, loginPage }) => {
      // Go straight to the page without logging in.
      await page.goto(path);

      // We should end up on the login page, with a message explaining why.
      await expect(loginPage.loginButton).toBeVisible();
      await expect(loginPage.error).toContainText("when you are logged in");
    });
  }
});