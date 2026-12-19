# Counter with step and reset

**State** is data that React remembers between renders. When you call a state setter, React re-renders the component with the new value.

## Analogy
Think of `useState` as a **scoreboard**. The component is the referee: it reads the board, and only changes it by calling the setter.

## Key points
- Two states: `count` and `step`. Both are plain numbers.
- The input is **controlled**: its `value` comes from state and `onChange` updates state.
- `event.target.value` is always a **string**. Convert it with `Number(...)`.
- Use the **functional update** `setCount(c => c + step)` when the new value depends on the old one.
- Guard against `NaN`: `Number("")` is `0`, but `Number("abc")` is `NaN`.

## What to say in the interview
"I keep `count` and `step` in state. The input is controlled and I convert the string to a number. For the buttons I use a functional update so I never read a stale value. Reset restores both values to their defaults."

## Common mistakes
- Storing the input value as a string and doing `count + "5"` (string concatenation!).
- Calling `setCount(count + step)` three times in a row and expecting `+3 * step` (they all read the same old `count`).
- Forgetting `value` on the input, which makes it uncontrolled.

## Common follow-up questions
- How do you prevent negative numbers?
- How would you persist the count in `localStorage`?
- How would you test it with React Testing Library?
