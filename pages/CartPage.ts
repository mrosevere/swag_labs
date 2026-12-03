import { Page, Locator } from "@playwright/test";

/** The shopping cart page: lists what has been added and leads on to checkout. */
export class CartPage {
  readonly page: Page;
  readonly items: Locator;
  readonly names: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.items = page.getByTestId("inventory-item");
    this.names = page.getByTestId("inventory-item-name");
    this.checkoutButton = page.getByTestId("checkout");
  }

  async goto() {
    await this.page.goto("/cart.html");
  }
}