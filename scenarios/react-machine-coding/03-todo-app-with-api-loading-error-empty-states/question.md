# Todo app with API (loading, error, empty states)

A fake backend is provided in `fakeApi.js` (in memory, 700 ms delay, works offline). Build a todo list that talks to it and handles **every** state of a request.

## The API (`fakeApi.js`)
| Function | Does | Resolves with |
|---|---|---|
| `fetchTodos()` | list todos | `[{ id, text, done }]` |
| `createTodo(text)` | create | the new `{ id, text, done }` |
| `removeTodo(id)` | delete | `{ id }` |

`apiConfig.mode` can be `"ok"`, `"empty"` (list is empty) or `"error"` (every call rejects). The app already has a **Simulate** dropdown and a **Reload** button that use it.

## Requirements
1. On mount, fetch the todos. While waiting, show `Loading...`.
2. If the request fails, show the error message and a **Retry** button that fetches again.
3. If it succeeds with an empty list, show `No todos yet. Add your first one!`.
4. Otherwise render the list. Each item has a **Delete** button that calls `removeTodo` and removes the item once the server answers.
5. A form adds a todo through `createTodo`. While saving, the Add button is disabled and says `Adding...`. A failed add shows an error message and keeps what the user typed.
6. No state update after the component unmounts (use cleanup), and no stale response may overwrite a newer one.

## Acceptance checklist
- [ ] First load shows `Loading...` for about a second, then the list
- [ ] Simulate **Empty**, click **Reload**: the empty message appears
- [ ] Simulate **Error**, click **Reload**: error message and **Retry** appear
- [ ] Switch back to **OK**, click **Retry**: the list loads
- [ ] Add a todo: button shows `Adding...`, then the item appears and the input clears
- [ ] Simulate **Error** and add: an error shows and the text stays in the input
- [ ] Delete a todo: it disappears
