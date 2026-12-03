import { test, expect } from "../../fixtures/test";

// One row per sort choice: what the dropdown calls it, what gets sorted, which way.
const sortChoices = [
  { name: "name A to Z", value: "az", by: "name", direction: "up" },
  { name: "name Z to A", value: "za", by: "name", direction: "down" },
  { name: "price low to high", value: "lohi", by: "price", direction: "up" },
  { name: "price high to low", value: "hilo", by: "price", direction: "down" },
] as const;

// Turns "$29.99" into 29.99 so prices can be put in order as numbers.
const toNumber = (text: string) => Number(text.replace("$", ""));

test.describe("Sorting", () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  for (const choice of sortChoices) {
    test(`sort: ${choice.name}`, async ({ inventoryPage }) => {
      await expect(inventoryPage.items).toHaveCount(6);

      // Which part of each product we are checking the order of.
      const shown = choice.by === "name" ? inventoryPage.names : inventoryPage.prices;

      // Note what is on screen now, then work out what the right order would be.
      const before = await shown.allTextContents();
      const expected = [...before].sort(
        choice.by === "name"
          ? (a, b) => a.localeCompare(b)
          : (a, b) => toNumber(a) - toNumber(b),
      );
      if (choice.direction === "down") {
        expected.reverse();
      }

      await inventoryPage.sortBy(choice.value);

      // Passing a list checks every position, in order, and keeps retrying.
      await expect(shown).toHaveText(expected);
    });
  }
});