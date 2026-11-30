import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

// Happy path: the main login journey, using the standard demo account.
test("standard user can log in", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();

  // Public demo credentials shown on the Swag Labs login page, not secrets.
  await loginPage.login("standard_user", "secret_sauce");

  // Two checks: the URL shows we navigated, the title shows the page rendered.
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByTestId("title")).toHaveText("Products");
});