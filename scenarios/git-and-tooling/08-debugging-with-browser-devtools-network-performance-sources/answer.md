# Debugging with browser DevTools (Network, Performance, Sources)

**DevTools lets you observe what the browser actually did: the requests it made (Network), the code it ran step by step (Sources) and where time went (Performance).** Good debugging is picking the right panel for the symptom, forming a hypothesis, and proving it with evidence instead of guessing.

## Analogy
A doctor does not guess. Blood tests (**Network**) show what went in and out of the body, a live monitor (**Sources** debugger) lets you watch one heartbeat at a time, and a stress test with a heart rate trace (**Performance**) shows where it struggles under load.

## Pick the panel from the symptom
```mermaid
flowchart TD
  S[Symptom] --> A{What is wrong?}
  A -->|Wrong or missing data, failed call| N[Network]
  A -->|Wrong behaviour or logic error| SR[Sources debugger]
  A -->|Slow load, jank, freeze| P[Performance and Lighthouse]
  A -->|Wrong layout or styles| E[Elements]
  A -->|Cookies, storage, cache, service worker| AP[Application]
  A -->|Memory grows over time| M[Memory]
```

## Network panel
- **Reload with the panel open** and tick **Disable cache** to see the worst case. Use **Preserve log** across navigations.
- **Filter:** `Fetch/XHR`, `JS`, `Img`, or the text box (`status-code:500`, `larger-than:1M`, `-domain:analytics.com`).
- **Waterfall:** look for blocking requests, long "Waiting for server response" (TTFB, backend or cold cache), big "Content Download" (payload size), requests that start late because they depend on a previous one (a request chain).
- **Throttling:** `Slow 4G` and `Offline` to simulate real users. Combine with CPU throttling in Performance.
- **Inspect a request:** Headers (status, method, CORS, `cache-control`, `content-encoding`), Payload, Preview and Response, Timing, Initiator (which line of code started it).
- Right click, **Copy as cURL / fetch** to replay it in a terminal. **Block request URL** to see how the page behaves when a script or API fails. **Override** a response locally (Local overrides) to test fixes without touching the server.
- Check compression (`br` or `gzip`), caching (`304`, `from disk cache`), image sizes and formats, and the number of requests.

## Sources panel (debugger)
- Open files with `Ctrl+P`, search all files with `Ctrl+Shift+F`. With **source maps** you debug your original TypeScript or JSX, not the minified bundle.
- **Breakpoint types:**
  - Line breakpoint: click the line number.
  - **Conditional breakpoint:** right click, `product.id === 42`, so it only stops when needed.
  - **Logpoint:** logs an expression without editing code or stopping, no more `console.log` litter.
  - **DOM breakpoint** (Elements, right click a node): break on attribute change, subtree change, node removal.
  - **XHR/fetch breakpoint:** break when a URL containing a string is requested.
  - **Event listener breakpoint:** break on `click`, `keydown`, timers, and so on.
  - **Pause on exceptions** (and on caught exceptions) to find where an error really starts.
- **Stepping:** Resume `F8`, step over `F10`, step into `F11`, step out `Shift+F11`. Use `debugger;` in code for a hard breakpoint.
- **While paused:** read the **Scope** (local, closure, global values), the **Call stack** (click a frame to jump up), add **Watch** expressions and evaluate anything in the Console.
- **Blackbox** third party scripts and framework internals so stepping skips them.
- **Local overrides** and **Snippets** let you try a code fix quickly.

## Performance panel
1. Open in an incognito window (no extensions), set **CPU 4x or 6x slowdown** and network throttling.
2. Press Record, perform the action (or reload with the reload button), Stop.
3. Read the result:
   - **Main thread flame chart:** wide bars are expensive functions. Tasks over 50 ms are **long tasks** (red corner flag) and block input.
   - Colours: yellow scripting, purple layout and style recalculation, green paint. Many purple blocks in a loop is **layout thrashing** (reading `offsetHeight` after writing styles).
   - **Bottom-Up / Call Tree** tabs tell you which function took the most self time.
   - **Timings** lane shows FCP, LCP and layout shifts; **Interactions** shows INP for each click or key press.
