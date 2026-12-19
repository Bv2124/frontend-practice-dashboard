# Test async fetch with a mocked fetch

`UserList.jsx` is finished. On mount it calls `fetch("/api/users")` and shows one of four things. Your job is to write the tests in `UserList.test.jsx` **without touching the real network**.

## Behaviour of the component
| State | What the user sees |
|---|---|
| request pending | `Loading users...` |
| response ok, users `[{ id: 1, name: "Ada" }, ...]` | a list with one item per user name |
| response ok, users `[]` | `No users yet` |
| response with `ok: false` (for example 500) | an alert: `Could not load users` |
| `fetch` rejects (network down) | the same alert: `Could not load users` |

## What to test
1. While the request is pending, `Loading users...` is shown.
2. With two users returned, both names are rendered, fetch was called once with `"/api/users"`, and the loading text is gone.
3. An empty array shows `No users yet` and no list.
4. A 500 response shows the error alert.
5. A rejected fetch shows the error alert.

## How it runs
**Run tests** starts Vitest with jsdom. A helper `jsonResponse(body, { ok, status })` is provided in the test file to build fake responses. Replace the `it.todo` entries with real tests.

> Mock **fetch**, not the component. Remember: a 500 response *resolves* with `ok: false`, only a network failure *rejects*.
