# Chat UI with auto scroll

Build a chat window that talks to a fake bot and keeps the newest message in view.

## Fake API (provided in `fakeApi.js`)
- `sendMessage(text)` returns a Promise that resolves after about 800 ms with `{ text: "..." }` (the bot reply).
- `setShouldFail(true)` makes the next calls reject with `Error("Network error")`. The demo has a checkbox for it.

## Requirements
1. A scrollable message list (fixed height, `overflow-y: auto`) with a few starter messages. Your messages align right, the bot's align left.
2. A form with a text input and a **Send** button. Enter submits. Blank messages are ignored. The input clears after sending.
3. Sending shows your message **immediately**, then a "Bot is typing..." indicator, then the bot reply.
4. **Auto scroll**: after a new message the list scrolls to the bottom. If the user has scrolled up to read history, a *bot* reply must **not** pull them down; their own sent message always scrolls to the bottom.
5. If the API fails, your message is marked **Failed to send** with a **Retry** button that re-sends it.
6. While waiting for a reply the Send button is disabled.
7. Accessibility: the list is `role="log"` with `aria-live="polite"`, the input has a label.

## Expected behaviour
| Action | Result |
|---|---|
| Type "Hi" + Enter | "Hi" appears right, typing indicator, bot reply appears left, list is scrolled to the bottom |
| Scroll up, wait for a bot reply | scroll position stays where it was |
| Tick "Simulate network error", send | message shows "Failed to send" with Retry |
| Untick, click Retry | message is delivered and the bot replies |

## Acceptance checklist
- [ ] Optimistic message, typing indicator, bot reply
- [ ] Auto scroll with the "do not hijack the user" rule
- [ ] Error state with Retry
- [ ] Send disabled while pending, blank input ignored
- [ ] `role="log"` list and labelled input
