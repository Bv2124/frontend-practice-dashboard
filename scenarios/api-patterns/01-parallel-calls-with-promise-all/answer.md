# Parallel calls with Promise.all

**`Promise.all` starts independent async work at the same time and waits for all of it.** Total time becomes the slowest call instead of the sum of all calls.

## Analogy
Ordering three dishes from three different counters at a food court. You walk to all counters first and then wait for the buzzers, instead of waiting for the first dish before you even order the second.

## Key points
- A promise starts working the moment you **call** the function, not when you `await` it. So calling all three first and awaiting later is what makes it parallel.
- `await Promise.all([a(), b(), c()])` returns the results **in the same order** as the input, whatever order they finish in.
- **Fail fast**: `Promise.all` rejects as soon as one promise rejects. The others keep running (a promise cannot be cancelled), you just stop waiting.
- Need partial data? `Promise.allSettled` never rejects and gives `{ status, value | reason }` per call.
- Sequential `await await await` is only right when call B needs the result of call A.
- Browsers limit parallel connections per host and servers rate limit, so for 100 ids use a pool with a concurrency limit.

## What to say in the interview
"The three requests are independent, so I start them together and await them with `Promise.all`. That makes the page as slow as the slowest call. I use `allSettled` when a partial dashboard is acceptable, for example when notifications fail but the user data is fine, and I would add a concurrency limit if the number of calls was large."

## Common mistakes
- `const a = await getA(); const b = await getB();` for independent calls (a hidden waterfall).
- `[await getA(), await getB()]`: the `await` inside the array makes it sequential.
- Using `Promise.all` in a `forEach` with `async` callbacks and expecting to wait (use `map` and await the array).
- Forgetting that one rejection hides all the successful results.

## Common follow-up questions
- Difference between `all`, `allSettled`, `race` and `any`?
- How do you cancel the other requests when one fails? (`AbortController`)
- How do you limit concurrency to N requests?
