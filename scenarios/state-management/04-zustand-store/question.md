# Zustand store (task list)

Build a **task list store with Zustand**. The components are written and show a **render counter** badge on each of them, so you can see which parts re-render. You write the store.

## Files
| File | Your job |
|---|---|
| `useTaskStore.js` | The store: state, actions, selectors, persistence |
| `App.js` | Given UI. Four components subscribe to different slices of the store |
| `index.js` | Given. Renders without StrictMode so the render counters are honest |

## Requirements
1. State: `tasks: [{ id, title, done }]` and `filter: "all" | "active" | "done"`.
2. Actions (inside the store): `addTask(title)` (ignore blank titles), `toggleTask(id)`, `removeTask(id)`, `clearDone()`, `setFilter(filter)`.
3. Exports `selectVisibleTasks(state)` and `selectRemaining(state)`.
4. **Persist** `tasks` and `filter` in `localStorage` (middleware `persist`, key of your choice). Reloading keeps the data. Do not persist functions.
5. Updates are immutable (no `push`, no direct mutation of `state`).

## Expected behaviour
| Action | Render counters |
|---|---|
| Type in the add form and submit | `AddTask` badge does NOT change (it only selects the action) |
| Toggle a task | `TaskList` and `Stats` re-render, `Filters` does NOT |
| Change the filter | `Filters` and `TaskList` re-render, `Stats` does NOT |
| Refresh the page | tasks and filter come back |

The console also logs a line every time the store changes. That subscription lives OUTSIDE React (see `index.js`).
