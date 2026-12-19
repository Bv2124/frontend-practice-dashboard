# Toast notifications system

**A toast system is a global "show a message" service built from React context plus a list in state.** Any component calls `addToast`, the provider stores it, renders it, and removes it after a timeout.

## Analogy
Think of a **restaurant order screen in a kitchen**. Any waiter (component) can push a ticket onto the screen (addToast). Each ticket expires on its own timer, or the cook can tap it away.

## Key points
- **Context** removes prop drilling: `ToastProvider` owns state, `useToast()` reads the `addToast` function.
- State is an array of `{ id, message, type }`. Add with spread, remove with `filter`: never mutate.
- A **unique id** is needed for removal and for `key`. A `useRef` counter is simple and survives re-renders.
- Auto dismiss lives in the `Toast` component's `useEffect`. The cleanup `clearTimeout` stops a timer if the toast was closed manually. This is the classic effect-cleanup example.
- Wrap `addToast` and `removeToast` in `useCallback` so the context value is stable and consumers do not re-render needlessly.
- Accessibility: `aria-live="polite"` container, `role="alert"` for errors, a close button with an `aria-label`.
- StrictMode runs the effect twice in dev. Because of the cleanup you still get exactly one dismissal.

## What to say in the interview
"The provider keeps a toasts array and exposes `addToast` and `removeToast` through context, with a `useToast` hook so consumers stay simple. Each toast owns its timer in a `useEffect` that is cleared on cleanup, so closing early never leaks a timer. I give ids from a ref counter and use them as keys. The stack is an `aria-live` region so screen readers announce the messages."

## Common mistakes
- Using `setTimeout` inside `addToast` and never clearing it.
- Using the array index as `key` or as the id (removing one toast shifts the others).
- Putting a fast changing array in the same context value as the stable functions, so every consumer re-renders on each toast. Keep the functions in their own memoized value.
- Forgetting `aria-live`, so the message is invisible to screen reader users.

## Common follow-up questions
- How do you pause the timer on hover?
- How do you limit or queue toasts?
- How do you trigger a toast outside React (e.g. from an Axios interceptor)?
- How would you animate enter and exit?
