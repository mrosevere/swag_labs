// Import from our own fixtures file, not "@playwright/test", so we get loginPage.
import { test, expect } from "../../fixtures/test";
// Import password from our users data file. We use the same password for all users.
import { PASSWORD } from "../../data/users";

// Happy path: the main login journey, using the standard demo account.
test("standard user can log in", async ({ page, loginPage }) => {
  await loginPage.goto();

  // Public demo credentials shown on the Swag Labs login page, not secrets.
  await loginPage.login("standard_user", PASSWORD);

  // Two checks: the URL shows we navigated, the title shows the page rendered.
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByTestId("title")).toHaveText("Products");
});


// Each row is one login attempt that should be rejected.
const rejectedLogins = [
  {
    name: "wrong password",
    username: "standard_user",
    password: "wrong_password",
    message: "Epic sadface: Username and password do not match any user in this service",
  },
  {
    name: "unknown username",
    username: "nobody",
    password: PASSWORD,
    message: "Epic sadface: Username and password do not match any user in this service",
  },
  {
    name: "usernames are case sensitive",
    username: "STANDARD_USER",
    password: PASSWORD,
    message: "Epic sadface: Username and password do not match any user in this service",
  },
  {
    name: "empty username",
    username: "",
    password: PASSWORD,
    message: "Epic sadface: Username is required",
  },
  {
    name: "empty password",
    username: "standard_user",
    password: "",
    message: "Epic sadface: Password is required",
  },
  {
    name: "locked out user",
    username: "locked_out_user",
    password: PASSWORD,
    message: "Epic sadface: Sorry, this user has been locked out.",
  },
];

// One test is generated per row. Test titles must be unique, hence `name`.
for (const { name, username, password, message } of rejectedLogins) {
  test(`login is rejected: ${name}`, async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(username, password);
    // The correct error message displays.
    await expect(loginPage.error).toHaveText(message);
    // We are still on the login screen.
    await expect(loginPage.loginButton).toBeVisible();
  });
}