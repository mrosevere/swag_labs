import { test, expect } from "../fixtures/test";
import { PRODUCTS } from "../data/products";

test.describe("Inventory list", () => {
  // Log in before every test. Slow, and we'll replace it with a faster way later.
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login("standard_user", "secret_sauce");
  });

  // Four tests per product, so a problem points at one product and one attribute.
  for (const product of PRODUCTS) {
    test(`${product.name}: name`, async ({ inventoryPage }) => {
      await expect(inventoryPage.card(product).getByTestId("inventory-item-name")).toHaveText(product.name);
    });

    test(`${product.name}: description`, async ({ inventoryPage }) => {
      await expect(inventoryPage.card(product).getByTestId("inventory-item-desc")).toHaveText(product.description);
    });

    test(`${product.name}: price`, async ({ inventoryPage }) => {
      await expect(inventoryPage.card(product).getByTestId("inventory-item-price")).toHaveText(`$${product.price.toFixed(2)}`);
    });

    test(`${product.name}: image`, async ({ inventoryPage }) => {
      // The image file name should contain this product's fragment.
      await expect(inventoryPage.card(product).locator("img")).toHaveAttribute("src", new RegExp(product.imageFragment));
    });
  }
});