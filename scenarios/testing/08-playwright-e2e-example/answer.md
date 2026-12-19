# Playwright E2E example

**Playwright drives a real browser (Chromium, Firefox, WebKit) through your running app the way a user would, so you can verify whole journeys end to end.** Tests use accessible locators and web-first assertions that automatically wait, which makes them far less flaky than sleep based scripts.

## Analogy
A unit test checks that each car part works on a bench. A Playwright test is the **driving test**: a real driver gets in, starts the engine, drives the route and parks. It is slower and you only run the important routes, but it proves the whole car actually gets you somewhere.

## Key points
- **Where E2E fits** (test pyramid): many fast unit tests, some integration tests, few E2E tests for the critical paths (login, checkout, core create flow).

```text
        /\        E2E: few, slow, high confidence (Playwright)
       /  \
      /----\      Integration: component + API mocks (RTL, MSW)
     /------\
    /--------\    Unit: many, fast, cheap (Vitest, pure functions)
```

- **Locators**: `getByRole`, `getByLabel`, `getByText`, `getByTestId` as a last resort. They match what users and screen readers perceive.
- **Auto-waiting**: actions (`click`, `fill`) wait until the element is visible, enabled and stable. Assertions (`expect(locator).toBeVisible()`) retry until they pass or time out.
- **Isolation**: every test gets a fresh browser context (cookies, storage). Tests must not depend on each other's order.
- **Login once**: log in through the UI in a setup step, save `storageState`, and reuse it so other tests start already signed in.
- **Network control**: `page.route` can fake an API response (empty list, 500, slow response) for states that are hard to reproduce.
- **Config**: `webServer` starts the app, `baseURL` shortens `goto`, `retries` only in CI, `trace: "on-first-retry"` records a replayable trace on failure.
- **Debugging**: `npx playwright test --ui`, `--debug`, the HTML report, and the trace viewer (`npx playwright show-trace`).

### playwright.config.ts
```ts
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI, // fail the build if someone left test.only
  retries: process.env.CI ? 2 : 0, // retry only in CI, never hide flakiness locally
  reporter: [["html", { open: "never" }]],
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry", // a full replay when a test fails and is retried
    screenshot: "only-on-failure",
  },
  projects: [
    // Log in once and save the session so the other tests skip the login screen.
    { name: "setup", testMatch: /auth\.setup\.ts/ },
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"], storageState: "e2e/.auth/user.json" },
      dependencies: ["setup"],
      testIgnore: /login\.spec\.ts/, // the login tests must start signed out
    },
    { name: "login", testMatch: /login\.spec\.ts/, use: { ...devices["Desktop Chrome"] } },
  ],
  webServer: {
    command: "npm run dev", // start the app before the tests
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
  },
});
```

### e2e/auth.setup.ts (runs once, saves the session)
```ts
import { expect, test as setup } from "@playwright/test";

setup("sign in and save the session", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email").fill("ada@example.com");
  await page.getByLabel("Password").fill("correct-horse");
  await page.getByRole("button", { name: "Log in" }).click();
  await expect(page.getByRole("heading", { name: "My todos" })).toBeVisible();
  await page.context().storageState({ path: "e2e/.auth/user.json" });
});
```

### e2e/login.spec.ts (signed out journeys)
```ts
import { expect, test } from "@playwright/test";

test.describe("login", () => {
  test("valid credentials land on the todo page", async ({ page }) => {
    await page.goto("/login");
    await page.getByLabel("Email").fill("ada@example.com");
    await page.getByLabel("Password").fill("correct-horse");
    await page.getByRole("button", { name: "Log in" }).click();

    // Web-first assertions retry until true. No sleeps.
    await expect(page).toHaveURL(/\/todos$/);
    await expect(page.getByRole("heading", { name: "My todos" })).toBeVisible();
  });

  test("wrong credentials show an error and stay on /login", async ({ page }) => {
    await page.goto("/login");
    await page.getByLabel("Email").fill("ada@example.com");
    await page.getByLabel("Password").fill("wrong-password");
    await page.getByRole("button", { name: "Log in" }).click();

    await expect(page.getByRole("alert")).toHaveText("Invalid email or password");
    await expect(page).toHaveURL(/\/login$/);
  });
});
```

