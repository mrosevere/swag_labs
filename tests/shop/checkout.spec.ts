import { test, expect } from "../../fixtures/test";
import { CUSTOMER } from "../../data/customer";

// One row per way of filling in the form wrongly, and the error we expect.
const invalidDetails = [
  { name: "all fields empty", firstName: "", lastName: "", postalCode: "", message: "Error: First Name is required" },
  { name: "missing first name", firstName: "", lastName: CUSTOMER.lastName, postalCode: CUSTOMER.postalCode, message: "Error: First Name is required" },
  { name: "missing last name", firstName: CUSTOMER.firstName, lastName: "", postalCode: CUSTOMER.postalCode, message: "Error: Last Name is required" },
  { name: "missing postcode", firstName: CUSTOMER.firstName, lastName: CUSTOMER.lastName, postalCode: "", message: "Error: Postal Code is required" },
];

test.describe("Checkout: negative cases", () => {
  for (const row of invalidDetails) {
    test(`details rejected: ${row.name}`, async ({ checkoutPage, page }) => {
      // Go straight to the form, so this test is only about the form.
      await checkoutPage.gotoDetails();
      await checkoutPage.enterDetails(row.firstName, row.lastName, row.postalCode);

      await expect(checkoutPage.error).toHaveText(row.message);
      // We should still be on the form, not carried on to the overview.
      await expect(page).toHaveURL(/checkout-step-one\.html/);
    });
  }

  test("cannot check out with an empty cart", async ({ cartPage, page }) => {
    await cartPage.goto();
    await expect(cartPage.title).toHaveText("Your Cart");
    await expect(cartPage.items).toHaveCount(0);

    await cartPage.checkout();

    // We should still be on the cart page, not carried on to the checkout form.
    await expect(page).toHaveURL(/cart\.html/);
  });
});