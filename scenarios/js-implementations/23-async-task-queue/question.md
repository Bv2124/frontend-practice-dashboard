# Async task queue

Build a class `TaskQueue` that runs async tasks one after another, or with a small concurrency, and lets you add tasks at **any time**.

## API

| Member | Behaviour |
|---|---|
| `new TaskQueue(concurrency = 1)` | At most `concurrency` tasks run at once. |
| `add(task)` | `task` is a function returning a promise (or value). Returns a promise for **that task's** result or error. Tasks start in FIFO order. |
| `onIdle()` | Returns a promise that resolves when nothing is running and nothing is waiting. Resolves at once if the queue is already idle. |
| `size` | Number of tasks waiting (not yet started). |
| `pending` | Number of tasks currently running. |

## Examples (`concurrency = 1`)

| Code | Result |
|---|---|
| `add(A); add(B); add(C)` | runs A, then B, then C (never overlapping) |
| `add(() => 5)` | the promise resolves `5` |
| a task rejects | only its own `add` promise rejects; the queue keeps going |
| `await q.onIdle()` | continues after every added task has finished |