4. Fix one thing, re-record, and compare numbers.

Core Web Vitals: **LCP** (largest paint, loading, good under 2.5 s), **INP** (responsiveness to interactions, good under 200 ms), **CLS** (visual stability, good under 0.1). **Lighthouse** gives a lab audit with suggestions, and the **Performance insights** and field data show what real users see.

## Applying it to the three reports

| Report | Panel | What to look for | Likely cause and fix |
|---|---|---|---|
| Old filter results show | **Network** then **Sources** | Two overlapping `/api/products?filter=` requests; the older response arrives last. Initiator points to the effect. | A race condition. Cancel the earlier request with `AbortController` in the effect cleanup or ignore stale responses (`let ignore = false`), or use a data library (React Query) |
| Slow on a phone | **Network** + **Performance** (throttled) + Lighthouse | Large JS bundle, uncompressed images, a long request chain, a big LCP image loaded late, long tasks during hydration | Code split with `import()`, compress and size images (`srcset`, modern formats), preload the LCP image, `defer` scripts, cache and CDN, trim dependencies |
| Freeze on Add to cart | **Performance** | A 900 ms long task after the click: a synchronous loop or a heavy re-render of the whole list; INP is poor | Memoise or virtualise the list, update state locally and optimistically, move heavy work into a Web Worker, split the work into smaller tasks, `startTransition` for non-urgent updates |

A quick race condition fix to show the idea:

```js
useEffect(() => {
  const controller = new AbortController();
  fetch(`/api/products?filter=${filter}`, { signal: controller.signal })
    .then((r) => r.json())
    .then(setProducts)
    .catch((e) => { if (e.name !== 'AbortError') setError(e); });
  return () => controller.abort(); // previous request is cancelled when filter changes
}, [filter]);
```

## Other panels
- **Console:** errors, warnings, `console.table`, `console.time`, `$0` (selected element), `copy(obj)`, the "Preserve log" option. Use the issues tab for CORS and cookie problems.
- **Elements:** inspect and edit DOM and CSS live, computed styles, box model, force `:hover` state, layout (flex and grid) overlays.
- **Application:** cookies, local and session storage, IndexedDB, service workers, cache storage, "Clear site data".
- **Memory:** heap snapshots and allocation timelines. Take a snapshot, repeat the action, take another, compare to find detached DOM nodes and leaks.
- **React DevTools:** component tree, props and state, and the Profiler to see why a component rendered.
- **Lighthouse:** performance, accessibility, SEO and best practice audits.

## A debugging method
1. **Reproduce** reliably (steps, data, browser, network). Write it down.
2. **Narrow** the scope: which request, component or commit? `git bisect` can find the commit.
3. **Hypothesise** and **observe** with the right panel. Do not change code until you have evidence.
4. **Fix** one thing at a time.
5. **Verify** (same steps, plus a test) and measure again, then explain the root cause in the PR.

## What to say in the interview
"I start from the symptom. Wrong or missing data goes to Network: I check status, payload, timing and the initiator, and I look for races between requests. Wrong behaviour goes to Sources: source maps, a conditional breakpoint or logpoint, then the call stack and scope. Slowness goes to Performance and Lighthouse with CPU and network throttling: I find long tasks, layout thrashing and LCP and INP issues, fix one thing and measure again. I also use the Console, Application and Memory panels, and React DevTools for re-render problems."

## Common mistakes
- Debugging only with scattered `console.log` calls and leaving them in.
- Profiling in a development build, with extensions, on a fast machine. Use a production build and throttling.
- Changing several things at once, so you do not know what worked.
- Leaving "Disable cache" on and assuming real users see the same speeds.
- Debugging minified code because source maps are missing.
- Optimising something you did not measure.

## Common follow-up questions
- How do you find why a React component re-renders too much? (React Profiler, "why did this render")
- What are LCP, INP and CLS and how do you improve each?
- How do you debug a memory leak?
- How do you debug something only reproducible on a user's device or in production? (source maps, error tracking, session replay, remote debugging)
- How do you debug a CORS error from the Network panel?
