# Typing custom hooks

**Type a custom hook by typing its inputs and, above all, its return value.** Use a generic `T` when the hook returns the same kind of value it receives, and an explicit tuple type when it returns a pair.

## Analogy
A hook is a **vending machine**. The generic is the label on the slot: "snack of type T". If you put in a `string` ticket you must get a `string` snack out, and the machine must say clearly which button gives you the *price* and which gives you the *item* (the tuple order).

## Key points
- **Tuple vs array**: `return [value, setValue]` is inferred as `(A | B)[]`. Annotate the return type (`: [T, Dispatch<SetStateAction<T>>]`) or use `as const`.
- **Generic `T`**: `useLocalStorage<T>(key, initial: T)`. TypeScript usually infers `T` from `initial`, so callers rarely write it.
- **Mirror React's own types**: `Dispatch<SetStateAction<T>>` is exactly the setter from `useState`, so it accepts a value or an updater function.
- **Lazy initialiser**: `useState(() => read())` reads storage once instead of on every render.
- **Cleanup**: `useDebounce` must clear its timer in the effect cleanup.
- `JSON.parse(raw) as T` is an assertion, not a check. For untrusted data add validation (type guard, zod).
- Object return (`{ open, toggle }`) is easier to extend; a tuple is nicer when callers rename the values (like `useState`).

## What to say in the interview
"I always annotate the return type of a hook explicitly: a tuple for a value and setter pair, an object when there are more than two things. For hooks that pass a value through, like `useDebounce` or `useLocalStorage`, I use a generic so the output type follows the input type. And I reuse React's own `Dispatch<SetStateAction<T>>` so my setter behaves exactly like `useState`'s."

## Common mistakes
- Returning an array literal without a tuple type, so destructuring loses the types.
- Using `any` for the stored value of `useLocalStorage`.
- Forgetting the debounce cleanup, so timers pile up.
- Reading `localStorage` on every render instead of lazily once.
- Writing to `localStorage` during render (it is a side effect: use an effect).

## Common follow-up questions
- Tuple or object return: how do you choose?
- How do you validate the parsed JSON with zod?
- How would you type `useFetch<T>`? (See the generic useFetch scenario.)
