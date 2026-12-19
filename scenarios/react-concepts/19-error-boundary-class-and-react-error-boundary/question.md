# Error boundary (class and react-error-boundary)

One broken widget should not blank the whole page. Contain the crash with an **error boundary**, first by writing the class yourself, then with the `react-error-boundary` library.

## Requirements
1. Write a class component `ErrorBoundary` (in `ErrorBoundary.js`):
   - catches errors thrown while rendering its children,
   - shows a fallback with the error message and a **Try again** button,
   - logs the error and component stack in `componentDidCatch`,
   - **Try again** clears the error and re-renders the children.
2. `App` has two widgets, `Profile` and `Stats`, in separate boundaries. `Profile` throws when its **Crash** button sets `crash = true`. `Stats` must keep working while `Profile` is broken.
3. Wrap a third widget with `ErrorBoundary` from **react-error-boundary** using `FallbackComponent`, `onReset` and `resetKeys`.
4. Show that an error thrown in an **event handler** is NOT caught by the boundary. Use `useErrorBoundary().showBoundary(error)` to send it there on purpose.

## Expected behaviour
| Action | Result |
|---|---|
| Click **Crash** in Profile | Only the Profile card is replaced by a fallback; Stats still works |
| Click **Try again** | Profile renders again (crash flag reset) |
| Change the `userId` select in the library widget while in error | Boundary resets by itself (`resetKeys`) |

> The Sandpack preview may show a red error overlay in dev mode for a caught error. Close it; the app below is still running.
