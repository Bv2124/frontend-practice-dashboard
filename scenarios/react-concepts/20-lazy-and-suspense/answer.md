# lazy and Suspense

**`React.lazy` loads a component's code on demand through a dynamic `import()`, and `Suspense` shows a fallback while it loads.** The bundler turns each dynamic import into a separate file (a chunk), so the first page load ships less JavaScript.

## Analogy
A restaurant kitchen that only starts cooking the dessert when someone orders it. The waiter (Suspense) tells the table "coming soon" while the chef works, instead of making every guest wait for every dish up front.

## Key points
- `lazy(() => import("./Heavy"))` returns a component. The import runs the first time it is rendered.
- The module must have a **default export** (or map a named export: `import("./X").then(m => ({ default: m.X }))`).
- Declare `lazy` at **module level**. Inside a component it creates a new component type on every render and the state is lost.
- A lazy component must be under a `<Suspense fallback>`. You can place one Suspense above several lazy children.
- Best split points: routes, modals, tabs, heavy libraries (charts, editors, maps).
- Failure (network, stale chunk after a deploy) rejects the promise and the error is thrown into the tree, so add an **error boundary** with a retry.
- **Preload** by calling the same `import()` early (hover, idle time). The browser caches the module so the real render resolves immediately.
- Suspense is a general mechanism: React 18 uses it for streaming SSR, and React 19 `use(promise)` and frameworks use it for data.
- In dev, StrictMode may render twice, but the import is only started once because modules are cached.

## What to say in the interview
"I split by route and by heavy, rarely used widgets. I declare the lazy component at module level with a dynamic import, render it under Suspense with a meaningful fallback, and wrap that in an error boundary with a retry for chunk errors. For perceived speed I preload the chunk on hover or when the route is likely."

## Common mistakes
- Calling `lazy()` inside the component body.
- Forgetting `Suspense` (React throws an error that a component suspended).
- Lazy loading tiny components, where the extra request costs more than the saved bytes.
- A fallback that causes layout shift (give it the same height).
- No error handling for failed chunk downloads.

## Common follow-up questions
- How would you lazy load a named export?
- How do you measure that the bundle got smaller?
- How would you retry a failed dynamic import automatically?
- What does `startTransition` change when a lazy component is about to appear?
