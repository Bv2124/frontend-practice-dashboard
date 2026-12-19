# pub / sub

Implement a small message broker with **topics**. Publishers and subscribers do not know each other; they only share a topic name.

## API

| Method | Behaviour |
|---|---|
| `subscribe(topic, handler)` | Register `handler` for `topic`. Returns an `unsubscribe()` function. |
| `publish(topic, data)` | Call every handler of `topic` with `data`. Returns the number of handlers that were called. |
| `subscribeOnce(topic, handler)` | Like `subscribe`, but is removed after its first message. |
| `clear(topic?)` | Remove all handlers of one topic, or of all topics if no argument. |

## Requirements
- Publishing to a topic without subscribers returns `0` and does not throw.
- Calling `unsubscribe()` twice is safe.
- If one handler throws, the other handlers still receive the message. Pass the error to an optional `onError(err, topic)` callback given to the constructor.
- The same handler subscribed twice to one topic is called once.

## Examples

| Code | Result |
|---|---|
| `const off = bus.subscribe("news", fn); bus.publish("news", "hi")` | `fn("hi")`, returns `1` |
| `off(); bus.publish("news", "hi")` | `fn` not called, returns `0` |
| `bus.publish("other", 1)` | returns `0` |
