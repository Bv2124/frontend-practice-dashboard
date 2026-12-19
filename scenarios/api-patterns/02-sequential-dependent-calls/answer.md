# Sequential dependent calls

**When call B needs the result of call A, you must await A first; but everything that is independent inside that chain should still run in parallel.** Good async code is a mix: a sequence of stages, each stage fanned out with `Promise.all`.

## Analogy
Building a house: you must pour the foundation before building walls (dependent), but once the walls stand, the electrician, plumber and painter can work at the same time (independent).

## Key points
- Dependent data flow = sequence: `const user = await getUser(id); const orders = await getOrders(user.id);`.
- Within a stage, independent calls (`getOrderDetails` per order) go in `Promise.all(orders.map(...))`.
- Total time = sum of the **stages**, each stage costing its slowest call. Here 30 + 30 + 30 ms, not 30 + 30 + 3 x 30.
- Error handling comes for free: a rejection inside an `async` function stops the following lines, so later calls never happen. Use `try/catch` only where you can recover or add context.
- Empty lists need no special case: `Promise.all([])` resolves to `[]`.
- Per item requests are the **N+1 problem**. A batch endpoint (`/orders?ids=1,2,3`) is better when the API allows it.

## What to say in the interview
"I draw the dependency graph first. User then orders is a real chain, so I await them in sequence. The order detail calls only depend on the order list, not on each other, so I fan them out with `Promise.all`. Errors bubble up naturally, and I would ask the backend for a batch endpoint to avoid N+1 requests."

## Common mistakes
- Awaiting every call in a `for` loop even though they are independent (slow waterfall).
- Making everything parallel and passing `undefined` because the previous result is not there yet.
- Using `forEach(async ...)`: it does not wait, so the function returns before the data arrives.
- Swallowing the error in a `catch` and returning `undefined`, which hides the failure from the caller.

## Common follow-up questions
- How do you write this with `.then` chains?
- How do you add a timeout or cancellation (`AbortController`) to the whole flow?
- How would you stream partial results into a UI?
