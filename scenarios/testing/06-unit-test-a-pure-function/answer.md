# Unit test a pure function

**A pure function returns the same output for the same input and changes nothing outside itself, so you test it by calling it and comparing the result.** No rendering, mocking or waiting is needed, which makes these the cheapest and most reliable tests you can write.

## Analogy
A pure function is a **vending machine**. The same coin and button always give the same snack, and the machine does not secretly change your wallet. Testing it means trying each button, including the empty slot and a bent coin.

## Key points
- Arrange (build input), Act (call), Assert (compare). Keep one behaviour per test.
- `it.each([[input, expected], ...])("name %j", fn)` is a table driven test. Adding a case is one line, and each row is reported separately.
- `toBe` uses `Object.is` (primitives, identity). `toEqual` compares structure (arrays, objects). `toStrictEqual` is stricter about `undefined` and class types.
- Errors: `expect(() => fn(bad)).toThrow(RangeError)`. You can also match a message: `toThrow("positive integer")`.
- Choose edge cases on purpose: empty, one item, boundaries (59/60, 3599/3600), negative, non-integer, `NaN`, very large, wrong type.
- Prove purity: check the input is not mutated (`const copy = [...input]`, call, `expect(input).toEqual(copy)`).
- Test the public behaviour, not how it is written, so you can refactor freely.

```js
it.each([
  [59, "0:59"],
  [60, "1:00"],
  [3600, "1:00:00"],
])("formats %i seconds as %s", (seconds, expected) => {
  expect(formatDuration(seconds)).toBe(expected);
});
expect(() => formatDuration(-1)).toThrow(RangeError);
```

## What to say in the interview
"For a pure function I write a table of input and expected output with it.each, and I choose the cases deliberately: normal, boundaries, empty, invalid input. I assert errors by wrapping the call in a function, and I check inputs are not mutated. Because pure functions have no dependencies, these tests are fast, need no mocks, and are the first thing I extract business logic into."

## Common mistakes
- `expect(fn(bad)).toThrow()`: the call throws before `expect` sees it. Wrap it: `expect(() => fn(bad))`.
- Using `toBe` on arrays or objects (it compares references and fails).
- Only testing the happy path.
- Copying the implementation into the test (the test then proves nothing). Use hand computed expected values.
- Several unrelated assertions in one test, so the failure does not say what broke.

## Common follow-up questions
- What would you do if the function used `Date.now()` or `Math.random()`? (Inject them or use fake timers / `vi.spyOn`.)
- How would you measure test quality? (Coverage shows what ran, not what was verified. Mutation testing goes further.)
- When would you use snapshot tests, and when not?
- Where does a unit test end and an integration test begin?