### e2e/todos.spec.ts (signed in via storageState)
```ts
import { expect, test } from "@playwright/test";

test.describe("todos", () => {
  test("add a todo and mark it as done", async ({ page }) => {
    await page.goto("/todos");

    await page.getByLabel("New todo").fill("Write the E2E test");
    await page.getByRole("button", { name: "Add" }).click();

    // Scope to the list item so the test cannot tick a different row by accident.
    const item = page.getByRole("listitem").filter({ hasText: "Write the E2E test" });
    await expect(item).toBeVisible();

    await item.getByRole("checkbox").check();
    await expect(item.getByRole("checkbox")).toBeChecked();
  });

  test("shows an empty message when the API returns no todos", async ({ page }) => {
    // Fake the network response: no backend data needed for this state.
    await page.route("**/api/todos", (route) => route.fulfill({ status: 200, json: [] }));

    await page.goto("/todos");

    await expect(page.getByText("No todos yet")).toBeVisible();
    await expect(page.getByRole("listitem")).toHaveCount(0);
  });

  test("shows an error when the API fails", async ({ page }) => {
    await page.route("**/api/todos", (route) => route.fulfill({ status: 500 }));

    await page.goto("/todos");

    await expect(page.getByRole("alert")).toContainText("Could not load");
  });
});
```

### Run it
```bash
npm init playwright@latest     # one time setup: installs the package, browsers and a sample config
npx playwright test            # headless, all projects, in parallel
npx playwright test --ui       # interactive runner with time travel
npx playwright show-report     # open the HTML report
```

### How to keep E2E tests stable
| Problem | Fix |
|---|---|
| `waitForTimeout(2000)` everywhere | Use web-first assertions and auto-waiting; wait for a signal (an element, a URL, a response) |
| Brittle CSS selectors | Role, label and text locators; `data-testid` only when nothing semantic exists |
| Slow login in every test | `storageState` from a setup project, or log in through the API |
| Shared test data between tests | Each test creates its own data or resets the backend; run tests in parallel safely |
| Flaky third party services | Mock them with `page.route` |
| "Works on my machine" | Run in CI with the same browsers, `retries: 2`, keep traces and screenshots |

## What to say in the interview
"I keep E2E for the critical user journeys, like login and the core create flow, because they are slow and the unit and integration tests cover the details. In Playwright I use role and label locators and web-first assertions, which auto-wait, so I never need sleeps. I log in once in a setup project and reuse storageState, I mock hard to reach states with page.route, and each test is isolated with its own data. In CI I use retries, and trace on first retry so I can open a replay of exactly what failed."

## Common mistakes
- Using `page.waitForTimeout` instead of waiting for a condition.
- Asserting with plain `expect(await locator.isVisible()).toBe(true)`, which does not retry. Use `await expect(locator).toBeVisible()`.
- Tests that depend on the order or on data left by another test.
- Locating by long CSS or XPath chains that break on any markup change.
- Writing too many E2E tests: slow pipeline, flaky builds.
- Forgetting `await` (the test finishes before the actions run).
- Running against a shared staging backend with unstable data.

## Common follow-up questions
- Playwright vs Cypress? (Multiple browsers and tabs, parallelism and auto-waiting, versus Cypress's in-browser runner and dev experience.)
- How do you test file uploads, downloads or iframes? (`setInputFiles`, `waitForEvent("download")`, `frameLocator`.)
- How do you run E2E on every pull request without making the pipeline slow? (Parallel shards, run only critical paths on PRs, full suite nightly.)
- What is visual regression testing and how does `toHaveScreenshot` help?
- How do you test accessibility in E2E? (`@axe-core/playwright`.)
