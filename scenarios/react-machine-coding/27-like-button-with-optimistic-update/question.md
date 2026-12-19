# Like button with optimistic update

Build a small feed of posts, each with a like button. The like must feel **instant**, even though the (fake) server takes about 700 ms to answer.

`fakeApi.js` is provided:

```js
toggleLike(postId, liked)  // returns a Promise: resolves { liked, likes } after ~700 ms,
                           // or rejects with Error("Network error") when the switch is on
setShouldFail(true | false) // force the next calls to fail
INITIAL_POSTS               // [{ id, title, liked, likes }]
```

## Requirements
1. Show each post with its title and a like button: `♡ Like 12` when not liked, `♥ Liked 13` when liked.
2. Clicking the button updates the label and count **immediately** (optimistic), then calls `toggleLike`.
3. While the request is in flight the button is disabled (`aria-busy`) so clicks cannot overlap.
4. If the call **succeeds**, keep the state and use the count returned by the server.
5. If it **fails**, roll back to exactly the previous liked state and count and show `Could not update like. Try again.` under that post (`role="alert"`). The message clears on the next attempt.
6. A **Simulate server error** checkbox calls `setShouldFail`.
7. The button uses `aria-pressed` to expose the toggle state.
8. Posts are independent: liking one never changes another.

## Acceptance checklist
- [ ] Click like: the label and count change at once (before ~700 ms pass).
- [ ] The button is disabled for about 700 ms, then enabled again.
- [ ] Click again to unlike: count goes back down by one.
- [ ] Tick **Simulate server error**, click like: the UI flips to liked, then after ~700 ms rolls back and shows the error message.
- [ ] The error disappears when you click again (with the switch off the like now sticks).
- [ ] Liking post 1 does not affect post 2.
