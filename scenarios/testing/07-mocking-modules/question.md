# Mocking modules

`Profile.jsx` loads a user with `fetchUser(userId)` from `userService.js` and then records an analytics event with `track(...)` from `analytics.js`. Your job is to test `Profile` in `Profile.test.jsx` by **mocking both modules** with `vi.mock`.

## Behaviour of the component
| Situation | What happens |
|---|---|
| while `fetchUser` is pending | shows `Loading profile...` |
| `fetchUser` resolves `{ id: 1, name: "Ada Lovelace", role: "Engineer" }` | heading `Ada Lovelace` and `Role: Engineer` |
| after a successful load | `track("profile_viewed", { userId })` is called once |
| `fetchUser` rejects | alert `Could not load profile`, and `track` is **not** called |
| the `userId` prop changes | the user is loaded again |

`analytics.js` exports a real constant `EVENTS.PROFILE_VIEWED` (`"profile_viewed"`) and the function `track`.

## What to test
1. The loading state.
2. Name and role are rendered when `fetchUser` resolves.
3. `fetchUser` was called once with the `userId` prop.
4. `track` was called with `EVENTS.PROFILE_VIEWED` and `{ userId: 1 }`.
5. On rejection: error alert, `track` not called.
6. Changing `userId` from `1` to `2` loads the second user.

## How it runs
**Run tests** starts Vitest with jsdom. The starter has commented `vi.mock` lines (TODO 1 and TODO 2) and `it.todo` entries. Un-comment the mocks, then write the tests.

> Automock the data layer (`vi.mock("./userService")`) and partially mock analytics so the real `EVENTS` constants stay available.
