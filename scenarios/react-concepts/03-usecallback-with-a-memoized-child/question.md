# useCallback with a memoized child

`App` has a text input and a total. It renders three **memoized** buttons. Each button shows its render count and receives a callback prop.

## Your task
1. Predict: you type `abc` (3 keystrokes) and click **Add** twice. Which buttons re-render and how often?
2. Run it and compare with the badges and the console.
3. Make **Add** stop re-rendering by stabilising its callback. The callback must not depend on `total` (use the functional update).
4. Make **Show text** correct: it must log the *current* text, and it re-rendering when the text changes is fine. Explain why.
5. Leave the first button as is, so you can compare it with the other two.

## What you should observe (solution), after typing `abc` and clicking Add twice
| Button | Callback | Badge |
|---|---|---|
| Inline | `() => setTotal(...)` created inline | `6` (re-renders on every App render) |
| Add | `useCallback(..., [])` | `1` |
| Show text | `useCallback(..., [text])` | `4` (new callback per keystroke, but not on Add) |

The demo runs without StrictMode so the counts are exact.
