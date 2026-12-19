# Design a notification system

Design the **frontend of a notification system** for a collaboration web app. Users get short-lived toasts for things they just did ("Saved"), a bell icon with an unread badge that opens a notification centre ("Ana commented on your doc"), and optionally browser push notifications when the tab is closed.

You have about 45 minutes.

## Requirements

**Functional**
- Toast notifications: success, error, info, with optional action ("Undo"), auto-dismiss, stacking.
- Notification centre: list, unread badge count, mark one or all as read, click to navigate, load older ones.
- Realtime delivery while the app is open.
- Web Push when the app is closed (with permission).
- User preferences per type and channel (in-app, push, email).
- Read state is in sync across tabs and devices.

**Non-functional**
- A new notification appears within about 2 seconds while the app is open.
- A burst (for example 200 events in a minute) must not flood or freeze the UI.
- Never lose a notification across a reconnect or reload.
- Accessible: announced to screen readers without stealing focus.
- Respect privacy and do not spam: rate limit, grouping, quiet hours.

## What to cover

1. Types of notifications and their channels.
2. Component and data architecture (toast manager versus inbox).
3. Delivery: realtime, push, polling fallback, de-duplication.
4. Unread count and read state synchronisation.
5. Grouping, preferences, permission UX.
6. Accessibility and performance.
7. Trade-offs.

## Example scenarios

| Situation | Expected behaviour |
|---|---|
| Teammate comments while you are in the app | Bell badge goes from 2 to 3 and a toast appears |
| You read the notification on your phone | The badge on your laptop drops without a reload |
| 30 people like your post in one minute | One grouped item, "30 people liked your post" |
| App closed, someone mentions you | A system push notification appears, clicking it focuses or opens the right page |
| Browser comes back online after an hour | Missed notifications are fetched and the badge is correct |
