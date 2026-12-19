# pub / sub

**Publish/subscribe decouples senders from receivers: publishers send messages to a named topic and subscribers listen to that topic.** Neither side holds a reference to the other.

## Analogy
A **newspaper subscription**: the publisher prints an edition and the delivery service brings it to everyone subscribed. The publisher never knows who the readers are, and readers can cancel any time.

## Key points
- Data structure: `Map<topic, Set<handler>>`.
- `subscribe` returns an `unsubscribe` closure. That is the cleanest cleanup API (React `useEffect` returns the same shape).
- `publish` iterates over a **copy** of the handlers, so unsubscribing inside a handler is safe.
- Isolate errors: one bad subscriber must not break the rest.
- Remove empty topics from the Map to avoid memory leaks.
- Pub/sub vs observer: pub/sub has a **broker** in the middle and topics, the observer pattern has the subject calling its observers directly.

## What to say in the interview
"I keep a Map from topic to a Set of handlers. `subscribe` adds the handler and returns an unsubscribe function. `publish` copies the Set and calls each handler inside try/catch so one failure cannot block others, and it returns how many handlers ran. Empty topics are deleted so the Map does not grow forever."

## Common mistakes
- Looping over the live collection while handlers unsubscribe.
- No unsubscribe, which leaks handlers (and the objects they close over).
- A throwing handler that stops later handlers.
- Using an array and then calling the same handler twice.

## Common follow-up questions
- Add wildcard topics and message replay (last value).
- Make delivery async (microtask or queue).
- How does Redux `subscribe` or the browser `EventTarget` compare?
