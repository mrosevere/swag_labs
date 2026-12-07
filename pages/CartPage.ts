import { Page, Locator } from "@playwright/test";

/** The shopping cart page: lists what has been added and leads on to checkout. */
export class CartPage {
  readonly page: Page;
  readonly title: Locator;
  readonly items: Locator;
  readonly names: Locator;
  readonly descriptions: Locator;
  readonly prices: Locator;
  readonly quantities: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByTestId("title");
    this.items = page.getByTestId("inventory-item");
    this.names = page.getByTestId("inventory-item-name");
    this.descriptions = page.getByTestId("inventory-item-desc");
    this.prices = page.getByTestId("inventory-item-price");
    this.quantities = page.getByTestId("item-quantity");
    this.checkoutButton = page.getByTestId("checkout");
  }

  async goto() {
    await this.page.goto("/cart.html");
  }

  /** Press Checkout to start buying what is in the cart. */
  async checkout() {
    await this.checkoutButton.click();
  }
}