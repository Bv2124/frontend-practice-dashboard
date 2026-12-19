# useAsync

Write a hook `useAsync(asyncFunction, options)` that runs an async function and tracks its **status, data and error**. The demo uses it twice: a user card that loads automatically whenever you pick another user, and a Save button that runs only when clicked. A local `fakeApi.js` (timers, no network) has a "make the server fail" switch.

You edit **`useAsync.js`**. `App.js` and `fakeApi.js` are given.

## API

```js
const { execute, status, data, error, isLoading } =
  useAsync(asyncFunction, { immediate = true })
```

| Part | Meaning |
|---|---|
| `asyncFunction(...args)` | Any function that returns a Promise. It may be an inline arrow function. |
| `immediate` | `true` (default): run once on mount with no arguments. `false`: wait for `execute`. |
| `execute(...args)` | Runs `asyncFunction(...args)`. Stable identity (safe in `useEffect` deps). Resolves with the data, or `undefined` on failure (it never throws). |
| `status` | `"idle"` (never run, `immediate: false`), `"pending"`, `"success"`, `"error"`. |
| `data` | Result of the latest successful call, else `null`. Kept while a new call is pending. |
| `error` | The error of the latest failed call, else `null`. |
| `isLoading` | `status === "pending"`. |

## Requirements
1. Status moves `idle -> pending -> success | error` (or starts at `pending` when `immediate` is true).
2. If two calls overlap, **only the latest call** may update the state (no race conditions).
3. After the component unmounts, a finished call must not set state.
4. `execute` keeps the same identity between renders, even when the caller passes a new function each render.
5. Starting a new call clears the previous `error`.

## Expected behaviour
| Action | Result |
|---|---|
| Open the page | user card shows "Loading...", then the user |
| Click user 2, then quickly user 1 (user 1 is the slow one) | card ends on user 1 and never flashes a stale result |
| Tick "Make the server fail" and pick a user | status `error`, message shown |
| Click Save with the switch off | Saving..., then "Saved" |
