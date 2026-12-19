# Fix race condition in search

The **Fruit search** sends one request for every change of the input. The fake API answers short queries slowly and long queries quickly:

| Query | Latency |
|---|---|
| `a` | 900 ms |
| `ap` | 600 ms |
| `app` | 300 ms |
| `appl` or longer | 150 ms |

## Try the bug
1. Press **Simulate fast typing "app"** (it types `a`, `ap`, `app` with 100 ms between them).
2. Wait one second. The box says `app` but the list shows the results for `a` (Banana, Mango, ...). The slow old response overwrote the new one.

## Your task
Fix the effect in `App.js` so the screen **always matches the latest query**:

1. Create an `AbortController` for each effect run and pass its `signal` to `searchFruits`.
2. Abort in the effect cleanup so the previous request is cancelled when the query changes.
3. Ignore a late answer from an old request (an `ignore` flag), even if it could not be aborted.
4. Do not show an error for an aborted request. Real errors must still show.

## Expected behaviour
| Action | Request log | Final list |
|---|---|---|
| Fast typing `a`, `ap`, `app` | `a` aborted, `ap` aborted, `app` answered | Apple, Grapefruit, Pineapple (fruit containing "app") |
| Clear the input | no new request | empty list, status idle |
| Type `zzz` and wait | one request answered | "No fruit found." |

`fakeApi.js` already understands `AbortSignal`. You only edit `App.js`.
