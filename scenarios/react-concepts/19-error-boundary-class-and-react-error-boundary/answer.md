# Error boundary (class and react-error-boundary)

**An error boundary is a class component that catches JavaScript errors thrown while rendering its descendants and shows a fallback UI instead of unmounting the whole tree.** There is no hook equivalent, so most teams use the `react-error-boundary` package.

## Analogy
A fuse box. When one appliance shorts out, only that circuit trips. The rest of the house keeps its lights on, and you can flip the switch back (reset) once the fault is fixed.

## Key points
- A boundary needs `static getDerivedStateFromError(error)` (render phase: set state to show the fallback) and/or `componentDidCatch(error, info)` (commit phase: side effects like logging, `info.componentStack`).
- It catches errors in: rendering, lifecycle methods, constructors of children below it.
- It does **not** catch: event handlers, async code (`setTimeout`, promises), server side rendering errors, or errors thrown in the boundary itself.
- For event handlers use `try/catch`; to route into a boundary use `useErrorBoundary().showBoundary(err)`.
- An uncaught render error with no boundary unmounts the entire React tree (white screen).
- **Granularity**: one at the root as a safety net, plus boundaries around routes and risky widgets so a failure stays local.
- **Reset** strategies: a button (`resetErrorBoundary`), a changing `resetKeys` array (for example route or id), or remounting with a `key`.
- In development React re-throws caught errors to the console and the dev overlay shows them. That is normal.

```jsx
<ErrorBoundary
  FallbackComponent={Fallback}
  onReset={() => setCrash(false)}
  resetKeys={[userId]}
  onError={(error, info) => report(error, info.componentStack)}
>
  <Profile />
</ErrorBoundary>
```

## What to say in the interview
"Error boundaries are class components with getDerivedStateFromError to show a fallback and componentDidCatch to log. They only cover render and lifecycle errors, not event handlers or async code, so for those I use try/catch or the useErrorBoundary hook from react-error-boundary. I place one at the root and more around independent widgets, and give them a reset path with a button or resetKeys."

## Common mistakes
- Expecting a boundary to catch an error thrown in `onClick` or inside `fetch().then`.
- Putting a single boundary at the root only, so one small widget kills the page.
- A fallback that throws itself.
- Resetting the boundary without fixing the state that caused the crash, which crashes again immediately.
- Swallowing errors in `componentDidCatch` without reporting them.

## Common follow-up questions
- Why can't an error boundary be a function component?
- How do you integrate Sentry or another reporting tool?
- How would you handle errors from React Query or Suspense data fetching?
- What does `resetKeys` do, and what would you use as keys?
