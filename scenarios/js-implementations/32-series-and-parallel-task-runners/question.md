# Series and parallel task runners

Implement two helpers that run an array of tasks. A **task** is a function that returns a promise or a plain value.

## API

| Function | Behaviour |
|---|---|
| `series(tasks)` | Runs tasks **one after another**. Starts task `n+1` only after task `n` has finished. Resolves with all results in order. |
| `parallel(tasks)` | Starts **all tasks immediately**. Resolves with all results in input order, whatever finishes first. |

## Requirements
- If a task rejects (or throws), the returned promise rejects with that error.
- In `series`, after a failure the remaining tasks are **not started**.
- Empty array resolves with `[]`.
- Tasks that return plain values (not promises) must work too.

## Examples

Tasks take A = 30 ms, B = 10 ms, C = 20 ms.

| Call | Result | Total time |
|---|---|---|
| `series([A, B, C])` | results `[A, B, C]`, start order A, B, C | about 60 ms |
| `parallel([A, B, C])` | results `[A, B, C]`, finish order B, C, A | about 30 ms |
| `series([A, fail, C])` | rejects, `C` never starts | |
| `parallel([])` | `[]` | |
