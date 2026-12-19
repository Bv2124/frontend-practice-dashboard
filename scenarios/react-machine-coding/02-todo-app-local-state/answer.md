# Todo app (local state)

**A todo app is the standard test of immutable state updates on a list.** You keep one array in `useState`, and every action (add, toggle, delete) produces a **new** array.

## Analogy
Think of a **shopping list on a whiteboard**. You do not scribble on the old list. You copy it, change the copy, and hand the new list to React, which compares old and new and updates only what changed.

## Key points
- State: `todos` (array of `{ id, text, done }`), `text` (the input) and `filter` (`"all" | "active" | "completed"`).
- **Add**: `setTodos(prev => [...prev, newTodo])`. **Toggle**: `prev.map(t => t.id === id ? { ...t, done: !t.done } : t)`. **Delete**: `prev.filter(t => t.id !== id)`.
- **Derived data**: the visible list and the remaining count are computed during render. Extra state for them would be a second source of truth that can go out of sync.
- **Keys**: use the todo `id`. With the array index, deleting an item in the middle makes React reuse the wrong DOM nodes (checkbox state jumps to the wrong row).
- Use a `<form onSubmit>` so Enter works for free. Call `event.preventDefault()`.
- Accessibility: a `<label>` for the input, `type="button"` on buttons, `aria-pressed` on filter buttons, a real checkbox for done.

## What to say in the interview
"I keep the todos in one array of objects with stable ids. Every update is immutable: spread to add, filter to delete, map to toggle. The filtered list and the remaining count are derived during render, so there is no duplicated state. I use a form so Enter submits, and I trim the text and ignore empty input."

## Common mistakes
- `todos.push(newTodo); setTodos(todos)`: same reference, React may not re-render and you broke immutability.
- Using `index` as the key.
- Storing the filtered list in state and forgetting to update it when a todo changes.
- Generating the id inside render (`Math.random()` in JSX) so it changes on every render.
- Forgetting `event.preventDefault()` on the form, which reloads the page.

## Common follow-up questions
- How would you persist todos in `localStorage` (lazy initial state plus an effect)?
- How would you add inline editing?
- How would you move this state into `useReducer` and why?
- How would you test it with React Testing Library?
