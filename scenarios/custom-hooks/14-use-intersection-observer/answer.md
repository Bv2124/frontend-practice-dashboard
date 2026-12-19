# useIntersectionObserver

**`useIntersectionObserver` wraps the browser's `IntersectionObserver` so a component can react to an element entering or leaving the viewport.** The browser does the work off the main thread; you just read a boolean.

## Analogy
It is a **motion sensor light** on a porch. You point it at a spot (the element), it tells you when someone steps into the zone (`isIntersecting`), and with `freezeOnceVisible` it stays switched on after the first visitor. You must unplug the sensor (`disconnect`) when you leave, or it keeps watching an empty porch.

## Key points
- `new IntersectionObserver(callback, { threshold, root, rootMargin })`, then `observer.observe(node)`. The callback gets an **array of entries**.
- Hand the element over with a **callback ref** stored in state (`const [node, setNode] = useState(null)`). Unlike `useRef`, setting state re-runs the effect when the element mounts, unmounts or is swapped.
- Cleanup: `observer.disconnect()`. Always.
- `threshold: 0.5` means "at least half visible". `rootMargin: "200px"` fires 200px before it is really visible (great for preloading).
- `freezeOnceVisible` is a small optimisation for lazy images and reveal animations: no observer is kept after the first hit.
- Arrays are compared by reference. If a caller passes `threshold={[0, 0.5]}` inline, the effect would re-run every render, so build a stable key such as `threshold.join(",")`.
- **Guard** `typeof IntersectionObserver === "undefined"` for the server and for test environments.
- Infinite scroll: observe an empty "sentinel" element after the list. When it intersects, load more. Ignore it while a load is in progress and when there is nothing left.
- Much cheaper than a `scroll` listener plus `getBoundingClientRect()` which forces layout.

## What to say in the interview
"I use a callback ref stored in state so the effect re-runs whenever the element changes. In the effect I create an `IntersectionObserver` with the threshold, root and margin, observe the node, store the first entry in state and disconnect in the cleanup. I guard for environments without `IntersectionObserver`, keep array thresholds stable with a key, and offer `freezeOnceVisible` for reveal-once cases like lazy images. I prefer it over scroll listeners because the browser batches the work and it does not force layout."

## Common mistakes
- Using `useRef` and an effect with `[ref.current]`: refs do not trigger re-runs, so the observer never attaches if the node mounts late.
- Forgetting `disconnect()`: observers leak and keep firing.
- Using `entries[entries.length - 1]` vs `entries[0]` carelessly with multiple elements. Use one observer per hook instance, or loop over entries.
- Triggering the infinite-scroll load twice because the sentinel stays visible while loading.
- A new options object or array every render recreates the observer each time.

## Common follow-up questions
- How would you lazy load images with this hook?
- How would you show an "active section" highlight in a table of contents?
- How does `rootMargin` interact with scroll containers (`root`)?
- When would you use `ResizeObserver` or `MutationObserver` instead?
