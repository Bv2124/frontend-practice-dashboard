# Test debounce with fake timers

`debounce.js` and `SearchBox.jsx` are finished. Your job is to write the tests in `debounce.test.jsx` **without waiting for real time**.

## The code
* `debounce(fn, delay)` returns a function. `fn` runs only after `delay` ms with no new call, using the **last** arguments. The returned function has `.cancel()`.
* `SearchBox` renders `<input type="search" aria-label="Search">` and calls `onSearch(text)` debounced by `delay` ms (default 300).

## Expected behaviour
| Action (delay 200) | Result |
|---|---|
| `debounced("a")` | `fn` not called yet |
| `debounced("a")`, `("ab")`, `("abc")`, then 199 ms | not called |
| ...then 1 more ms | called once with `"abc"` |
| call, wait 150 ms, call again, wait 150 ms | not called (the second call restarted the clock) |
| call, then `cancel()`, wait 1000 ms | never called |
| two bursts, each followed by the full delay | called twice |

## What to test
1. Nothing is called immediately.
2. Called once with the last arguments after exactly the delay (check one tick before and at the delay).
3. Every call restarts the countdown.
4. `cancel()` prevents the call.
5. A second burst after the first fired calls `fn` again.
6. `SearchBox`: render `<SearchBox delay={1000} />`; after typing `react` nothing is sent, and after 1000 ms `onSearch` was called once with `"react"`.

## How it runs
**Run tests** starts Vitest with jsdom. Fake timers (`vi.useFakeTimers`) are already set up in `beforeEach` / `afterEach`. Replace the `it.todo` entries.

> Never use a real `setTimeout` or `sleep` in a test. Move the fake clock instead.
