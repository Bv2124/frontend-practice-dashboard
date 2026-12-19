# React.memo list items

**`React.memo` makes a component skip re-rendering when its props did not change.** React compares each prop with `Object.is` (shallow), so memo only works if the props keep the same reference between renders.

## Analogy
A **receptionist with yesterday's envelope**. If today's envelope looks identical (same references), she does not bother opening it. If you hand her a fresh copy of the same letter every day (a new function or object), she opens it every time.

## Key points
- Default React behaviour: when a parent renders, **all** children render, even if their props are identical.
- `memo(Row)` adds a props check. Primitive props (id, label, boolean) compare by value, so they are fine.
- Functions, objects and arrays are new references each render. A `memo` child that receives `onToggle={() => ...}` re-renders anyway.
- Fix the function with `useCallback`. Make it stable by using the functional update `setItems(prev => ...)` so it does not close over `items`.
- Update immutably: `prev.map(item => item.id === id ? { ...item, done: !item.done } : item)`. Only the changed row gets a new object; the others keep the same reference, so memo skips them.
- Pass **data** (`id`) to the row and let the row call `onToggle(id)`, instead of creating one closure per row in the parent.
- memo is not free: it adds a comparison on every render. Use it where renders are expensive or lists are long, and measure first.

## What to say in the interview
"By default a parent render re-renders every child. I wrap the row in `React.memo` and make sure its props are referentially stable: primitives for the data, and a `useCallback` handler that uses a functional state update so it never changes. Updates are immutable so only the toggled row gets a new object. I would confirm the improvement with the React Profiler rather than assume it."

## Common mistakes
- Using `memo` but passing an inline arrow function or a fresh object as a prop, so the memo never hits.
- Writing `useCallback` with `[items]` as a dependency: the callback changes on every toggle and every row re-renders.
- Mutating the item (`item.done = !item.done`) and then spreading the array: the row has the same reference, so memo hides the update.
- Wrapping everything in `memo` "just in case" without measuring.
- Using the array index as `key`.

## Common follow-up questions
- How do you write a custom comparison function for `memo`, and when is that a smell?
- Why does `children` passed as JSX break memo?
- What is the React Compiler and does it replace manual `memo` and `useCallback`?
- How would you combine memo with virtualisation for 100,000 rows?
