# Core Web Vitals LCP / CLS / INP

**Core Web Vitals are three user centred metrics Google uses to judge real page experience: loading (LCP), visual stability (CLS) and responsiveness (INP).** They are measured on real users (field data) and affect search ranking and conversion.

## Analogy
Entering a **restaurant**. LCP is how long until your main dish arrives. CLS is the table being moved while you reach for your fork. INP is how long the waiter takes to react when you raise your hand.

## Key points
| Metric | Measures | Good | Needs work | Poor |
|---|---|---|---|---|
| **LCP** Largest Contentful Paint | Time until the biggest element in the viewport (hero image, headline block) is painted | <= 2.5 s | 2.5 to 4 s | > 4 s |
| **CLS** Cumulative Layout Shift | Sum of unexpected layout movement (score, no unit) | <= 0.1 | 0.1 to 0.25 | > 0.25 |
| **INP** Interaction to Next Paint | Worst (about the 98th percentile) delay from a click, tap or key press until the next frame is painted | <= 200 ms | 200 to 500 ms | > 500 ms |

Scores are judged at the **75th percentile** of real visits, split by mobile and desktop.

### LCP: causes and fixes
```mermaid
flowchart LR
    A[Slow server response TTFB] --> E[LCP]
    B[Render blocking CSS and JS] --> E
    C[Late discovery of the hero image] --> E
    D[Huge unoptimised image] --> E
```
- Slow server: CDN, caching, SSR / static generation, fewer redirects.
- Render blocking: inline critical CSS, `defer` scripts, code split, remove unused JS.
- Hero image: `<link rel="preload" as="image">` or `fetchpriority="high"`, **do not lazy-load it**, no client-side only rendering of the hero.
- Image weight: WebP or AVIF, `srcset` and `sizes`, correct dimensions, compress, `next/image`.
- Fonts: `font-display: swap`, preload the main font.

### CLS: causes and fixes
- Images, videos and iframes without `width` and `height` (or `aspect-ratio`): **always reserve space**.
- Ads, embeds, cookie banners injected above content: reserve a slot, or overlay instead of pushing.
- Web font swap that changes text size: `size-adjust` or preload, or a similar fallback font.
- Content inserted above existing content after load (skeletons with the right height help).
- Animations: use `transform` and `opacity`, not `top`, `height` or `margin`.

### INP: causes and fixes
- Cause: the main thread is busy (**long tasks** over 50 ms) when the user interacts: heavy JS, big re-renders, expensive event handlers, third party scripts.
- Measure: Chrome DevTools Performance panel (Interactions track), the `web-vitals` library with attribution, React Profiler.
- Fixes:
  - Break long tasks apart (`setTimeout`, `scheduler.postTask`, `requestIdleCallback`).
  - React: `useTransition` / `useDeferredValue`, `memo`, virtualise big lists, avoid state that re-renders the whole tree.
  - Move heavy computation to a **Web Worker**.
  - Give instant visual feedback first (pressed state), do the heavy work after.
  - Debounce expensive handlers, and load third party scripts late (`async`, `defer`, facade).

### Measuring
- **Lab data** (Lighthouse, DevTools): reproducible, good for debugging, simulated device and network. Not real users. Lighthouse cannot measure INP (it measures TBT as a proxy).
- **Field data** (CrUX, Search Console, RUM with the `web-vitals` library): real users, real devices. This is what Google uses.
- Typical loop: find the worst metric in field data, reproduce in lab, fix, ship, confirm in field data (it takes about 28 days to update in CrUX).

```js
import { onLCP, onCLS, onINP } from "web-vitals";
const send = (metric) => navigator.sendBeacon("/analytics", JSON.stringify(metric));
onLCP(send);
onCLS(send);
onINP(send);
```

## What to say in the interview
"LCP is the time to render the largest visible element, target under 2.5 seconds. CLS is unexpected layout movement, target under 0.1. INP is the worst interaction latency, target under 200 ms. For LCP I would find the LCP element, make sure it is discoverable early with preload or fetchpriority and never lazy-loaded, optimise its size and fix server time. For CLS I reserve space for every image, ad and embed. For INP I look for long tasks in the Performance panel and break them up, use transitions and memoisation in React, or move work to a worker. I would confirm with field data from the web-vitals library, not only Lighthouse."

## Common mistakes
- Lazy-loading the hero image (it delays LCP).
- Treating a Lighthouse score as the truth: it is lab data on one simulated device.
- Optimising average values instead of the 75th percentile.
- Images without dimensions, and late injected banners causing CLS.
- Still talking about FID: **INP replaced FID** as a Core Web Vital in March 2024. FID measured only the first input delay, INP covers all interactions.
- Fixing symptoms (more `memo`) without finding the long task first.

## Common follow-up questions
- What are TTFB, FCP, TBT and how do they relate to the three vitals?
- How does a client side rendered SPA usually score on LCP versus an SSR page?
- How would you build a performance budget and fail CI when it is exceeded?
- How do you debug a CLS issue that only happens for some users?
