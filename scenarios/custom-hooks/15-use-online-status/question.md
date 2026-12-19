# useOnlineStatus

Write a hook `useOnlineStatus()` that returns whether the browser is currently online and re-renders the component when it goes offline or comes back. The demo shows a status banner, a sync button that is disabled offline, and two buttons that dispatch the browser events so you can test it without touching your Wi-Fi.

You edit **`useOnlineStatus.js`**. `App.js` is the demo and is already finished.

## API

```js
useOnlineStatus(): boolean
```

| Result | Meaning |
|---|---|
| `true` | The browser reports a network connection. |
| `false` | The browser is offline. |

## Requirements
1. The first render returns `navigator.onLine` (or `true` when there is no `navigator`, e.g. on the server).
2. Listen to the `online` and `offline` events on `window` and update the value.
3. Remove both listeners on unmount.
4. Reusable: two components can call the hook independently and both stay in sync.

## Expected behaviour
| Action | Result |
|---|---|
| Open the page with a connection | `true`, banner shows "Online" |
| Chrome DevTools, Network tab, throttling "Offline" | `false`, banner "You are offline", Sync disabled |
| Go back to "No throttling" | `true` again |
| Click **Simulate offline** in the demo | `window` receives an `offline` event and the UI flips |

> `navigator.onLine === true` only means "connected to a network", not "the internet works". Say that in the interview.
