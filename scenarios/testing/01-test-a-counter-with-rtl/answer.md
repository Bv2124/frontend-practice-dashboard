# Test a Counter with React Testing Library

**React Testing Library (RTL)** renders a component into a fake DOM and lets you query and click it like a user would.

## Analogy
RTL is a **mystery shopper**: it walks into the shop, looks at the shelves, presses the buttons, and reports what a normal customer would see, without peeking in the back office (state).

## Key points
- `render()` mounts the component; `screen` queries the document.
- Query priority: `getByRole` > `getByLabelText` > `getByText` > `getByTestId`.
- `userEvent` simulates real interaction (focus, click, typing). It is async.
- `getBy*` throws if missing, `queryBy*` returns `null`, `findBy*` waits (async).
- Jest-DOM matchers: `toBeInTheDocument`, `toHaveTextContent`, `toBeDisabled`.

## What to say in the interview
"I test behaviour, not implementation. I render the component, find elements by accessible role, interact with userEvent and assert on what is visible. That way refactors do not break the tests."

## Common mistakes
- Forgetting `await` on `userEvent`.
- Querying by class names or test ids when a role exists.
- Testing `useState` values directly.

## Common follow-up questions
- How do you test async code? (`findBy*`, `waitFor`)
- How do you mock a `fetch` call?
