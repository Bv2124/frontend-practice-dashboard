# Todo with localStorage persistence

Build a todo list whose items **survive a page refresh**.

## Requirements
1. Add a todo from a text input (Enter or the Add button). Blank titles are ignored.
2. Each todo has a checkbox to toggle done, its title (struck through when done) and a delete button.
3. Filters: **All**, **Active**, **Done**. Show "N items left".
4. **Clear completed** removes all done todos (disabled when there are none).
5. **Persistence**: todos are saved in `localStorage` under the key `"todos-v1"` and restored on load.
6. Build a reusable hook `useLocalStorage(key, initialValue)` that returns `[value, setValue]` just like `useState`.
7. Loading must be safe: missing key, invalid JSON or a value that is not an array must NOT crash the app. Fall back to an empty list.
8. Read storage only once (lazy initial state), write on change (effect). Never mutate state.

## Expected behaviour
| Action | Result |
|---|---|
| Add "Buy milk", refresh the page | "Buy milk" is still there |
| Toggle it done, refresh | still done |
| Set `localStorage["todos-v1"]` to `not json` and reload | empty list, no crash |
| Click **Active** | only unfinished todos |
| Click **Clear completed** | done todos removed (and removed from storage) |

## Acceptance checklist
- [ ] Add, toggle, delete, filter, clear completed
- [ ] Data persisted and restored
- [ ] Corrupt storage handled with try/catch and a type check
- [ ] Custom hook with the same API as `useState`
- [ ] Lazy initial state (no `JSON.parse` on every render)
