import { defineConfig, devices } from "@playwright/test";
import { SHOPPER_USERS, authFile } from "./data/users";
import type { MyOptions } from "./fixtures/test";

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
  // Run tests in files in parallel.
  fullyParallel: true,
  // Fail the build on CI if test.only has been left in the code.
  forbidOnly: !!process.env.CI,
  // Retry on CI only.
  retries: process.env.CI ? 2 : 0,
  // One worker on CI, for stable runs.
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",

  // Shared settings for all projects.
  use: {
    baseURL: "https://saucedemo.com",
    // Makes page.getByTestId("username") look for data-test="username".
    testIdAttribute: "data-test",
    // Record a trace when a failed test is retried.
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

    // The full purchase journey on every browser.
    smokeProject("chromium", devices["Desktop Chrome"]),
    smokeProject("firefox", devices["Desktop Firefox"]),
    smokeProject("webkit", devices["Desktop Safari"]),

    // Login tests start logged OUT, so no saved session and no user.
    { name: "login-chromium", testDir: "./tests/login", use: { ...devices["Desktop Chrome"] } },
    { name: "login-firefox", testDir: "./tests/login", use: { ...devices["Desktop Firefox"] } },
    { name: "login-webkit", testDir: "./tests/login", use: { ...devices["Desktop Safari"] } },

    // Example API tests. They are skipped unless API_BASE_URL is set.
    { name: "api", testDir: "./tests/api", use: { baseURL: process.env.API_BASE_URL } },

    // PLANNED (see Roadmap in README): mobile and branded browsers.
    // Uncomment to run the smoke journey on them:
    // smokeProject("mobile-chrome", devices["Pixel 7"]),
    // smokeProject("mobile-safari", devices["iPhone 15"]),
    // smokeProject("edge", { ...devices["Desktop Edge"], channel: "msedge" }),
  ],
});