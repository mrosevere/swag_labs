import { defineConfig, devices } from "@playwright/test";
import { SHOPPER_USERS, authFile } from "./data/users";
import type { MyOptions } from "./fixtures/test";

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from "dotenv";
// import path from "path";
// dotenv.config({ path: path.resolve(__dirname, ".env") });

/**
 * See https://playwright.dev/docs/test-configuration.
 */

// Builds one shop project: one user on one browser, starting already logged in.
function shopProject(username: string, browser: string, device: object) {
  return {
    name: `${username}-${browser}`,
    testDir: "./tests/shop",
    use: { ...device, storageState: authFile(username), username },
    dependencies: ["setup"],
  };
}

// Builds one smoke project: the purchase journey, as standard_user, on one browser.
function smokeProject(browser: string, device: object) {
  return {
    name: `smoke-${browser}`,
    testDir: "./tests/smoke",
    use: { ...device, storageState: authFile("standard_user"), username: "standard_user" },
    dependencies: ["setup"],
  };
}

export default defineConfig<MyOptions>({
  testDir: "./tests",
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: "html",
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto("")`. */
    baseURL: "https://saucedemo.com",
    // testIdAttribute makes page.getByTestId("username") look for data-test="username"
    testIdAttribute: "data-test",
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: "on-first-retry",
  },

  // Each project runs a set of tests under its own starting conditions.
 projects: [
    // Logs in as each user once and saves each session to a file.
    { name: "setup", testMatch: /auth\.setup\.ts/ },

    // Every user runs the shop tests on Chromium.
    ...SHOPPER_USERS.map((user) => shopProject(user, "chromium", devices["Desktop Chrome"])),

    // standard_user is the reference user, so it also runs on the other browsers.
    shopProject("standard_user", "firefox", devices["Desktop Firefox"]),
    shopProject("standard_user", "webkit", devices["Desktop Safari"]),
    smokeProject("chromium", devices["Desktop Chrome"]),
    smokeProject("firefox", devices["Desktop Firefox"]),
    smokeProject("webkit", devices["Desktop Safari"]),

    // Login tests start logged OUT, so no saved session and no user.
    { name: "login-chromium", testDir: "./tests/login", use: { ...devices["Desktop Chrome"] } },
    { name: "login-firefox", testDir: "./tests/login", use: { ...devices["Desktop Firefox"] } },
    { name: "login-webkit", testDir: "./tests/login", use: { ...devices["Desktop Safari"] } },

    // Example API tests. They are skipped unless API_BASE_URL is set.
    { name: "api", testDir: "./tests/api", use: { baseURL: process.env.API_BASE_URL } },

    
    /* Test against mobile viewports. */
    // {
    //   name: "Mobile Chrome",
    //   use: { ...devices["Pixel 5"] },
    // },
    // {
    //   name: "Mobile Safari",
    //   use: { ...devices["iPhone 12"] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: "Microsoft Edge",
    //   use: { ...devices["Desktop Edge"], channel: "msedge" },
    // },
    // {
    //   name: "Google Chrome",
    //   use: { ...devices["Desktop Chrome"], channel: "chrome" },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: "npm run start",
  //   url: "http://localhost:3000",
  //   reuseExistingServer: !process.env.CI,
  // },
});
