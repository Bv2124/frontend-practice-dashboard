# Promise pool with concurrency limit

Implement `promisePool(tasks, limit)`.

- `tasks` is an array of functions. Each function returns a promise when called (`() => fetch(...)`).
- At most `limit` tasks may be running at the same moment.
- Return a promise for an array of results **in the same order as `tasks`**, no matter which finishes first.
- If any task rejects, the returned promise rejects with that error.
- Tasks are started as soon as a slot frees up (do not wait for a whole batch to finish).

## Examples

| Input | Result |
|---|---|
| 5 tasks that each take 20 ms, `limit = 2` | results in input order, never more than 2 running at once |
| `promisePool([], 3)` | `[]` |
| `limit` larger than the number of tasks | works, just runs them all |
| a task that rejects with `Error("bad")` | the pool rejects with `bad` |
