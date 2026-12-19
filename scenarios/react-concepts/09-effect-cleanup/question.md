# Effect cleanup

`fakeServer.js` simulates a chat server. `connect(room, onMessage)` opens a connection that delivers a message every second. `disconnect()` closes it. The header shows how many connections are open right now.

`ChatRoom` connects inside `useEffect`. The room can be changed with a dropdown and the whole chat can be hidden.

## Your task
1. Predict: you switch the room twice (general -> random -> help). How many connections are open?
2. Run it, then also hide and show the chat. Watch the counter and the message list (messages from old rooms keep arriving!).
3. Fix `ChatRoom` with a **cleanup function** so there is always exactly one connection while the chat is visible and zero when hidden.

## What you should observe (solution)
| Action | Open connections |
|---|---|
| Chat visible (`general`) | `1` |
| Switch to `random`, then `help` | `1` (console: disconnect, then connect each time) |
| Hide chat | `0` |
| Show chat again | `1` |

In the starter the same actions give `1, 3, 3, 4`, and messages from every room you ever visited keep appearing.
