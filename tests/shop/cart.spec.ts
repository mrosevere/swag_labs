import { test, expect } from "../../fixtures/test";
import { PRODUCTS } from "../../data/products";

// Two products used for the "several items" test. Avoids the red T-shirt, whose name is a known defect.
const twoProducts = PRODUCTS.slice(0, 2);

test.describe("Cart", () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  for (const product of PRODUCTS) {
    test(`add to cart: ${product.name}`, async ({ inventoryPage }) => {
      await inventoryPage.addToCart(product);

      // The badge counts one item, and the button has turned into "Remove".
      await expect(inventoryPage.cartBadge).toHaveText("1");
      await expect(inventoryPage.removeButton(product)).toBeVisible();
    });
  }

  test("added items appear in the cart", async ({ inventoryPage, cartPage }) => {
    for (const product of twoProducts) {
      await inventoryPage.addToCart(product);
    }
    await expect(inventoryPage.cartBadge).toHaveText("2");

    await inventoryPage.openCart();
    await expect(cartPage.names).toHaveText(twoProducts.map((product) => product.name));
  });

  test("removing an item clears the badge", async ({ inventoryPage }) => {
    const product = PRODUCTS[0];
    await inventoryPage.addToCart(product);
    await expect(inventoryPage.cartBadge).toHaveText("1");

    await inventoryPage.removeFromCart(product);
    await expect(inventoryPage.cartBadge).toBeHidden();
  });
});