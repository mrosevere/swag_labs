import { type Page, type Locator } from "@playwright/test";
import { type Product } from "../data/products";

/** Page object for the product list shown after login.  */
export class InventoryPage {
  readonly page: Page;
  readonly title: Locator;
  readonly items: Locator;
  readonly sortDropdown: Locator;
  readonly names: Locator;
  readonly prices: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByTestId("title");
    this.items = page.getByTestId("inventory-item");
    this.sortDropdown = page.getByTestId("product-sort-container");
    this.names = page.getByTestId("inventory-item-name");
    this.prices = page.getByTestId("inventory-item-price");
    this.cartBadge = page.getByTestId("shopping-cart-badge");
    this.cartLink = page.getByTestId("shopping-cart-link");
  }

  /**
   * The card for one product, found through its Add to cart button.
   * We don't use the product's name or text to find it, as that is what we are checking.
   */
  card(product: Product): Locator {
    return this.items.filter({
      has: this.page.getByTestId(`add-to-cart-${product.slug}`),
    });
  }

  /** Opens the product list. Needs an already logged-in session. */
  async goto() {
    await this.page.goto("/inventory.html");
  }

  /** Pick a sort option by its value, e.g. "za". */
  async sortBy(value: string) {
    await this.sortDropdown.selectOption(value);
  }

  /** The "Add to cart" button for one product. */
  addButton(product: Product) {
    return this.page.getByTestId(`add-to-cart-${product.slug}`);
  }

  /** The "Remove" button that replaces it once the product is in the cart. */
  removeButton(product: Product) {
    return this.page.getByTestId(`remove-${product.slug}`);
  }

  async addToCart(product: Product) {
    await this.addButton(product).click();
  }

  async removeFromCart(product: Product) {
    await this.removeButton(product).click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}
