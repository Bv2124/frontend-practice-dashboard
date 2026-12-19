# Playwright E2E example

You are asked: **"How would you write an end-to-end test for a login and todo flow? Show me what a Playwright test looks like."**

This one is read-only because Playwright needs real browsers and a running app, which the in-browser runner here cannot provide. Read the answer, then try writing the spec from memory.

## The app under test (imagine)
* `/login` has **Email** and **Password** fields and a **Log in** button. Wrong credentials show the alert `Invalid email or password`.
* After a successful login the user lands on `/todos` with a heading `My todos`.
* On `/todos` there is a field **New todo**, an **Add** button and a list. Each item has a checkbox to mark it done.

## Your task
1. Write a Playwright test file for these journeys:
   * a user logs in with valid credentials and sees `My todos`;
   * wrong credentials show the error and stay on `/login`;
   * a logged in user adds a todo and ticks it as done;
   * the todo list shows an empty message when the API returns no items (use network mocking).
2. Show the `playwright.config.ts` (base URL, web server, retries, trace).
3. Say what you would put in E2E versus unit tests, and how you keep E2E stable.

## What a strong answer covers
* Role based locators and web-first assertions (`expect(locator).toBeVisible()`), no `waitForTimeout`.
* Test isolation (each test starts clean) and a way to skip repeated UI login.
* Network mocking with `page.route` for hard to reach states.
* Config, CI behaviour and debugging with traces.
