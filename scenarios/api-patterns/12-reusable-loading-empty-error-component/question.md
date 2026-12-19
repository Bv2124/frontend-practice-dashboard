# Reusable loading / empty / error component

Every screen that loads data repeats the same four-way `if`: loading, error, empty, success. Build one small component, `AsyncState`, that renders those states consistently so each screen only writes its happy path.

## Requirements
1. `AsyncState` takes `status` (`"loading" | "error" | "success"`), `error`, `isEmpty`, `onRetry`, `emptyTitle`, `emptyMessage` and `children`.
2. **loading**: a spinner and a label (default `Loading...`) announced politely to screen readers.
3. **error**: the error message and a **Retry** button that calls `onRetry`. Announced as an alert.
4. **success and empty** (`isEmpty` is true): a friendly empty state with the title and message.
5. **success with data**: render `children` untouched.
6. Use it twice in `App.js` (team members and projects) so the reuse is obvious. Both panels have their own Retry.

## The fake API
`fakeApi.js` answers after 600 ms. The **Simulate** dropdown in the app switches between `ok`, `empty` and `error`. A `useAsync` hook is provided: it returns `{ status, data, error, reload }`.

## Expected behaviour
| Simulate | Team members panel | Projects panel |
|---|---|---|
| ok | list of people | list of projects |
| empty | "No team members yet" | "No projects yet" |
| error | message + Retry | message + Retry |

> Files to edit: `AsyncState.js` (the component) and `App.js` (use it for the second panel).
