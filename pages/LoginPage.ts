import { type Page, type Locator } from "@playwright/test";

/**
 * Page object for the Swag Labs login screen.
 * Holds the locators and actions for this page, so tests don't need to know
 * how elements are found.
 */
export class LoginPage {
  /** The Playwright page (browser tab) this object drives. Supplied by the test. */
  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly error: Locator;

  constructor(page: Page) {
    this.page = page;

    // getByTestId matches the site's `data-test` attribute. That is set by
    // `testIdAttribute` in playwright.config.ts, not Playwright's default.
    this.username = page.getByTestId("username");
    this.password = page.getByTestId("password");
    this.loginButton = page.getByTestId("login-button");
    this.error = page.getByTestId("error")
  }

  /** Opens the login screen (the site's home page). */
  async goto() {
    await this.page.goto("/");
  }

  /**
   * Logs in by typing the username and password, then clicking Login.
   * It does NOT check whether the login worked. The test decides that,
   * because sometimes we want a login to fail on purpose.
   */
  async login(username: string, password: string) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}
