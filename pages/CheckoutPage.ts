import { Page, Locator } from "@playwright/test";

/** The checkout screens: your details, the order overview and the confirmation. */
export class CheckoutPage {
  readonly page: Page;
  readonly title: Locator;

  // Screen 1: your details
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  readonly error: Locator;

  // Screen 2: order overview
  readonly itemNames: Locator;
  readonly itemDescriptions: Locator;
  readonly itemPrices: Locator;
  readonly itemQuantities: Locator;
  readonly paymentInfo: Locator;
  readonly shippingInfo: Locator;
  readonly itemTotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly finishButton: Locator;

  // Screen 3: confirmation
  readonly confirmationHeading: Locator;
  readonly confirmationText: Locator;
  readonly backToProductsButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByTestId("title");
    this.firstName = page.getByTestId("firstName");
    this.lastName = page.getByTestId("lastName");
    this.postalCode = page.getByTestId("postalCode");
    this.continueButton = page.getByTestId("continue");
    this.itemNames = page.getByTestId("inventory-item-name");
    this.itemDescriptions = page.getByTestId("inventory-item-desc");
    this.itemPrices = page.getByTestId("inventory-item-price");
    this.itemQuantities = page.getByTestId("item-quantity");
    this.paymentInfo = page.getByTestId("payment-info-value");
    this.shippingInfo = page.getByTestId("shipping-info-value");
    this.itemTotal = page.getByTestId("subtotal-label");
    this.tax = page.getByTestId("tax-label");
    this.total = page.getByTestId("total-label");
    this.finishButton = page.getByTestId("finish");
    this.confirmationHeading = page.getByTestId("complete-header");
    this.confirmationText = page.getByTestId("complete-text");
    this.backToProductsButton = page.getByTestId("back-to-products");
    this.error = page.getByTestId("error");
  }

  /** Go straight to the details form, skipping the cart. */
  async gotoDetails() {
    await this.page.goto("/checkout-step-one.html");
  }

  /** Fill in the details form and press Continue. */
  async enterDetails(firstName: string, lastName: string, postalCode: string) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
    await this.continueButton.click();
  }
}