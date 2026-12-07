import { test, expect, APIRequestContext } from "@playwright/test";
import { PRODUCTS } from "../../data/products";
import { PASSWORD } from "../../data/users";
import { CUSTOMER } from "../../data/customer";

// Swag Labs has no public API, so the endpoints and fields below are an
// invented example of how I would write these tests against a real API spec.
// The API address comes from the environment. If it isn't set, the tests skip.
const API_BASE_URL = process.env.API_BASE_URL;

const TAX_RATE = 0.08;

// The two products we order: the Bike Light and the Onesie.
const basket = [PRODUCTS[1], PRODUCTS[4]];

/** Log in through the API and hand back the access token. */
async function login(request: APIRequestContext): Promise<string> {
  const response = await request.post("/api/v1/auth/login", {
    data: { username: "standard_user", password: PASSWORD },
  });
  expect(response.status()).toBe(200);
  const body = await response.json();
  return body.token;
}

test.describe("Orders API (illustrative)", () => {
  test.skip(!API_BASE_URL, "API_BASE_URL is not set, so these example tests are skipped");

  test("creating an order returns a confirmed order with the right totals", async ({ request }) => {
    const token = await login(request);

    // REQUEST
    //   POST /api/v1/orders
    //   Authorization: Bearer <token>
    //   { "items": [{ "productId": "...", "quantity": 1 }, ...],
    //     "customer": { "firstName": "...", "lastName": "...", "postalCode": "..." } }
    const response = await request.post("/api/v1/orders", {
      headers: { Authorization: `Bearer ${token}` },
      data: {
        items: basket.map((product) => ({ productId: product.slug, quantity: 1 })),
        customer: CUSTOMER,
      },
    });

    // EXPECTED RESPONSE
    //   201 Created
    //   { "id": "ord_123", "status": "confirmed",
    //     "items": [ ...two lines... ],
    //     "itemTotal": 17.98, "tax": 1.44, "total": 19.42 }
    expect(response.status()).toBe(201);
    const order = await response.json();

    expect(order.id).toEqual(expect.any(String));
    expect(order.status).toBe("confirmed");
    expect(order.items).toHaveLength(2);

    // Work the totals out from our own catalogue, as the UI test does.
    const itemTotal = basket.reduce((sum, product) => sum + product.price, 0);
    const tax = Number((itemTotal * TAX_RATE).toFixed(2));
    expect(order.itemTotal).toBeCloseTo(itemTotal, 2);
    expect(order.tax).toBeCloseTo(tax, 2);
    expect(order.total).toBeCloseTo(itemTotal + tax, 2);
  });

  test("an order with no items is rejected", async ({ request }) => {
    const token = await login(request);

    // REQUEST: the same as above, but with an empty items list.
    const response = await request.post("/api/v1/orders", {
      headers: { Authorization: `Bearer ${token}` },
      data: { items: [], customer: CUSTOMER },
    });

    // EXPECTED RESPONSE
    //   400 Bad Request or 422 Unprocessable Entity (either is reasonable)
    //   { "error": "Order must contain at least one item" }
    expect([400, 422]).toContain(response.status());
    const body = await response.json();
    expect(body.error).toMatch(/at least one item/i);
  });
});