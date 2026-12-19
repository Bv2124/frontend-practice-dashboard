# Code splitting with lazy

**Code splitting breaks one big JavaScript bundle into smaller chunks that are downloaded on demand.** In React you do it with a dynamic `import()` wrapped in `React.lazy`, and show a placeholder with `<Suspense>` while the chunk loads.

## Analogy
A **restaurant menu**. You do not cook every dish in advance and put them all on the table. You cook the starter now and cook the dessert only when somebody orders it.

## Key points
- `import("./X")` is a dynamic import. The bundler (Vite, Webpack, Next) sees it and emits a separate chunk file.
- `lazy(() => import("./X"))` returns a component. React calls the loader the first time it is rendered.
- `<Suspense fallback={...}>` shows the fallback while any lazy child is pending. Place it close to the lazy part so the rest of the UI (tab buttons, header) stays visible.
- `lazy` needs a **default export**. For a named export: `.then(m => ({ default: m.Settings }))`.
- Declare `lazy(...)` at **module level**. Inside a component it creates a new component type every render and remounts it.
- Best split points: routes first, then big rarely used UI (modals, editors, charts, admin screens). Do not split tiny components: each chunk costs a network request.
- **Preload** on hover, focus or when idle: calling `import()` early warms the cache, so the real render is instant.
- A failed download rejects the promise. Wrap in an error boundary with a Retry button.
- Splitting improves first load (smaller main bundle), which helps LCP and TTI. Confirm with a bundle analyser.

## What to say in the interview
"I split at the route level first. Home stays in the main bundle, and Reports and Settings become `lazy(() => import(...))` at module level, each under a Suspense boundary near the tab content so the navigation stays usable. For named exports I map the module to a default. I preload on hover or focus so the click feels instant, wrap it in an error boundary for failed chunks, and check the result in a bundle analyser."

## Common mistakes
- Calling `lazy()` inside the component body (remounts and loses state).
- No Suspense boundary: React throws an error for a pending lazy component.
- One giant Suspense at the app root, so the whole page flashes to a spinner.
- Lazy-loading things that are always visible on first paint (it makes LCP worse, not better).
- Importing the heavy module statically somewhere else too: the bundler then keeps it in the main chunk and the split does nothing.
- Forgetting the error boundary for offline users.

## Common follow-up questions
- What is the difference between `React.lazy` and Next.js `dynamic(() => import(...), { ssr: false })`?
- How do you prefetch chunks for the likely next route?
- What does a chunk loading error look like and how do you recover (retry, reload)?
- How does `startTransition` help avoid the fallback flashing when switching tabs?
