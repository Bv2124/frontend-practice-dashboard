# Bundle size analysis steps

**Bundle analysis means building the app, visualising what each module contributes, and cutting the biggest or most avoidable parts.** Less JavaScript to download, parse and execute means faster load (LCP) and better responsiveness (INP).

## Analogy
**Packing for a trip.** You do not guess why the suitcase is heavy. You empty it on the bed (the treemap), see the three heaviest items, and decide what to leave, replace with a lighter version, or ship later.

## Key points
### The steps
```mermaid
flowchart TD
    A[1. Build for production] --> B[2. Open a visualiser / treemap]
    B --> C[3. Find the biggest and duplicated modules]
    C --> D[4. Choose a fix per finding]
    D --> E[5. Rebuild and compare numbers]
    E --> F[6. Add a budget to CI]
```

1. **Baseline.** Production build (`vite build`, `next build`). Note total size, the largest chunks and the **gzip** size. Write the numbers down.
2. **Visualise.** Pick a tool:
   - Vite or Rollup: `rollup-plugin-visualizer`.
   - Webpack: `webpack-bundle-analyzer`.
   - Next.js: `@next/bundle-analyzer` (`ANALYZE=true next build`).
   - Any bundler with source maps: `source-map-explorer`.
   - Quick pre install check of a library: bundlephobia (size, tree shaking support).
3. **Find the culprits.** Look for:
   - One huge dependency (charts, editors, `moment`, `lodash`, icon packs, PDF libraries).
   - **Duplicates**: two versions of the same package (`npm ls <pkg>`, `npm dedupe`).
   - Code that should not be there: dev only code, big JSON or images inlined, polyfills you do not need, unused routes.
   - The whole app in ONE chunk (no splitting).
4. **Fix by category:**
   | Finding | Fix |
   |---|---|
   | One big route-less bundle | **Code split** by route with `React.lazy` or `next/dynamic` |
   | Heavy widget used rarely (chart, editor, modal) | Lazy-load on interaction or when visible |
   | `import _ from "lodash"` | Import only what you use: `import debounce from "lodash/debounce"`, or `lodash-es`, or write it |
   | `moment` (about 70 KB, locales) | Replace with `date-fns` or `dayjs`, or use `Intl` |
   | Icon library imported as a whole | Import individual icons, or use SVG sprites |
   | Tree shaking does not work | Prefer ES module builds (`import` / `export`), avoid `import *`, mark `sideEffects: false` in your own packages |
   | Duplicate package versions | `npm dedupe`, align versions, use `overrides` |
   | Big images or fonts in JS | Serve from a CDN, use modern formats, subset fonts |
   | Third party scripts | Load `async` or `defer`, or after interaction |
   | Unneeded polyfills | Tighten `browserslist` |
5. **Compress and cache.** Serve **Brotli** (or gzip), use hashed file names with long `Cache-Control`, and a CDN, so repeat visits cost nothing.
6. **Re-measure.** Compare with the baseline in the same tool. Keep a before and after table for the team.
7. **Prevent regressions.** Set a **performance budget** (`size-limit`, `bundlesize`, Lighthouse CI, or the bundler's `performance.maxAssetSize`), fail CI when exceeded, and review the bundle report on big dependency PRs.

### Remember
- **Parsed size matters, not just gzip.** 100 KB gzipped JS can expand to 400 KB the CPU must parse and run, which hurts low end phones.
- Splitting does not reduce total code, it defers it. Make sure the first screen only loads what it needs.
- Measure real impact on LCP / INP, not only kilobytes.

## What to say in the interview
"I measure first. I build for production, open a treemap with the bundle analyser for our bundler, and note the gzip and parsed sizes. Then I look for the largest dependencies, duplicates, and anything loaded up front that is not needed for the first screen. Typical fixes are route level code splitting, lazy-loading heavy widgets, replacing heavy libraries such as moment with date-fns or dayjs, importing only what we use so tree shaking works, deduping versions, and serving Brotli with long cache headers. Then I re-measure, and add a size budget in CI so it cannot silently grow again."

## Common mistakes
- Guessing which library is heavy without a visualiser.
- Looking only at gzip size and ignoring parse and execution time.
- Splitting into dozens of tiny chunks (more requests, waterfalls).
- Replacing a library without checking tree shaking support or the real saving.
- Fixing once and not adding a budget, so the bundle grows back.
- Forgetting to analyse the **production** build: development builds are much bigger.

## Common follow-up questions
- What breaks tree shaking (CommonJS, barrel files, side effects)?
- How do you find which import pulled a big dependency in?
- How do you decide what goes into a vendor chunk versus route chunks?
- How do preload and prefetch for chunks differ?
