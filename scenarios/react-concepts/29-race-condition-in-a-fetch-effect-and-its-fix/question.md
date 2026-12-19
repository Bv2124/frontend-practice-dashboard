# Race condition in a fetch effect and its fix

A search box fires a request on every change of `query`. Responses can arrive **out of order**, so the screen can show results for an old query.

## The fake API
`fakeApi.js` exports `searchTerms(query, { signal })`. It resolves with `{ query, items }` after a delay. **Shorter queries are slower** (`r` takes 800 ms, `react` 200 ms), which makes the bug easy to reproduce. If `signal` is aborted, it rejects with an `AbortError` and stops its timer.

## Requirements
1. Reproduce the bug: click **Type "react" fast** (types one letter every 120 ms). The input says `react` but the list says `Results for "r"`.
2. Fix the effect so only the response for the **latest** query can update state:
   - use a cleanup flag (`ignore`), and
   - cancel the previous request with `AbortController`.
3. Show a loading message while a request is pending, and an error message if the request fails. An aborted request is not an error.
4. Clearing the input clears the results without a request.

## Expected behaviour
| Action | Result |
|---|---|
| Click **Type "react" fast** | After ~1 s: `Results for "react"` with react related items only |
| Type `re` then `red` quickly | Only `red` results are ever shown |
| Clear the input | List empties, no loading text |

> Tip: open the console. The logs show requests starting and being cancelled.
