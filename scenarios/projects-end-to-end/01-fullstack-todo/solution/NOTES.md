# Reference solution notes

The complete project is in `projects/01-fullstack-todo/`.

## Walkthrough
1. `lib/todos-store.js`: reads and writes `data/todos.json`; a queue serialises writes.
2. `app/api/todos/route.js`: `GET` list, `POST` create (400 on bad input, 201 on success).
3. `app/api/todos/[id]/route.js`: `PUT` update, `DELETE` remove (404 when missing, 204 on delete).
4. `app/page.js`: loads todos, handles loading / error / empty, updates state immutably.

## Things to say out loud
- Why the API is built first.
- Why writes go through a queue.
- What you would change for production: database, auth, tests, optimistic updates.
