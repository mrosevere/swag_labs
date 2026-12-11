# Swag Labs automation suite

A small automated test suite for [Swag Labs](https://www.saucedemo.com). 
Originally built as a technical exercise, then extended as a learning project.
It uses **Playwright** with **TypeScript**.

The suite runs the same checks as each of the site's user accounts (standard, problem, error, visual, performance glitch) and compares what each one sees against a table of expected results. 

## At a glance

- About 54 distinct tests, run **331 times** across five users and three browsers (Chromium, Firefox, WebKit).
- 2 example API tests, which skip unless an API address is provided (see [API tests](#api-tests)).
- 13 known defects are recorded. Tests that hit a known defect are marked as expected failures, so **a green run means "nothing has changed from what we already know"**, not "the site has no bugs".

## How to run it

You need Node.js installed. First, install everything:

```powershell
npm install
npx playwright install
```

Then run the tests:

```powershell
npm test             # the full suite (same as "npx playwright test")
npm run test:smoke   # just the purchase journey on Chromium
npm run report       # open the HTML report
```

Useful variations:

| Command | What it does |
|---|---|
| `npx playwright test --project=problem_user-chromium` | One user on one browser |
| `npx playwright test sorting` | Only files with "sorting" in the name |
| `npx playwright test --headed` | Watch the browser |
| `npx playwright test --ui` | Step through tests with time travel |
| `npx playwright show-report` | Open the HTML report |
| `$env:API_BASE_URL = "https://..."` | Point the API tests at a real API (PowerShell) |

The login step runs automatically before the shop tests and saves one login per user. If you ever see "should be logged in as ..." with `Received: undefined`, the saved login has expired (they last about 10 minutes), so just run the suite again.

## Project layout

```
data/            What the tests expect, kept apart from the tests
  products.ts      The product catalogue: name, description, price, image
  users.ts         The users, and where each saved login is stored
  customer.ts      Made-up checkout details
  known-defects.ts The register of known bugs (see below)
pages/           Page objects: one class per screen, holding its selectors
fixtures/        Our own `test`, which hands page objects to each test
tests/
  auth.setup.ts    Logs in once per user and saves the session
  login/           Login happy path, rejected logins, logged-out access
  shop/            Catalogue, sorting, cart and checkout checks, run as every user
  smoke/           The full purchase journey, run as standard_user
  api/             Two illustrative API tests
playwright.config.ts   Projects: one per user and browser
```

## How it is built, and why

**An expected-data table instead of "look and see".** `data/products.ts` records what each product's name, description, price and image *should* be. The tests compare what is on screen against that table, so a wrong value is a failure regardless of who sees it. The alternative, recording what the page shows today and checking it doesn't change, would have turned the site's own bugs into the expected answer.

**One test, many users and browsers.** The same shop tests run once for each user. A loop over a list of rows creates one test per row (for example one per product), so adding a product or a case is a one-line change.

**Saved logins.** Logging in through the page before every test is slow and repeats itself. Instead one setup step logs each user in once and saves the session, and each project starts with that session.

**A guard against the wrong user.** Early on, a typo made every project load the same saved login, so all the results looked identical and I almost concluded the users behave the same. Every test in a project that starts logged in now first checks the session really belongs to that project's user, and fails loudly if not.

**A register of known defects.** `data/known-defects.ts` lists each known bug with an ID, the users it affects and the tests it makes fail. For a test on the list:

| Test result | What happens |
|---|---|
| Fails, and it is on the list | Counted as passed: expected |
| Fails, and it is **not** on the list | Red: a new problem |
| Passes, but it **is** on the list | Red: it has been fixed, so update the list |

**Page objects.** Each screen has a class holding its selectors and actions, so a change to the page is fixed in one place and the tests read like the steps a person takes.

**Selectors.** Everything uses the site's own `data-test` attributes (`getByTestId`), which are meant for testing, rather than styling classes that change. Products are found by a stable id, not by text, because the text is sometimes the thing under test.

## Coverage

### Happy paths

| Scenario | Runs as |
|---|---|
| Standard user can log in | 3 browsers |
| Every product shows the right name, description, price and image (24 checks) | 5 users on Chromium, standard user on Firefox and WebKit |
| Sorting: name A–Z, Z–A, price low–high, high–low | Same as above |
| Add each product to the cart; several items appear in the cart; remove an item | Same as above |
| **Full purchase journey:** add two items, check the cart, enter details, check the overview (names, descriptions, prices, quantities, payment, shipping, item total, 8% tax, total), place the order and check the confirmation | Standard user, 3 browsers |

### Edge cases and negative scenarios

| Scenario | Why automate it |
|---|---|
| Login rejected: wrong password, unknown username, wrong-case username, empty username, empty password, locked-out user | Same check with different data, and cheap to repeat |
| Logged-out visits to each of five pages are sent to the login page | Tedious by hand, and a security basic |
| Checkout form rejects each missing field, with the right message | Data-driven and quick |
| Checkout with an empty cart | A business rule that has already broken |
| API: an order with no items is rejected | Asks whether the backend enforces the rule the UI doesn't |

## Known defects found

DEF-001 to DEF-004 I found by hand while exploring the site. The rest were found by the data-driven tests.

| ID | Defect | Users |
|---|---|---|
| DEF-001 | Backpack description is placeholder text ("carry.allTheThings() … Sly Pack") | All |
| DEF-002 | Red T-shirt is titled "Test.allTheThings() T-Shirt (Red)" | All |
| DEF-003 | Checkout can be started with an empty cart | All |
| DEF-004 | Console error "Params are not set" on the inventory page | Seen as standard user. **No automated test yet** |
| DEF-005 | Every product shows the same 404 placeholder image | problem_user |
| DEF-006 | Prices are wrong and re-randomised on every redraw (so price sorting can't be verified) | visual_user |
| DEF-007 | Backpack image is the 404 placeholder | visual_user |
| DEF-008 | Sorting does nothing | problem_user |
| DEF-009 | Sorting does nothing and an error pop-up appears (text not captured) | error_user |
| DEF-010 | Add to cart does nothing for the Bolt T-Shirt, Fleece Jacket and Red T-Shirt | problem_user, error_user |
| DEF-011 | Removing the backpack from the cart doesn't clear the badge | problem_user, error_user |
| DEF-012 | Last Name field doesn't accept input (typed text seems to go into First Name) | problem_user |
| DEF-013 | No "Last Name is required" error when the last name is blank | error_user |

At the time of writing, 53 of the 331 runs are expected failures because of these.

## API tests

`tests/api/orders.api.spec.ts` has two example tests: creating an order (checking the response and the totals, including 8% tax) and rejecting an empty order.

**Swag Labs has no public API, so the endpoints, fields and responses are an invented contract**, written the way I would write them against a real API specification. Each test shows the request, the expected response and the assertions. They skip unless `API_BASE_URL` is set, so the suite stays green. I checked them against a small mock server that follows the contract. In a real project I would agree the contract with the developers first.

## Assumptions

- The "correct" product data (for example the backpack's description and the red T-shirt's name) is the intended content of the standard Swag Labs shop. This is my judgement, not a specification.
- Tax is 8%, rounded to the nearest cent, and the overview's payment and shipping text is fixed. I confirmed both against the site.
- The sort order for equal prices is not checked, so only the displayed order of prices is compared.
- The usernames and the shared password are shown on the login page itself, so they are not secrets. The checkout details are made up.

## Trade-offs and limitations

- **The known-defects register works per test.** A defect inside a long test marks the whole test as expected to fail, which could hide a second problem in it. That's why I chose the journey's products to avoid products with known defects, and why there are small tests as well as the one long journey.
- **Matching is by test title.** Renaming a test makes it show up as a new failure, which is the safe way round, but it is a thing to remember.
- **The image check reads the file name, not what is drawn.** It would pass if the file name looked right but the picture failed to load.
- **`visual_user` price sorting is unverified.** The displayed prices are random, so the order can't be judged from them.
- **Checks for something that should *not* happen** (such as staying on the cart page) can pass too early. It is reliable on this site because pages change instantly, but it is the first thing to suspect if one becomes flaky.
- **One long journey** tells you the pieces work together, but it stops at the first broken step.
- **Descriptions are checked on the product list but not again on the cart and overview.** That avoids duplicating the check, at the cost of missing a cart-only rendering bug.
- **Not covered at all:** login speed for the performance glitch user (about 6 seconds, noticeable but not asserted), visual layout for `visual_user`, accessibility, mobile screen sizes, and the console errors (DEF-004).

## What I would not automate

Special characters, very long text and injection attempts in the form fields are better left to exploratory and security testing. Visual judgement ("does this look right?") needs a person or screenshot comparison, not text assertions. A few things, such as the first look at any new feature, are quicker to explore by hand before deciding what to automate.

## How I would develop it further

Roughly in this order if it were a real product:

1. **Run it in CI** (GitHub Actions or Azure DevOps) on every change, using the retries and single worker already set up for CI, and publish the HTML report.
2. **Watch for browser errors and pop-ups.** A check that fails when a test sees an unexpected console error or an alert, which would capture DEF-004 and the error user's pop-up text.
3. **Accessibility checks** with axe on each main page.
4. **Performance:** a login-time check for the performance glitch user, and k6 or similar for load and stress testing on the real API.
5. **Visual regression** with screenshots, mainly for `visual_user`.
6. **Mobile and real devices**, using Playwright's device emulation first and then a service such as BrowserStack.
7. **A real API layer:** replace the invented contract with the real one, add authentication and contract tests, and use the API to set up test data instead of clicking through the UI.
8. **Test data:** create and remove data through the API so tests never depend on what's already in the system.
9. **Tags** (for example smoke, regression) so a small set runs on every commit and the full set runs nightly.

## How AI supported this

I had not used Playwright before, so I treated the exercise as a learning project and worked with Claude (Anthropic's AI assistant) step by step: it explained each concept in plain terms and drafted code, and I typed it in, ran it, and checked the results.

What I did and decided myself:

- I chose a data-driven approach, with an expected-data table, rather than writing tests around bugs I'd found by hand. I found the first defects (DEF-001 to DEF-004) by hand.
- I questioned the scope against the brief, and asked for more fields to be checked in the checkout (quantity, prices, payment and shipping).
- I ran everything against the real site and checked the details the AI could not see, such as selectors, error messages and page titles. The AI could not reach the site, so anything it assumed was confirmed or corrected by running the tests.
- I triaged every failure into a real defect or a test problem before recording anything.

The tests also caught mistakes, mine as well as the AI's: a typo in my own code made all users share one login, which the "which user am I?" guard now prevents. I would not trust a test I hadn't seen fail for the right reason, so I checked key tests by breaking things on purpose (for example, changing the tax rate and confirming the totals check fails).

## Author

**Mark Rosevere**: QA professional covering manual and automated testing, CI/CD and AI-assisted testing.
[LinkedIn](https://www.linkedin.com/in/mark-rosevere-10600615/)