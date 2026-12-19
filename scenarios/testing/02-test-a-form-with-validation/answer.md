# Test a form with validation

**Testing a form means driving it like a user (type, click) and asserting on what appears and on the callback it fires.** You check the visible error messages and whether `onSubmit` was called, not the component's state.

## Analogy
A form test is a **bouncer test**. You walk up with a missing ID, a fake ID and a real ID, and check that the bouncer turns away the first two (with the right reason) and lets the third in exactly once.

## Key points
- Find inputs with `getByLabelText`. If it fails, the label is not connected to the input (a real accessibility bug).
- `await user.type(input, "text")` types key by key, `await user.click(button)` submits.
- `vi.fn()` creates a spy. Assert with `toHaveBeenCalledTimes`, `toHaveBeenCalledWith` and `not.toHaveBeenCalled`.
- Use `queryBy*` to assert absence (`getBy*` throws), `getAllBy*` + `toHaveLength` to count.
- Put repeated setup in a `setup()` helper that returns the user, the spy and the elements. Do not share mutable variables between tests.
- Test one rule per test so a failure names the broken rule.
- Also check accessibility hooks such as `aria-invalid` and `role="alert"`; screen readers rely on them.

```jsx
const user = userEvent.setup();
const onSubmit = vi.fn();
render(<LoginForm onSubmit={onSubmit} />);

await user.type(screen.getByLabelText("Email"), "bad");
await user.click(screen.getByRole("button", { name: "Log in" }));

expect(screen.getByText("Enter a valid email")).toBeInTheDocument();
expect(onSubmit).not.toHaveBeenCalled();
```

## What to say in the interview
"I test a form the way a user uses it. I find fields by label, type into them with userEvent, click submit, then assert on the visible error messages and on the onSubmit spy. I cover the empty form, each validation rule, the happy path, and that errors clear after a fix. I keep a setup helper so tests stay independent and readable."

## Common mistakes
- Forgetting `await` on `user.type` / `user.click`, so assertions run too early.
- Using `getByRole("alert")` to check that no error exists. It throws. Use `queryByRole`.
- Asserting only that `onSubmit` was called, not with what.
- Testing the `validate` function only and never the rendered form (or the reverse). Do both when the logic is non trivial.
- Using `fireEvent.change` for typing. `userEvent` fires the full sequence (focus, keydown, input, keyup).

## Common follow-up questions
- How do you test the same form built with react-hook-form and zod? (Same user level tests, since they do not care about the library.)
- How do you test async submit with a loading state and a server error? (`findBy*`, mocked `onSubmit` that returns a promise.)
- Should you also unit test `validate`? (Yes, cheap and fast: many cases in a table, see the pure function scenario.)
