# Polling

A long running job (a report) is started on a fake server. The server does not push updates, so the page must **ask repeatedly** until the job is finished. This is called polling.

## Try the bug
Press **Start job**. The status shows once ("running") and then never changes. The effect asks only one time.

## Your task
Fix the effect in `App.js`:

1. After the job starts, call `getJobStatus(jobId)` and show `status` and `progress`. Count each answer in "polls so far".
2. Repeat **every 1000 ms**, but start the wait **after** the previous answer arrived (recursive `setTimeout`, not `setInterval`). Requests must never overlap.
3. **Stop** as soon as the status is `done` or `failed`.
4. **Clean up**: leaving the page or starting another job must stop the old polling. A late answer from an old poll must not update state.
5. **Resilience**: one failed poll is only a hiccup. Show "Temporary problem... Trying again..." and keep polling. After **3 failures in a row** stop and show "Gave up...". A success resets the counter.

## Expected behaviour
| Scenario | What you see | Polls |
|---|---|---|
| Normal | progress 25, 50, 75, 100 then status `done`, polling stops | 4 |
| Flaky network | the 2nd poll fails, a temporary message shows, then it continues to `done` | 4 successful polls |
| Job fails on the server | status `failed` on the 3rd poll, polling stops | 3 |
