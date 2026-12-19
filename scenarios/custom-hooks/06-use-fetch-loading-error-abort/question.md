# useFetch (loading, error, abort)

Write `useFetch(url)`, a hook that loads data and exposes `data`, `loading` and `error`, cancels the request when it is no longer needed and can reload on demand.

The project ships a **fake, offline API** in `fakeApi.js` (you do not edit it). It behaves like `fetch`: `fakeFetch(url, { signal })` returns a promise of parsed JSON after a short delay, rejects when the `signal` is aborted (error `name === "AbortError"`) and rejects with an `Error` when `apiSettings.fail` is `true`. Pretend it is `fetch(url, { signal }).then(r => r.json())`.

## API
```js
const { data, loading, error, refetch } = useFetch(url);
```

| Part | Meaning |
|---|---|
| `url` | String. `null` or `""` means "do nothing" |
| `data` | Parsed result, or `null` while loading or after an error |
| `loading` | `true` from the moment a request starts until it settles |
| `error` | An `Error` object, or `null` |
| `refetch()` | Runs the same request again (stable identity) |

## Behaviour
| Situation | `loading` | `data` | `error` |
|---|---|---|---|
| Just mounted with a url | `true` | `null` | `null` |
| Request succeeded | `false` | the result | `null` |
| Request failed (`apiSettings.fail = true`) | `false` | `null` | `Error("500 Server error")` |
| `url` changes while loading | `true` (new request) | `null` | `null` (the old request is **aborted**, its result is ignored) |
| Unmount while loading | no state update, no warning | | |
| `url` is `null` | `false` | `null` | `null` |
| `refetch()` | `true` again | `null` | `null` |

## Requirements
1. Hook in `useFetch.js`, named export, import `fakeFetch` from `./fakeApi`.
2. Use **`AbortController`**: abort in the effect cleanup, and do not treat `AbortError` as a real error.
3. A slow, old response must never overwrite a newer one.
4. The demo uses the hook in **two components** (a user list and a user profile with a picker). Use the "Simulate server error" checkbox and the "Refetch" buttons to test.
