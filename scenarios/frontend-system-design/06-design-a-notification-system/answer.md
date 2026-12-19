# Design a notification system

**A notification system has two faces: transient toasts managed locally, and a persistent inbox backed by the server, fed by a realtime channel with Web Push as the offline channel.** The server is the source of truth for read state; the client is a synchronised cache.

## Analogy
A **post office with a doorbell**. Letters (notifications) are kept in your mailbox (server inbox) whether or not you are home. When you are home, the doorbell (realtime connection) rings. When you are out, a courier texts you (Web Push). Opening a letter anywhere marks it as read everywhere.

## Two kinds of notification

| | Toast (ephemeral) | Notification centre (persistent) |
|---|---|---|
| Source | Local UI events, API results | Server events about other people or systems |
| Lifetime | 3 to 8 seconds | Until read or expired |
| Storage | In memory only | Server database |
| Examples | "Saved", "Network error" | "Ana mentioned you" |
| Relation | A new inbox item may also **surface as a toast** while the app is open | The inbox is the full history |

## Architecture

```mermaid
flowchart TD
  EV[Event happens on server] --> NS[Notification service]
  NS --> DB[(Inbox store)]
  NS --> PREF{User preferences}
  PREF -->|in-app| RT[Realtime gateway SSE or WebSocket]
  PREF -->|push| WP[Web Push service]
  PREF -->|email| EM[Email]
  RT --> CL[Client connection manager]
  CL --> ST[Notification store]
  ST --> BELL[Bell and unread badge]
  ST --> LIST[Inbox list]
  ST --> TM[Toast manager]
  WP --> SW[Service worker]
  SW -->|click| NAV[Open or focus the app]
```

## Client structure

```
<AppShell>
  <ToastRegion />            role="status", one fixed container, toast queue
  <Header>
    <NotificationBell />     badge, aria-label "Notifications, 3 unread"
    <NotificationPanel />    popover or page, list, filters (All, Unread), Mark all read
      <NotificationItem />   icon, text, time, read state, link
```

- **Toast manager**: a small store with an imperative API, `toast.success("Saved")`, so any code (not only components) can fire one. It keeps a queue, limits visible toasts to 3 to 5, de-duplicates identical messages, pauses the timer on hover and focus, and supports an action button.
- **Notification store**: normalised `items` by id, ordered ids, `unreadCount`, `cursor`, `status`. Server cache (TanStack Query) plus realtime events that patch the cache.

## Data model and API

```
GET  /api/notifications?limit=20&cursor=...       list (newest first)
GET  /api/notifications/unread-count              cheap number for the badge
POST /api/notifications/read      { ids: ["n1","n2"] } or { all: true, before: "<ts>" }
GET  /api/notification-preferences
PUT  /api/notification-preferences  { mention: { inApp: true, push: true, email: false }, ... }
POST /api/push-subscriptions      { endpoint, keys }  (from PushManager.subscribe)
```

```json
{
  "id": "n_981", "type": "comment", "groupKey": "doc_5:comment",
  "actors": ["Ana", "Ben"], "count": 2,
  "text": "Ana and Ben commented on Q3 plan",
  "url": "/docs/5#c12", "createdAt": "2026-01-10T10:00:00Z", "readAt": null
}
```

- Store `readAt` (a timestamp) rather than a boolean; "mark all read" is `before: <timestamp>`, which is idempotent and race free.
- Cursor pagination for the inbox, as for any growing list.

## Delivery

1. **App open**: realtime stream (SSE or WebSocket). On message: upsert into the store (by `id`, which de-duplicates), bump the badge, maybe show a toast (only for high-priority types; the bell alone is enough for low priority).
2. **Reconnect or tab wake-up**: call `GET /api/notifications?after=<lastSeenId>` or the unread count, to backfill. Never trust the stream to be gap free.
3. **Polling fallback** (30 to 60 s, paused when the tab is hidden) if realtime is unavailable.
4. **App closed**: **Web Push**. The service worker receives a `push` event and calls `registration.showNotification(title, { body, tag, data: { url } })`. In `notificationclick`, it focuses an existing window (`clients.matchAll`) or opens a new one (`clients.openWindow(url)`).
5. **Suppress duplicates**: if the app is open and focused, the server (or the service worker, by checking `clients.matchAll`) should skip the system notification, and use `tag` so a newer notification replaces an older one.
6. Email is the final fallback for important items not read within N minutes (server job).

