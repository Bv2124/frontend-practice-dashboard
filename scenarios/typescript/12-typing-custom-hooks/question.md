# Typing custom hooks

Three small custom hooks live in `hooks.ts` and all of them use `any`. Give them **precise generic types** so the component that uses them gets full type safety.

| Hook | Signature to aim for | Behaviour |
|---|---|---|
| `useToggle(initial = false)` | returns the tuple `[boolean, () => void]` | flips the boolean |
| `useLocalStorage<T>(key, initial)` | returns `[T, Dispatch<SetStateAction<T>>]` | like `useState`, but saved to `localStorage` as JSON; falls back to `initial` when nothing or invalid JSON is stored |
| `useDebounce<T>(value, delay)` | returns `T` | returns the value only after it stopped changing for `delay` ms |

## Requirements
1. `const [open, toggle] = useToggle()` gives `open: boolean` and `toggle: () => void` (not a union array).
2. `useLocalStorage<string[]>("tags", [])` gives `string[]` and a setter that accepts either a value or an updater function.
3. `useDebounce(text, 300)` gives a `string` when `text` is a `string`.
4. No `any`.

| Call | Type you should see |
|---|---|
| `useToggle()` | `[boolean, () => void]` |
| `useLocalStorage("count", 0)` | `[number, Dispatch<SetStateAction<number>>]` |
| `useDebounce("abc", 300)` | `string` |

> Sandpack does not type-check. Use **Check types** to run `tsc --noEmit`.
