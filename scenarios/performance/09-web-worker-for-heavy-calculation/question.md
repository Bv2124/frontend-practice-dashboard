# Web Worker for heavy calculation

The page counts how many prime numbers exist below a limit (default `3,000,000`). It is plain CPU work with no network. When you click **Run on main thread**, the page **freezes**: the CSS spinner stops, buttons do not respond, and you cannot scroll until it finishes.

Move the calculation into a **Web Worker** so the page stays smooth.

## Requirements
1. Keep the existing **Run on main thread** button as the "before" comparison.
2. **Run in Web Worker** runs the same `countPrimes(limit)` function in a worker and shows the result in `#result`: `N primes below LIMIT (X ms, Web Worker)`.
3. While the worker runs, the spinner must **keep spinning** and the page must stay responsive.
4. Both run buttons are disabled while a job is running, so the user cannot start two jobs at once.
5. A **Cancel** button (enabled only while a worker runs) stops the worker immediately and shows `Cancelled`.
6. If the worker throws, show `Worker failed: <message>` and re-enable the buttons.
7. Always `terminate()` the worker when it finishes, fails or is cancelled.
8. Do not copy the algorithm twice. The worker code is built from `countPrimes.toString()`.

## Expected behaviour
| Action | Spinner | Result |
|---|---|---|
| Click **Run on main thread** | freezes until done | `216816 primes below 3000000 (... ms, main thread)` |
| Click **Run in Web Worker** | keeps spinning | `216816 primes below 3000000 (... ms, Web Worker)` |
| Click **Run in Web Worker**, then **Cancel** | keeps spinning | `Cancelled` |

The prime count for 3,000,000 is `216816` for both versions. Timings depend on your machine.

> Tip: lower the limit (for example `500000`) if your machine is slow.