```js
// service worker
self.addEventListener("push", (event) => {
  const data = event.data.json();
  event.waitUntil(
    self.registration.showNotification(data.title, { body: data.body, tag: data.groupKey, data: { url: data.url } })
  );
});
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(clients.openWindow(event.notification.data.url));
});
```

## Unread count and cross-tab, cross-device sync

- The server owns `unreadCount`. The client shows it optimistically after local actions, and reconciles with server values from the stream or the count endpoint.
- **Across devices**: marking as read sends an event on the realtime channel to the user's other connections (`notification.read` with ids), which patch their stores.
- **Across tabs**: use `BroadcastChannel("notifications")` or a shared worker to avoid every tab opening its own connection (one leader tab connects and rebroadcasts). Without that, N tabs means N connections.
- Update `document.title` ("(3) App name") and the app badge (`navigator.setAppBadge`) from the same count.

## Grouping and noise control

- **Server side grouping** by `groupKey` within a time window: "30 people liked your post" updates one record instead of creating 30. The client renders `count` and `actors`.
- **Client side coalescing** of bursts: batch incoming events for about 500 ms and apply them in one store update; show at most one toast per second, and collapse extras into "5 new notifications".
- Preferences per type and channel; quiet hours; digest options.
- **Permission UX**: never call `Notification.requestPermission()` on page load. Ask after a user action or in a pre-prompt ("Get notified about mentions?"), explain value, handle "denied" (it cannot be asked again; show instructions in settings).

## Accessibility

- The toast region is `role="status"` (`aria-live="polite"`); errors that need attention use `role="alert"`. Toasts must **not steal focus**.
- Do not auto-dismiss toasts that contain an action too fast: at least 5 to 8 seconds, pause on hover and on keyboard focus, and offer the item in the inbox too (WCAG: enough time).
- The bell button has an accessible name with the count and uses `aria-expanded`; the panel is reachable by keyboard, Escape closes and returns focus to the bell.
- Do not rely on colour for unread state: add a dot with text for screen readers ("Unread").
- Respect `prefers-reduced-motion` for slide-in animations.

## Performance
- The count endpoint is tiny and cacheable for a few seconds; the list loads only when the panel opens (prefetch on hover or focus of the bell).
- Panel list: 20 items per page, infinite scroll; virtualise only if long.
- Keep the realtime connection to one per user; close it when the tab is hidden for a long time and resync on return.
- Lazy-load the push registration and service worker code after the first idle.

## Trade-offs

| Decision | Pros | Cons |
|---|---|---|
| SSE vs WebSocket | SSE is simpler for server to client | One-way only; fine as reads go over HTTP |
| `readAt` timestamp vs boolean | Idempotent bulk read | Slightly larger payload |
| Server grouping vs client grouping | Consistent across devices | More server logic |
| Toast for everything | Immediate | Noisy, annoys users; limit to high priority |
| Web Push | Reaches closed apps | Permission friction, Safari and iOS constraints (needs installed web app), payload size limits |
| Leader tab via BroadcastChannel | One connection | More complex, leader election and failover |

## Key points
- Toasts are local and ephemeral; the inbox is server owned and persistent.
- Realtime when open, Web Push when closed, backfill on reconnect.
- De-duplicate by id; `readAt` timestamps for idempotent read state.
- One connection per user, shared between tabs.
- Group and rate limit to prevent floods.
- Polite live regions; never steal focus; give toasts enough time.
- Ask for push permission in context, not on load.

## What to say in the interview
"I would separate local toasts, handled by a tiny imperative store with a queue and a polite live region, from the persistent inbox, which is server state in a query cache. New items arrive over SSE or WebSocket and are upserted by id, then backfilled by cursor after any reconnect. When the app is closed, a service worker shows Web Push notifications and routes the click. Read state uses timestamps so mark all read is idempotent, and read events are broadcast to the user's other devices and tabs. The server groups noisy events, and the client batches bursts so the UI never floods. The trade-off is operational complexity, which I accept because notifications are the main re-engagement channel."

## Common mistakes
- Using the toast system as the only record, so missed notifications are lost.
- Trusting the realtime stream to be gap free (no backfill).
- Opening one connection per tab.
- Requesting push permission immediately on page load.
- Toasts that vanish in 2 seconds, or steal focus.
- Counting unread on the client from the loaded page only (wrong beyond page 1).
- Duplicate alerts from both in-app and system notifications.

## Common follow-up questions
- How would you design the preferences screen and keep it consistent with server defaults?
- How would you implement quiet hours and digests?
- How would you test the service worker push flow?
- How would you handle thousands of notifications per user (retention, archive)?
- How would you localise notification text (server renders text versus client renders from type and params)?
