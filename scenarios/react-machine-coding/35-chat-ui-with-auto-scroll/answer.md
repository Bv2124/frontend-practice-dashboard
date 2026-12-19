# Chat UI with auto scroll

**A chat UI is an append-only list plus a scroll position that sticks to the bottom only when it should.** The tricky part is not sending messages, it is scrolling without annoying the user.

## Analogy
Think of a **conveyor belt at a sushi bar**. New plates arrive at the end. If you are watching the end you keep seeing the newest plate. If you turned around to look at an older plate, the waiter should not spin your head back.

## Key points
- State: `messages` (`{ id, role, text, status }`), `draft`, `pending`. The typing indicator is derived from `pending`.
- **Optimistic update**: append your message first, then await the API. Mark it `failed` on error and offer Retry that reuses the same function.
- **Auto scroll** with a ref on the scroll container: `useEffect(() => { el.scrollTop = el.scrollHeight }, [messages])`. It runs after the DOM updated, so the new height is correct.
- **Do not hijack the user**: in `onScroll` store `stickToBottom.current = scrollHeight - scrollTop - clientHeight < 40` in a ref (a ref, not state, because it must not re-render). Scroll only if it is true or the newest message is yours.
- `scrollTop = scrollHeight` is simple and works in tests. `scrollIntoView` is also fine in browsers but is missing in jsdom.
- Use `role="log"` with `aria-live="polite"` so new messages are announced.
- Disable Send while pending to avoid overlapping requests. Use a `<form>` so Enter works for free.
- Real systems use WebSockets, pagination of history (preserving scroll offset when prepending) and virtualization.

## What to say in the interview
"I append the user's message immediately and then await the API, so the UI feels instant. If the call fails I mark that message as failed with a Retry that calls the same function. For scrolling I keep a ref to the list and an effect on `messages` that sets `scrollTop` to `scrollHeight`. I track in a ref whether the user is near the bottom, so a bot reply never pulls someone away from older messages, while their own message always scrolls. The list is a `role=\"log\"` live region."

## Common mistakes
- Scrolling in the click handler instead of an effect (the DOM has not updated yet, so you scroll to the old bottom).
- Always scrolling to the bottom, even when the user is reading history.
- Storing "near bottom" in state, which causes a re-render on every scroll event.
- Using the index as key, or `Date.now()` as the id (two messages in the same millisecond collide).
- Forgetting to clear the typing indicator on error (use `finally`).

## Common follow-up questions
- How do you add a "Jump to latest" button?
- How do you prepend older messages without the viewport jumping?
- How would you virtualize a huge history?
- How would you switch to WebSockets and handle reconnects?
