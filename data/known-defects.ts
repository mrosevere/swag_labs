import { PRODUCTS } from "./products";

// The three sort choices that change the order. A to Z is the default, so it can't show a broken sort.
const SORTS_THAT_CHANGE_ORDER = [
  "sort: name Z to A",
  "sort: price low to high",
  "sort: price high to low",
];

/** One entry in the list of bugs we already know about. */
export interface KnownDefect {
  id: string;
  summary: string;
  /** Which users see it: a list of usernames, or "all". */
  users: string[] | "all";
  /** The exact titles of the tests that fail because of it. */
  tests: string[];
}

export const KNOWN_DEFECTS: KnownDefect[] = [
  {
    id: "DEF-001",
    summary: "Backpack description contains unexpected text ('carry.allTheThings() ... Sly Pack')",
    users: "all",
    tests: ["Sauce Labs Backpack: description"],
  },
  {
    id: "DEF-002",
    summary: "Red T-shirt is titled 'Test.allTheThings() T-Shirt (Red)'",
    users: "all",
    tests: ["Sauce Labs Red T-Shirt: name"],
  },
  {
    id: "DEF-003",
    summary: "Checkout can be started with an empty cart (completing an order was also possible when checked by hand)",
    users: "all",
    tests: ["cannot check out with an empty cart"],
  },
  {
    id: "DEF-004",
    summary: "Console error 'Params are not set' on the inventory page",
    users: ["standard_user"], // seen by hand as this user; widen once the tests run for every user
    tests: [], // the page-health check in the next step will cover this
  },
  {
    id: "DEF-005",
    summary: "Every product shows the same 404 placeholder image",
    users: ["problem_user"],
    tests: PRODUCTS.map((product) => `${product.name}: image`),
  },
  {
    id: "DEF-006",
    summary:
      "Prices are wrong and re-randomised on every redraw (so price sorting can't be verified; the product order itself looks correct)",
    users: ["visual_user"],
    tests: [
      ...PRODUCTS.map((product) => `${product.name}: price`),
      "sort: price low to high",
      "sort: price high to low",
    ],
  },
  {
    id: "DEF-007",
    summary: "Backpack image is the 404 placeholder",
    users: ["visual_user"],
    tests: ["Sauce Labs Backpack: image"],
  },
  {
    id: "DEF-008",
    summary: "Sorting does nothing: the list stays in A to Z order",
    users: ["problem_user"],
    tests: SORTS_THAT_CHANGE_ORDER,
  },
  {
    id: "DEF-009",
    summary: "Sorting does nothing and an error pop-up appears (pop-up text not yet captured)",
    users: ["error_user"],
    tests: SORTS_THAT_CHANGE_ORDER,
  },
  {
    id: "DEF-010",
    summary: "Add to cart does nothing for the Bolt T-Shirt, Fleece Jacket and Red T-Shirt (badge never appears)",
    users: ["problem_user", "error_user"],
    tests: [
      "add to cart: Sauce Labs Bolt T-Shirt",
      "add to cart: Sauce Labs Fleece Jacket",
      "add to cart: Sauce Labs Red T-Shirt",
    ],
  },
  {
    id: "DEF-011",
    summary: "Removing the backpack from the cart does not clear the badge (other products not yet checked)",
    users: ["problem_user", "error_user"],
    tests: ["removing an item clears the badge"],
  },
  {
    id: "DEF-012",
    summary: "Last Name field does not accept input (typed text appears to go into First Name; confirm by hand)",
    users: ["problem_user"],
    tests: ["details rejected: missing first name", "details rejected: missing postcode"],
  },
  {
    id: "DEF-013",
    summary: "No 'Last Name is required' error when the last name is left blank (what happens instead not yet checked)",
    users: ["error_user"],
    tests: ["details rejected: missing last name"],
  },
];