// What each product SHOULD look like. Written from the intended behaviour, not from what the site currently shows.
export interface Product {
  slug: string; // used in data-test ids, e.g. add-to-cart-<slug>
  name: string;
  description: string;
  price: number;
  imageFragment: string; // image file names contain a build hash, so match the stable part
}

export const PRODUCTS: Product[] = [
  {
    slug: "sauce-labs-backpack",
    name: "Sauce Labs Backpack",
    // Assumption: the site currently shows "carry.allTheThings() ... Sly Pack".
    description:
      "Carry all the things with the sleek, streamlined Sauce Labs Backpack that melds uncompromising style with unequaled laptop and tablet protection.",
    price: 29.99,
    imageFragment: "sauce-backpack",
  },
  {
    slug: "sauce-labs-bike-light",
    name: "Sauce Labs Bike Light",
    description:
      "A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.",
    price: 9.99,
    imageFragment: "bike-light",
  },
  {
    slug: "sauce-labs-bolt-t-shirt",
    name: "Sauce Labs Bolt T-Shirt",
    description:
      "Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.",
    price: 15.99,
    imageFragment: "bolt-shirt",
  },
  {
    slug: "sauce-labs-fleece-jacket",
    name: "Sauce Labs Fleece Jacket",
    description:
      "It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.",
    price: 49.99,
    imageFragment: "sauce-pullover",
  },
  {
    slug: "sauce-labs-onesie",
    name: "Sauce Labs Onesie",
    description:
      "Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.",
    price: 7.99,
    imageFragment: "red-onesie",
  },
  {
    // The slug mirrors the site's internal id, so it differs from the name.
    slug: "test.allthethings()-t-shirt-(red)",
    // Assumption: the site currently calls this "Test.allTheThings() T-Shirt (Red)".
    name: "Sauce Labs Red T-Shirt",
    description:
      "This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.",
    price: 15.99,
    imageFragment: "red-tatt",
  },
];