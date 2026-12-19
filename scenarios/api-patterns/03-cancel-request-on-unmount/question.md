# Cancel request on unmount

The **Profile viewer** loads a user profile from a fake API (it takes 1.2 s). Right now the request is never cancelled.

## Try the bug
1. Click **User 2**, then quickly **User 3**. Watch the "Requests in flight" panel: the old request keeps running.
2. Uncheck **Show profile** while it loads. The request still finishes although nobody wants the result.

## Your task
Fix `Profile` in `App.js`:

1. Create an `AbortController` per effect run and pass its `signal` to `fetchProfile`.
2. Abort in the effect cleanup, so leaving the page or switching user cancels the old request.
3. Do **not** show an error for an aborted request (`err.name === "AbortError"`). Real errors (the **Unknown user** button) must still show.
4. Show a loading state when `userId` changes (do not keep showing the previous profile).

## Expected behaviour
| Action | In flight | Screen |
|---|---|---|
| Click User 2 then User 3 quickly | 1 (the first one is aborted) | Loading, then Chen Li |
| Uncheck Show profile while loading | 0 | "Profile hidden" |
| Click Unknown user | 0 after 1.2 s | Error "Profile 404 not found" |

`fakeApi.js` already understands `AbortSignal`. You only edit `App.js`.
