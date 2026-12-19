# Test a custom hook

**You test a custom hook by rendering it inside a throwaway component with `renderHook`, calling its returned functions inside `act`, and reading the latest value from `result.current`.** You treat the hook like a function: options in, observable results out.

## Analogy
`renderHook` is a **test bench for a car engine**. An engine cannot run on a shelf, so you bolt it to a rig (a tiny component), turn the crank (call a function), and read the gauges (`result.current`).

## Key points
- Hooks can only be called while a component renders, so calling `useCounter()` directly throws.
- `renderHook(callback, { initialProps, wrapper })` returns `{ result, rerender, unmount }`.
- `result.current` always points at the latest return value. Do not destructure once and reuse it.
- Anything that changes state goes inside `act(() => { ... })`, so React applies the update before you assert.
- `rerender(newProps)` simulates the parent passing new props. Use it to test reactions to changing inputs and to check stable identities (`useCallback`).
- Use `wrapper` when the hook needs a Provider (context, router, query client).
- For async hooks, use `await waitFor(() => expect(result.current.x).toBe(...))`.
- If a hook is mostly UI glue, test it through the component instead. Test the hook alone when it is reusable logic.

```js
const { result } = renderHook(() => useCounter({ initial: 1, max: 2 }));
act(() => result.current.increment());
act(() => result.current.increment());
expect(result.current.count).toBe(2); // clamped by max
```

## What to say in the interview
"I test a hook with renderHook. I call its functions inside act and assert on result.current, which is always the latest value. I cover the defaults, each option, the boundaries, and reset. If the hook returns callbacks that consumers put in dependency arrays, I also check that they keep the same identity across rerenders. For hooks that need providers I pass a wrapper."

## Common mistakes
- Calling the hook directly in the test (Invalid hook call).
- Reading `const { count } = result.current` before an update, then asserting on that stale `count`.
- Forgetting `act`, so the state change is not flushed and the assertion sees the old value.
- Testing implementation details (how many times `useState` ran) instead of returned behaviour.
- Writing the hook with `setCount(count + 1)`, then a "three increments in one act" test fails. Use `setCount(c => c + 1)`.

## Common follow-up questions
- Why is `act` needed, and when does Testing Library wrap it for you? (`userEvent`, `findBy*` and `waitFor` already do.)
- How would you test a hook that depends on changing props? (`rerender` with new props.)
- How would you test a hook that fetches data? (Mock fetch, `waitFor`, test loading and error.)
- How do you test a hook that uses context? (`wrapper` option.)
