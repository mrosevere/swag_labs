import { PRODUCTS } from "./products";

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
    id: "DEF-005",
    summary: "Every product shows the same 404 placeholder image",
    users: ["problem_user"],
    tests: PRODUCTS.map((product) => `${product.name}: image`),
  },
  {
    id: "DEF-006",
    summary: "Prices are wrong, and they change on every reload",
    users: ["visual_user"],
    tests: PRODUCTS.map((product) => `${product.name}: price`),
  },
  {
    id: "DEF-007",
    summary: "Backpack image is the 404 placeholder",
    users: ["visual_user"],
    tests: ["Sauce Labs Backpack: image"],
  },
];