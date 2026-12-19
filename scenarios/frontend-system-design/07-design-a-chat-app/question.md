# Design a chat app

Design the **web client of a chat application** (think of a team messenger). Users have a list of conversations (direct and group), open one, read history, send text and attachments, and see messages from others arrive live.

You have about 55 minutes.

## Requirements

**Functional**
- Conversation list sorted by latest activity, with last message preview and unread count.
- Message view: history that loads backwards on scroll up, new messages at the bottom.
- Send text and attachments; messages appear instantly, with status (sending, sent, delivered, read, failed) and retry.
- Realtime incoming messages, typing indicator, online presence.
- Works across reloads and short offline periods; unsent messages are not lost.

**Non-functional**
- Message appears for the recipient in under a second on a good connection.
- Smooth scrolling with 10,000 messages in a conversation.
- Correct ordering and no duplicates, even with reconnects and retries.
- Accessible and keyboard friendly (Enter to send, Shift+Enter for a new line).
- Handles flaky mobile networks.

## What to cover

1. Transport and protocol (WebSocket, heartbeat, reconnect).
2. Message identity, ordering, de-duplication, delivery states.
3. Client state: normalised store, optimistic sends, an offline outbox.
4. The reverse infinite list and scroll behaviour.
5. Typing, presence, read receipts (and how to throttle them).
6. Performance, accessibility, security.
7. Trade-offs.

## Example scenarios

| Situation | Expected behaviour |
|---|---|
| User presses Enter | The message appears at once with a clock icon, then a check when the server confirms |
| Network drops during send | The message shows "Failed, tap to retry" or retries automatically once reconnected, and is sent exactly once |
| User scrolls up near the top | The previous 50 messages load and the viewport stays on the same message |
| New message arrives while the user is reading old messages | No forced scroll; a "New messages" button appears |
| New message arrives while the user is at the bottom | The list stays pinned to the bottom |
