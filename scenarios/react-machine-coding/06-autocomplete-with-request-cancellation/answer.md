# Autocomplete with request cancellation

**Autocomplete fires many overlapping requests, and responses can arrive in any order.** The fix is to cancel the outdated request with `AbortController` so only the latest one can update the UI.

## Analogy
You order a coffee, then change your mind and tell the barista "no, a tea instead". A good barista throws away the first cup. A careless one hands you both and you drink whichever arrived last.

## Key points
- **Race condition**: request A (`r`) is slow, request B (`rea`) is fast. B resolves first, then A overwrites it with stale results. Cancelling A prevents it.
- Each effect run owns a `new AbortController()`. The effect cleanup calls `controller.abort()`. The next keystroke (or unmount) runs the cleanup first, so there is never more than one live request.
- Pass `signal` to `fetch(url, { signal })` (or to the fake API). On abort the promise rejects with `error.name === "AbortError"`. **Ignore that error**; it is intentional, not a failure.
- Abort does not make the server stop working, it stops the browser waiting and frees the connection. An `ignore` flag only drops the result but the request still runs.
- Use an `open` flag so choosing a suggestion does not start another search.
- Keyboard and a11y: `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-activedescendant` (the focus stays in the input, the "active" option is only announced). Keep `mouseDown` / `click` on options working.
- StrictMode runs the effect twice in development, so you will see an extra cancelled request in the console. That is the cleanup doing its job.

## What to say in the interview
"Every effect run creates an AbortController, passes its signal to the request and aborts in the cleanup. So a new keystroke cancels the previous request, and I ignore AbortError in the catch. That removes the out of order response bug. I would usually add a debounce to send fewer requests, and keep an activeIndex plus ARIA combobox attributes for keyboard users."

## Common mistakes
- Showing an error banner for `AbortError`.
- Only debouncing and assuming that removes races (it only reduces them).
- Forgetting to abort on unmount.
- Re-searching after the user picked a suggestion (the text changed, so the effect re-ran).
- Moving DOM focus into the list instead of using `aria-activedescendant`.
- Using `index` as the key when the list changes between requests.

## Common follow-up questions
- AbortController versus ignore flag?
- How do you add debounce and caching?
- What does aborting do on the server side?
- How would you test the keyboard behaviour?
