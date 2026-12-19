# Test async fetch with a mocked fetch

**To test code that calls an API, replace `fetch` with a fake that you control, then wait for the UI to settle.** The test is fast, deterministic and never touches the network.

## Analogy
A mocked fetch is a **flight simulator**. The pilot (your component) behaves exactly as in a real flight, but you decide the weather: sunny (data), empty skies (empty list), storm (500) or radio failure (network error), and nobody gets hurt.

## Key points
- `vi.stubGlobal("fetch", vi.fn())` swaps the global; `vi.unstubAllGlobals()` in `afterEach` restores it. (`vi.spyOn(globalThis, "fetch")` is an alternative.)
- `mockResolvedValue(x)` = a promise that resolves with `x`. `mockRejectedValue(e)` = rejects. A `new Promise(() => {})` never settles, which freezes the loading state.
- The fake only needs what the code uses: `ok`, `status`, `json()`.
- `getBy*` is synchronous and throws if the element is not there yet. **`findBy*` waits** (retries for up to 1 second by default). `waitFor(() => expect(...))` is the generic version.
- `fetch` resolves on HTTP errors. Production code must check `response.ok`, and tests must cover that branch.
- Test all four screens: loading, success, empty, error. Empty and error are different states.
- Assert on the call as well: `toHaveBeenCalledTimes`, `toHaveBeenCalledWith(url, options)`.
- For many endpoints, a network level mock such as MSW scales better. The principle is the same.

```jsx
vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => [{ id: 1, name: "Ada" }] }));
render(<UserList />);
expect(await screen.findByText("Ada")).toBeInTheDocument();
```

## What to say in the interview
"I never hit a real API from a unit test, because it is slow and flaky. I stub fetch with vi.fn, resolve it with a minimal fake response, and use findBy queries to wait for the UI. I cover loading, success, empty, HTTP error and network failure, and I always restore the global in afterEach so tests stay independent. For bigger apps I would use MSW to mock at the network layer."

## Common mistakes
- Using `getByText` for data that arrives later, so the test fails before the promise settles.
- Forgetting that a 404/500 does not reject `fetch`, and so never testing the `ok === false` path.
- Not restoring the stub, so later tests accidentally use the fake.
- Sharing one mocked response across tests via mutable variables.
- Wrapping everything in `waitFor` with `setTimeout`s instead of using `findBy`.
- "Act" warnings: they usually mean you asserted before the state update finished. Await a `findBy`.

## Common follow-up questions
- What is the difference between `getBy`, `queryBy`, `findBy` and `waitFor`?
- How would you test a retry button, or a request that depends on a search term?
- What does MSW give you over stubbing `fetch`?
- How do you test cleanup, for example that an unmounted component does not set state?
