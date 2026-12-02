import { test } from "../../fixtures/test";

// TEMPORARY debugging test. Delete when finished.
test("debug: who am I and what do I see", async ({ page, context, inventoryPage }, testInfo) => {
  console.log("Project uses session file:", testInfo.project.use.storageState);
  await inventoryPage.goto();
  // ...the rest stays the same

  const readSrcs = () =>
    page
      .getByTestId("inventory-item")
      .locator("img")
      .evaluateAll((imgs) => imgs.map((img) => img.getAttribute("src")));

  const cookies = await context.cookies();
  console.log("Cookies:", cookies.map((c) => `${c.name}=${c.value}`));
  console.log("Image srcs straight away:", await readSrcs());

  await page.waitForTimeout(2000); // fine for debugging, but avoid in real tests
  console.log("Image srcs after 2s:", await readSrcs());
});