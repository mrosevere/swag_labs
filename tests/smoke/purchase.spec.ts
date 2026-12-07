import { test, expect } from "../../fixtures/test";
import { PRODUCTS } from "../../data/products";
import { CUSTOMER } from "../../data/customer";

// Assumes 8% tax, rounded to the nearest penny.
const TAX_RATE = 0.08;

// Fixed text shown on the overview screen.
const PAYMENT_INFO = "SauceCard #31337";
const SHIPPING_INFO = "Free Pony Express Delivery!";

// The two products to buy: the Bike Light and the Onesie.
// (Chosen because neither has a known name/description defect, and both add
// to the cart for every user. Backpack and Red T-Shirt have known defects.)
const basket = [PRODUCTS[1], PRODUCTS[4]];

// Turns 17.98 into "17.98", so it matches the text on screen.
const money = (amount: number) => amount.toFixed(2);

test("customer can buy two items from start to finish", async ({
  inventoryPage,
  cartPage,
  checkoutPage,
  page,
}) => {
  // What every screen should show for the items in the basket.
  const names = basket.map((product) => product.name);
  const descriptions = basket.map((product) => product.description);
  const prices = basket.map((product) => `$${money(product.price)}`);
  const quantities = basket.map(() => "1");

  await inventoryPage.goto();

  await test.step("add two items to the cart", async () => {
    for (const product of basket) {
      await inventoryPage.addToCart(product);
    }
    await expect(inventoryPage.cartBadge).toHaveText("2");
  });

  await test.step("check the cart", async () => {
    await inventoryPage.openCart();
    await expect(page).toHaveURL(/cart\.html/);
    await expect(cartPage.title).toHaveText("Your Cart");
    await expect(cartPage.names).toHaveText(names);
    await expect(cartPage.descriptions).toHaveText(descriptions);
    await expect(cartPage.prices).toHaveText(prices);
    await expect(cartPage.quantities).toHaveText(quantities);
  });

  await test.step("enter customer details", async () => {
    await cartPage.checkout();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expect(checkoutPage.title).toHaveText("Checkout: Your Information");
    await checkoutPage.enterDetails(CUSTOMER.firstName, CUSTOMER.lastName, CUSTOMER.postalCode);
  });

  await test.step("review the order and check the totals", async () => {
    // Work out what the totals SHOULD be from our own catalogue.
    const itemTotal = basket.reduce((sum, product) => sum + product.price, 0);
    const tax = Number((itemTotal * TAX_RATE).toFixed(2));
    const total = itemTotal + tax;

    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(checkoutPage.title).toHaveText("Checkout: Overview");
    await expect(checkoutPage.itemNames).toHaveText(names);
    await expect(checkoutPage.itemDescriptions).toHaveText(descriptions);
    await expect(checkoutPage.itemPrices).toHaveText(prices);
    await expect(checkoutPage.itemQuantities).toHaveText(quantities);
    await expect(checkoutPage.paymentInfo).toHaveText(PAYMENT_INFO);
    await expect(checkoutPage.shippingInfo).toHaveText(SHIPPING_INFO);
    await expect(checkoutPage.itemTotal).toHaveText(`Item total: $${money(itemTotal)}`);
    await expect(checkoutPage.tax).toHaveText(`Tax: $${money(tax)}`);
    await expect(checkoutPage.total).toHaveText(`Total: $${money(total)}`);
  });

  await test.step("place the order", async () => {
    await checkoutPage.finishButton.click();
    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutPage.title).toHaveText("Checkout: Complete!");
    await expect(checkoutPage.confirmationHeading).toHaveText("Thank you for your order!");
    await expect(checkoutPage.confirmationText).toContainText("Your order has been dispatched");
    await expect(checkoutPage.backToProductsButton).toBeVisible();
    // The cart should be empty again once the order is placed.
    await expect(inventoryPage.cartBadge).toBeHidden();
  });
});