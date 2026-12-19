# Debounced search with API

**Debouncing delays an action until the user has stopped triggering it for a set time.** For search-as-you-type it turns one request per keystroke into one request per pause.

## Analogy
An elevator door: every time someone steps in, the door waits again before closing. It only closes after nobody has entered for a few seconds.

## Key points
- Two values: `query` (updates on every keystroke so the input feels instant) and `debouncedQuery` (updates after the pause).
- `useDebounce(value, delay)`: `useEffect(() => { const id = setTimeout(() => setDebounced(value), delay); return () => clearTimeout(id); }, [value, delay])`. Every new keystroke runs the cleanup, which cancels the previous timer. That cleanup **is** the debounce.
- The fetch effect depends on `debouncedQuery`. Typing `java` fast: the debounced value only changes once.
- Guard against races: `let ignore = false; ... return () => { ignore = true }`. A slow response for `r` can arrive after the response for `ru`. Without the guard it would overwrite the newer list.
- Skip the call for empty input and reset the results.
- Statuses: `idle`, `loading`, `error`, `success`. The empty result list is a case of success.
- Under StrictMode the effects run twice in development, which the cleanups handle correctly.

## What to say in the interview
"I split the input into an instant value and a debounced value using a small `useDebounce` hook built on `setTimeout` and `clearTimeout` in an effect cleanup. The search effect listens to the debounced value, ignores empty input, and uses an ignore flag so out of order responses cannot overwrite newer ones. For true cancellation I would add an AbortController."

## Common mistakes
- Debouncing the **input value itself**, so typing feels laggy. The input must stay instant.
- Creating the debounced function inside the component body without memoising it: a new timer each render, so nothing is debounced.
- Missing `clearTimeout` in the cleanup (that makes it a delay, not a debounce).
- Calling the API with an empty string.
- No race protection, so results flicker or show stale data.

## Common follow-up questions
- Debounce versus throttle?
- AbortController versus an ignore flag?
- How would you cache previous queries?
- How would you test it with fake timers?
